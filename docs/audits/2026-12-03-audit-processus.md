# Audit du 3 décembre 2026 — processus, agents, outils, et ce qu'il reste avant le lancement

> Demandé par le propriétaire : réévaluer le processus, dire quel modèle fait quoi, si les outils Google
> s'utilisent directement, comment accélérer, ce qui est fait et ce qui reste, l'état de l'art, la valeur
> de nos agents, et s'il faut des règles, des skills ou des plugins.
>
> **Méthode.** Les chiffres « mesurés » viennent du dépôt, de l'historique git, des rapports de relecture
> 13 à 23 et du journal de la session. Les faits « rapportés » viennent de trois recherches du jour sur les
> documentations de Claude Code et de Google et sur des publications 2025-2026 ; les pages ont été lues par
> un outil qui résume, donc **tout fait rapporté est à revérifier avant d'engager de l'argent ou une
> décision durable**. Ce qui n'a pas été vérifié est dit.

## 1. Le verdict en dix lignes

1. **Le périmètre du lancement fait 39 leçons ; 12 sont en ligne**, 2 attendent en relecture depuis une
   semaine, 25 ne sont pas écrites. Au rythme mesuré, 39 leçons ne tiennent pas avant fin décembre ; 17 à
   20 tiennent.
2. **Le vrai chemin critique n'est pas les leçons** : c'est la mise en production (synchronisation,
   quatre migrations, fusion d'une branche de 1 747 commits), les pages légales, l'essai sur de vrais
   téléphones. Rien de cela n'a bougé depuis dix jours, et tout demande le propriétaire.
3. **Aucun élève et aucun enseignant n'a encore vu une leçon.** Toute notre idée de la qualité repose sur
   des modèles qui jugent des modèles. C'est le plus grand angle mort du projet.
4. **Le travail avance par à-coups** : 14 jours actifs en six semaines. La vitesse des agents n'est pas la
   limite ; ce sont les jours actifs et les quotas.
5. **Chaque leçon sort avec 6 à 14 défauts bloquants quel que soit l'auteur**, et une correction en crée
   de nouveaux. On ne s'en sortira pas en relisant plus : il faut empêcher le défaut à la source et le
   détecter par du code.
6. **Le modèle le plus cher sert de vigile** : la session a été réveillée environ 180 fois par un robot
   de Vercel, 100 fois par un avis de fin de CI et 130 fois par un rappel de commit.
7. **Le passage par Antigravity coûte une semaine d'attente par aller-retour.** Ce qu'Antigravity fait de
   mieux pour nous n'est pas d'écrire des leçons.
8. **Nos agents sont des fiches de rôle de 15 à 35 lignes** ; le savoir chèrement acquis vit dans mes
   consignes, retapées à chaque fois. Les skills et les réglages du projet règlent cela ; pas besoin de
   plugin.
9. **Google s'utilise d'ici de deux façons sûres** : l'API Gemini pour faire relire une animation filmée
   par un autre modèle (quelques centimes), et la ligne de commande d'Antigravity sur l'ordinateur du
   propriétaire. Le carnet de Gemini (ex-NotebookLM) reste un outil à la main.
10. **Personne d'autre ne fait de leçons interactives pas à pas pour le bac marocain**, d'après les pages
    lues. L'avance est réelle ; le risque est la couverture et la confiance, pas la nouveauté.

## 2. Ce qui est fait, ce qui reste

### 2.1 Les leçons, contre la carte du premier semestre ([`docs/refonte/10-premier-semestre.md`](../refonte/10-premier-semestre.md))

| Tas | Contenu | Nombre | État |
|---|---|---|---|
| (a) déjà au format | suites, logarithme, exponentielle, complexes 1, radioactivité, noyaux, dipôle RC, dipôle RL, transformations non totales, expression génétique, méiose, transmission | 12 | en ligne sur l'aperçu ; 3 liées depuis l'accueil |
| (a) en relecture | acides et bases (PR 19), dosage (PR 20) | 2 | **en attente depuis le 27 novembre** |
| (b1) arrive en classe d'ici fin janvier | RLC libre, génétique humaine, hérédité liée au sexe et codominance, équations différentielles (SM), RLC forcé (SM), modulation | 6 | aucun plan |
| (b2) début du second semestre | lois de Newton, évolution spontanée, complexes 2, primitives et intégrale (SM), génétique des populations, biométrie (SM) | 6 | aucun plan |
| (c) déjà vu en classe, pour réviser | limites, dérivation et étude de fonctions, accroissements finis (SM), primitives, trois chapitres d'ondes, deux de cinétique, quatre de SVT | 13 | aucun plan |

**Calendrier scolaire** (sources secondaires, voir la carte) : vacances du 6 au 13 décembre ; derniers
devoirs du premier semestre du 4 au 9 janvier ; vacances de mi-année du 24 au 31 janvier. **Le besoin de
l'élève culmine donc entre le 14 décembre et le 9 janvier** : une ouverture le 31 décembre arrive à la
dernière semaine utile.

### 2.2 Le reste du lancement ([`docs/refonte/06-plan-lancement.md`](../refonte/06-plan-lancement.md) §5)

| Bloquant | État | Qui |
|---|---|---|
| Vérifier que la production correspond à l'historique, branch-test, migrations 048 à 051 | pas commencé | propriétaire + séance supervisée |
| Fusion de la PR 2 vers `main` (1 747 commits) et réglages Vercel | pas commencé | propriétaire |
| Pages légales (loi 09-08, élèves mineurs), contact, droits sur les sujets | pas commencé | propriétaire, puis rédaction |
| Nom de domaine, retrait du `noindex` | pas commencé | propriétaire |
| Suivi d'erreurs et mesure d'audience | pas commencé | décision, puis petit travail |
| Collecte anonyme des réponses | conçue, journal local branché ; envoi au serveur à faire | ici |
| Essai sur de vrais téléphones | jamais fait ; le glisser des nouveaux exercices n'a été essayé qu'en émulation | propriétaire |
| Comptes | reportés par l'ADR 0046, puis redemandés « avant le lancement » | décision à reprendre |
| Exercices sur le document | bibliothèque faite, branchée sur 2 leçons ; réponses non enregistrées | ici |
| Deux petites PR d'Antigravity du 22 novembre (n° 3 ergonomie des exercices au téléphone, n° 4 contrôles) | **oubliées**, ni fusionnées ni fermées | ici |
| 53 notions à l'ancien format | visibles dans l'application ; rien ne dit ce que l'élève en verra au lancement | décision |

## 3. Ce que nos mesures disent du processus

### 3.1 La boucle de qualité

- Première version : **6 à 14 points bloquants par leçon**, que l'auteur soit un agent Sonnet d'ici, Neon
  ou Carbon (rapports 16, 20, 21).
- Une correction en retire la plupart mais laisse une quinzaine de petits points ; sur le dosage, 8 points
  sur 33 ont été « corrigés avec un défaut à côté » et 4 pas vraiment (rapport 22).
- Une seconde relecture dans le navigateur trouve encore **11 points bloquants sur 3 leçons**, dont 5
  visibles seulement en mouvement ou à la révélation (rapport 23). L'un d'eux avait été créé par la
  première correction.
- Le défaut dominant est toujours le même : **la réponse lisible avant la question**. Le contrôle écrit
  le 30 novembre (`web/scripts/pilotes-fuites.mjs`) le voit dans le texte du moteur, pas dans ce que la
  scène dessine.

La littérature dit la même chose : une réparation par modèle introduit de nouveaux défauts dans 56 à 68 %
des questions revues (revue d'octobre 2026, source 9), et les règles écrites à la main repèrent mieux les
défauts de rédaction d'un QCM qu'un modèle juge (91 % contre 79 %, source 8).

### 3.2 Ce que coûte un travail délégué (mesuré sur cette semaine)

| Travail | Agent (modèle) | Jetons | Durée |
|---|---|---|---|
| Relecture d'une leçon dans le navigateur, animations filmées | généraliste (Opus) | 266 000 à 321 000 | 11 à 15 min |
| Correction d'une leçon d'après le rapport | visual-author (Sonnet) | 163 000 à 263 000 | 42 à 60 min |
| Tri de 47 signalements | lesson-author (Sonnet) | 135 000 | 17 min |
| Bibliothèque d'exercices et deux exercices | visual-author (Sonnet) | 274 000 | 46 min |
| Branchement sur les pages réelles | frontend-builder (Sonnet) | 143 000 | 16 min |

Un cycle relecture + correction coûte donc environ 500 000 jetons et une heure. **Chaque relecteur a
réécrit son propre outil de capture** (parcours, images toutes les 300 ms) : une bonne part des 300 000
jetons d'une relecture est de l'outillage refait trois fois. Côté Antigravity : écrire une leçon a coûté
24 % du quota hebdomadaire avec Carbon, 21 % du quota de cinq heures avec Neon.

### 3.3 Où part le temps du modèle principal

Le journal de la session compte environ **180 réveils pour un commentaire du robot Vercel**, **100 pour un
avis de fin de CI** (souvent sur un commit déjà remplacé, donc trompeur) et **130 rappels « commit et
push »** pendant qu'un agent travaillait (ordre de grandeur ; le journal peut compter double). Chaque
réveil fait relire la conversation au modèle le plus cher pour répondre « rien à faire ». S'y ajoutent
trois pousses qui ont annulé la CI en cours, donc trois commits jamais confirmés seuls.

### 3.4 Le passage de main avec Antigravity

Dernier retour : le 27 novembre. La correction d'acides et bases et les six plans du lot 2 attendent
depuis. Dans le même temps, ici, trois leçons ont été relues une seconde fois et corrigées en un
après-midi. Le relais par le propriétaire (coller la consigne, recoller le journal) est le goulot.

### 3.5 Mes erreurs, pour qu'elles deviennent des garde-fous

Deux pousses avec une batterie locale rouge ; une file remplie de mémoire au lieu de la carte ; trois
agents lancés sur des copies parties de `main` ; des pousses rapprochées qui annulent la CI ; et une
vérification du travail des agents qui se réduit souvent à leur rapport et à deux ou trois captures.

## 4. L'état de l'art, et où nous sommes

| Pratique | Qui la décrit | Nous |
|---|---|---|
| Relecteur séparé, contexte neuf, autre modèle | Anthropic, Cognition, Google (sources 11, 13, 15) | **fait** |
| Réponses calculées, leurres rattachés à une erreur nommée | Eedi, Khan Academy (sources 5, 6) | **fait** |
| Des contrôles par code avant toute relecture humaine ; changer ce que le modèle écrit plutôt que la consigne | Brilliant (source 4) | **à moitié** : mise en page et typographie oui, pédagogie non |
| Règles automatiques sur les défauts de rédaction (option la plus longue, seule chiffrée, indices de convergence) | travaux de psychométrie (sources 8, 9) | commencé le 30 novembre |
| « Candidat aveugle » : un modèle bon marché tente de répondre avec les seules options, puis le seul écran | source 10 | **absent** |
| Jeu d'étalonnage tiré de vrais défauts, pour mesurer chaque contrôle | Anthropic (source 12) | **absent**, alors que nous avons environ 150 défauts consignés |
| Exemples approuvés donnés à l'auteur plutôt que des consignes en plus | Duolingo (source 3) | **absent** |
| Régénérer plutôt que rapiécer ; un seul auteur par leçon ; paralléliser entre leçons, jamais dans une leçon | sources 9, 13, 14 | à adopter |
| Échantillonner le mouvement à instants fixes et vérifier des propriétés de la scène | Brilliant ; documentation Playwright (source 16) | **absent** : nos captures de CI sautent à la fin de l'animation |
| Des humains du métier qui calibrent | Duolingo, Khan Academy, Google (sources 2, 3, 6) | **absent** |

**Concurrence** (pages lues le 3 décembre) : AlloSchool (vidéos, exercices corrigés, 150 Dh par cours),
Kezakoo (ressources et « outils d'IA », à partir de 98 Dh par mois), Moutamadris, TelmidTICE (plateforme
gratuite du ministère), Skoolino (tuteur IA diffusé par les écoles). **Aucune page lue ne décrit de leçon
animée pas à pas.**

## 5. Qui fait quoi

| Qui | Pour quoi | Ce qu'il ne fait plus |
|---|---|---|
| **Fable** (session principale) | décider, concevoir le processus, tirer des relectures des règles et des contrôles, arbitrer ce qui entre | surveiller la CI, relayer des journaux, corriger des leçons à la main |
| **Opus** | les plans de leçon, la relecture dans le navigateur, la fidélité au bac, la base de données de production | l'écriture en volume |
| **Sonnet** (avec Opus en conseiller, déjà actif) | écrire leçons, scènes, corrections, exercices, interface, sur plan et avec le skill du métier | décider du périmètre ; viser un chiffre (voir §7) |
| **Haiku** | le candidat aveugle sur les captures, les transcriptions, les balayages | — |
| **Gemini par API** | relire une animation filmée (autre famille de modèles), second avis sur les fuites | — |
| **Antigravity** | un second quota : de longs lots de premières versions à partir de plans approuvés, quand le quota Claude est épuisé ; son navigateur pour un essai indépendant | les corrections, les plans |
| **Carnet de Gemini** | référence du propriétaire (cadres, annales) ; résumés audio pour les élèves, à la main | toute étape automatique |
| **Le propriétaire** | les décisions, la production, un vrai téléphone, un enseignant par matière, cinq élèves | relayer des consignes |

## 6. Google, directement d'ici

- **Connecté et utilisable** : Drive, Docs, Sheets, Slides, Gmail, Agenda (déjà utilisés dans cette session).
- **Carnet de Gemini (ex-NotebookLM)** : le connecteur est là mais **non authentifié** (aucun carnet), et sa
  connexion demande une fenêtre de navigateur, impossible dans une session en nuage. L'API officielle ne
  fait que créer des carnets et ajouter des sources (rapporté). Les cadres officiels sont déjà transcrits
  dans le dépôt, que je lis directement : pour moi, le carnet n'apporte rien.
- **Image Gemini** : le connecteur n'a pas répondu aujourd'hui.
- **API Gemini** (rapporté) : accepte une vidéo d'animation jusqu'à 24 images par seconde et des milliers
  de captures par requête ; Neon à 3 $ / 15 $ le million de jetons ; l'abonnement ne couvre pas l'API, mais
  l'offre AI Pro donne 10 $ de crédit par mois. Il faut une clé, à saisir dans le formulaire sécurisé.
- **Antigravity en ligne de commande** (rapporté) : `agy -p` tourne sans fenêtre et la FAQ autorise son
  appel par un autre agent. Si l'ordinateur du propriétaire est relié à la session, je peux lancer un lot
  moi-même, sur son quota d'abonnement. Les agents distants et les automatisations d'Antigravity ne se
  déclenchent pas de l'extérieur.
- **À corriger chez nous** (rapporté) : Antigravity lit `AGENTS.md`, pas le fichier d'instructions de
  Claude ; le dossier `.agents/workflows/` est déprécié au profit de skills et de règles dans `.agents/`.
- **Fermés ou hors abonnement** (rapporté) : Jules, la CLI Gemini, la relecture de PR grand public, les
  notebooks Colab planifiés.

## 7. Les agents : évaluation

| Agent | Modèle | Cette semaine | Verdict |
|---|---|---|---|
| `visual-author` | Sonnet | 6 travaux, tous livrés avec les contrôles verts et des limites dites honnêtement | le cheval de trait ; lui précharger le skill du métier |
| `lesson-author` | Sonnet | tri des fuites : rapide, mais une dizaine de « corrections » de pure ponctuation et deux citations du bac réécrites pour faire taire le contrôle | ne jamais lui donner un chiffre à atteindre ; lui donner des défauts et des exemples |
| relecteur dans le navigateur | Opus | 3 relectures, 11 bloquants réels | **n'existe pas comme agent** : sa consigne vivait dans mes messages. À créer, avec un outil de capture fourni |
| `pedagogy-critic` | Opus, lecture seule | 24 bloquants trouvés en lisant le code le 25 novembre | utile, mais aveugle à l'écran par construction ; le placer **sur le plan**, avant l'écriture |
| `bac-fidelity-critic` | Opus | pas utilisé ; aucune leçon d'Antigravity n'y est passée | à mettre dans la chaîne, sur le plan |
| `notion-designer` | Opus | 5 plans le 25 novembre ; depuis, les plans attendent chez Antigravity | reprendre les plans ici |
| `frontend-builder` | Sonnet | 1 travail propre en 16 minutes | bon |
| `ux-critic`, `tutor-diagnostician`, `research-lead`, `pr-reviewer`, `supabase-architect` | divers | pas sollicités cette semaine | garder ; les deux derniers servent à la séance de production |
| correcteur de leçon | — | fait par `visual-author` | à créer : régénérer l'étape plutôt que la rapiécer, ne jamais toucher une citation de sujet, relancer tous les contrôles |
| candidat aveugle | — | — | à créer, sur Haiku |

**Le défaut commun** : une fiche dit « qui tu es », pas « comment on travaille ici ». Les règles apprises
(ne pas toucher au lecteur commun, arrêter un serveur par son numéro de processus, un seul build par
copie, regarder ses captures, format du rapport) sont retapées dans chaque consigne, 400 à 600 mots, et
disparaissent quand ma conversation est résumée.

## 8. Règles, skills, hooks, plugins, workflows

Ce que la documentation de Claude Code permet aujourd'hui (rapporté, source 1) et ce que j'en retiens :

- **Skills : oui, quatre.** Le métier de la leçon (fichiers, interdits, contrôles, captures, rapport) ; la
  relecture dans le navigateur, avec son script de capture fourni ; la correction ; les exercices sur le
  document. Une fiche d'agent peut **précharger** des skills et fixer son modèle et son effort : c'est là
  que le savoir doit vivre.
- **Règles par dossier : oui, une**, pour le dossier des leçons. Limite connue : un agent lancé dans une
  copie de travail ne charge ni les règles ni le fichier d'instructions ; d'où le préchargement des skills.
- **Réglages du projet : oui, deux lignes**, à valider par le propriétaire parce qu'elles changent le
  comportement de l'outil : faire partir les copies de travail du commit courant (c'est le défaut qui m'a
  fait lancer trois agents sur `main`), et un garde qui refuse `git push` tant que la batterie locale n'a
  pas réussi sur ce commit. Les agents en copie de travail laissent l'arbre principal propre, ce qui fait
  aussi taire le rappel « commit et push ».
- **Plugins : non.** Un dépôt, un propriétaire : les fichiers du dossier `.claude` suffisent.
- **Workflow enregistré : oui, un**, la chaîne d'une leçon du plan à la fusion, pour ne plus l'orchestrer à
  la main. L'outil exige que le propriétaire le demande expressément.
- **Tâches planifiées : oui, une**, chaque matin : vérifier les PR arrivées, lancer les contrôles, rendre
  un bilan. Une variante déclenchée par l'ouverture d'une PR existe en aperçu.
- **CI** : ne pas lancer les trois jobs de navigateur pour un commit qui ne touche que la documentation ;
  faire du balayage de tirages des exercices un contrôle du dépôt (il n'existe aujourd'hui que dans un
  dossier temporaire).

## 9. La chaîne d'une leçon, version 2

1. **Plan** (Opus), avec pour chaque question un tableau « ce qui est à l'écran avant / après la réponse »
   et trois étapes approuvées en exemple.
2. **Critique du plan** (pédagogie et fidélité au bac, lecture seule) : c'est l'endroit le moins cher pour
   tuer une fuite. *Nouveau.*
3. **Écriture** : un seul auteur Sonnet par leçon, dans sa copie de travail, skill préchargé.
4. **Contrôles par code**, dont trois nouveaux : la fuite lue **dans l'écran rendu** avant la réponse (le
   texte que la scène dessine, pas seulement celui du moteur) ; le mouvement échantillonné à instants
   fixes ; le balayage de tirages.
5. **Paquet de captures standard**, produit par un script : avant et après chaque question, bandes
   d'images des animations, texte visible. Les relecteurs jugent, ils n'outillent plus.
6. **Trois regards en parallèle sur ce paquet** : relecteur Opus (pédagogie, mouvement), Gemini par API sur
   les animations filmées, candidat aveugle Haiku.
7. **Correction** par un correcteur neuf : régénérer l'étape fautive, relancer tous les contrôles.
8. **Vérification limitée aux étapes changées et à leurs voisines**, au lieu d'une seconde relecture entière.
9. **Jeu d'étalonnage** : les défauts des rapports 13 à 23, rejoués sur les versions d'avant correction,
   mesurent ce que chaque contrôle attrape. On saura enfin si un contrôle vaut son coût.

Attendu, à mesurer sur les deux prochaines leçons : moins de bloquants à la première relecture, une
relecture moins chère, une seconde passe courte. **Aucun de ces gains n'est prouvé.**

## 10. Le plan, quatre semaines

| Semaine | Leçons | Processus | Propriétaire |
|---|---|---|---|
| 3-9 déc. | corriger acides-bases et dosage **ici**, fusionner les PR 19 et 20 ; trier les PR 3 et 4 ; plans de RLC libre et de génétique humaine | script de captures, fuite lue dans l'écran, skills et agents, jeu d'étalonnage | fixer la séance de production ; clé Gemini ; un enseignant par matière |
| 10-16 déc. | RLC libre, génétique humaine, hérédité liée au sexe (chaîne v2, mesurée) ; plans du palier 2 | workflow enregistré ; tâche du matin ; collecte anonyme | séance de production ; essai sur son téléphone ; textes légaux |
| 17-23 déc. | palier 2 : modulation, RLC forcé, équations différentielles, Newton, évolution spontanée, complexes 2 | exercice de type bac sur chaque leçon de physique et de maths | **ouverture discrète à 10 ou 20 élèves** sur le palier 1 |
| 24-31 déc. | début du palier 3 par poids à l'examen : dérivation et étude de fonctions, limites, primitives | ce que les premiers élèves font remonter | ouverture publique |

Paliers : **1** = les 14 existantes + RLC libre + génétique humaine + hérédité liée au sexe (17) ; **2** =
six de plus (23) ; **3** = les 13 chapitres de révision (36) ; **4** = intégrale (SM), populations,
biométrie (39). À trois leçons par jour actif, les paliers 1 et 2 demandent environ quatre jours actifs,
le palier 3 cinq : **39 leçons mi-janvier si l'on travaille un jour sur deux, pas avant**.

## 11. Décisions

**Prises par délégation, réversibles** : ne plus attendre Antigravity pour les corrections ; reprendre
les plans ici ; la répartition du §5 ; les skills et les deux agents nouveaux ; l'outillage de relecture ;
ne plus écouter les avis de la PR 2 et lire la CI une fois par pousse ; une pousse par unité vérifiée.

**Attendues du propriétaire** :
1. **Ouvrir discrètement vers le 20 décembre à 10 ou 20 élèves**, sans compte, sur le palier 1 ? Défaut : oui.
2. **La date de la séance de production**, cette semaine ou la suivante. Sans elle, pas de lancement.
3. **Les deux lignes de réglages du projet** (copies de travail depuis le commit courant ; garde sur `git push`). Défaut : oui.
4. **Une clé d'API Gemini**, pour la relecture automatique des animations. Défaut : oui, plafonnée au crédit mensuel.
5. **Relier son ordinateur à la session** pour que je lance Antigravity moi-même, ou garder Antigravity à la main pour de longs lots de premières versions. Défaut : à la main.
6. **Dire « utilise un workflow »** pour la chaîne enregistrée.
7. **Un enseignant par matière, deux heures chacun**, et cinq élèves observés une demi-heure.
8. **Les 53 notions à l'ancien format au lancement** : montrées en secours pour les chapitres sans leçon, ou cachées ? Défaut : en secours.

## Sources

1. Documentation de Claude Code : <https://code.claude.com/docs/en/sub-agents.md>, <https://code.claude.com/docs/en/skills.md>, <https://code.claude.com/docs/en/hooks.md>, <https://code.claude.com/docs/en/worktrees.md>, <https://code.claude.com/docs/en/routines.md>, <https://code.claude.com/docs/en/workflows.md>
2. Google, *Learn Your Way* : <https://arxiv.org/html/2509.13348> ; cadre pédagogique : <https://services.google.com/fh/files/misc/googlespedagogicalframework.pdf>
3. Duolingo : <https://blog.duolingo.com/large-language-model-duolingo-lessons/>, <https://blog.duolingo.com/scaling-duoradio/>
4. Brilliant : <https://blog.brilliant.org/when-almost-right-is-catastrophically-wrong-evals-for-ai-learning-games/>
5. Eedi : <https://eedi.com/blog/from-wrong-answers-to-real-insights-how-we-used-a-kaggle-challenge-to-map-student-misconceptions>
6. Khan Academy : <https://blog.khanacademy.org/?p=22106>
7. Questions générées par agents, calcul : <https://aclanthology.org/2026.aimecon-wip.47/>
8. Défauts de rédaction, règles contre modèle : <https://arxiv.org/abs/2307.08161>, <https://arxiv.org/abs/2405.20529>
9. Revue d'octobre 2026 : <https://aclanthology.org/2026.aimecon-wip.58.pdf>
10. Répondre avec les seules options : <https://arxiv.org/abs/2402.12483>
11. Anthropic, agents efficaces et harnais : <https://www.anthropic.com/engineering/building-effective-agents>, <https://www.anthropic.com/engineering/harness-design-long-running-apps>
12. Anthropic, évaluations : <https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents>
13. Cognition : <https://cognition.com/blog/multi-agents-working>
14. Google Research, quand le multi-agent dégrade : <https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/>
15. Antigravity : <https://antigravity.google/docs/cli/headless/>, <https://antigravity.google/docs/faq/>, <https://antigravity.google/docs/customization-discovery/>, <https://antigravity.google/docs/learn/verification-and-guardrails/>
16. Playwright, captures et animations : <https://playwright.dev/docs/api/class-pageassertions>
17. API Gemini : <https://aistudio.google.com/docs/video-understanding>, <https://aistudio.google.com/docs/pricing>, <https://aistudio.google.com/docs/google-ai-plans>
18. Carnet de Gemini : <https://developers.google.com/notebook/docs/mcp>
