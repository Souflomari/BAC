# AGENTS.md — règles pour tout agent qui travaille dans ce dépôt (Antigravity, Gemini, autre)

> Lu automatiquement par Antigravity. Les règles de Claude sont dans [`.claude/CLAUDE.md`](.claude/CLAUDE.md) :
> elles valent pour toi aussi (production décidée par un humain, jamais de travail sur `main`).
> Les rôles sont partagés : chaque fichier de [`.claude/agents/`](.claude/agents/) est une consigne en
> texte ; quand un flux de travail te donne un rôle, lis ce fichier et tiens-le.

## Le projet, en trois lignes

Préparation au bac marocain (2ème Bac, en français). Le but : un tuteur patient et exact, qui mène un
élève en difficulté jusqu'à la réussite. La vision : [`docs/product/VISION.md`](docs/product/VISION.md).
L'état courant et le périmètre du lancement : [`docs/ETAT.md`](docs/ETAT.md).

## Ce que tu ne fais jamais

- Toucher à `main`, fusionner une PR, pousser en production, écrire une migration.
- Modifier `web/src/components/pilote/noyau.js` (le lecteur), ni `web/src/lib/tokens.ts`.
- Importer une scène d'une leçon dans une autre : on copie et on adapte.
- Écrire un nombre à la main dans un texte de leçon : il vient du fichier d'outils de la leçon.
- Afficher comme un fait ce qu'un plan marque « à vérifier ».
- Citer comme chemin un fichier qui n'existe pas.
- Nommer un modèle d'IA dans le code, un commit, une PR ou un document.

## Le geste de travail

1. Une branche `antigravity/<nom>` par chantier, créée depuis `claude/vibrant-fermi-v1lxj5`.
2. Une PR **brouillon** vers `claude/vibrant-fermi-v1lxj5`. Jamais vers `main`.
3. Avant de pousser, depuis `web/` : `npx next build`, `npx tsc --noEmit`,
   `node scripts/pilotes-regles.mjs --porte`, `node scripts/pilotes-exercices.mjs --porte`,
   `node scripts/pilotes-fuites.mjs --porte --detail`,
   `node scripts/token-gate.mjs`, `node scripts/contrast-gate.mjs`,
   `node scripts/syntaxe-vieux-moteurs.mjs` (« lookbehind dans src/ » reste à 0) ; à la racine :
   `scripts/verif-commit.sh` et `node web/scripts/liens-fichiers.mjs --porte`. Un contrôle rouge ne se pousse pas.
4. Tu termines par : ce qui est fait, ce que tu n'as pas pu vérifier, ce qui reste.

**Sur un poste Windows (hors WSL).** `scripts/verif-commit.sh` et les contrôles qui démarrent eux-mêmes leur
serveur (`pilotes-parcours`, `pilotes-regles`, `typo-francaise`) ne tournent pas sous Windows natif : ils
arrêtent le serveur par groupe de processus, ce que seul POSIX sait faire. **Ne les modifie pas pour les faire
passer**, et n'écris pas « bloquée » pour cette seule raison : lance tous les autres, regarde la leçon sous
`npx next dev`, et écris dans la PR « non lancés sous Windows : » suivi de leurs noms. La CI de la PR et la
chaîne `lecon` de Claude les font tourner avant toute fusion.

## La règle qui coûte le plus cher quand on l'oublie

**La réponse ne se lit nulle part avant la question.** Aucun contrôle automatique ne le voit ; trois
leçons de suite sont sorties avec 7, 9 et 8 défauts de ce type malgré tous les contrôles verts. La
grille est dans [`docs/revue-externe/rapports/16-relectures-pedagogiques.md`](docs/revue-externe/rapports/16-relectures-pedagogiques.md).
Pour chaque étape à question : rien à l'écran (titre de partie, titre et sous-titre de scène, légende,
lecture, figure) ni dans l'étape précédente (texte, note, rétroactions) ne donne la réponse ; les options
ont la même forme ; aucun leurre n'annonce sa propre erreur ; une leçon n'enseigne pas un geste qu'elle
compte faux ailleurs.

`node scripts/pilotes-fuites.mjs --detail` cherche une partie de ces défauts dans le texte des étapes
(option seule chiffrée, plus longue, seule justifiée ; leurre qui s'annonce ; question oui/non ; réponse
écrite à l'étape précédente). **Une leçon neuve part d'un plafond de 0** dans
`web/scripts/pilotes-fuites.plafonds.json` : chaque signalement se corrige, ou se justifie en une phrase
dans la PR avant de relever le plafond. Le script ne voit pas ce que la scène dessine.

**Une leçon n'est jamais « finie » par celui qui l'a écrite.** Elle passe par
[`.agents/skills/relire-lecon/SKILL.md`](.agents/skills/relire-lecon/SKILL.md), dans une conversation neuve,
puis par [`.agents/skills/corriger-lecon/SKILL.md`](.agents/skills/corriger-lecon/SKILL.md).

## Outils en réserve : Gemini par API

`web/scripts/gemini-cle.mjs`, `web/scripts/gemini-plan.mjs` et `web/scripts/gemini-relecture.mjs` appellent
un modèle de Google par son API. **Ne les lance pas** : essayés le 2026-12-03, ils ne donnent rien d'utile sur
l'offre gratuite de la clé (Neon et Carbon à zéro, une vingtaine de requêtes par jour ailleurs). Le second
regard d'une autre famille de modèles passe par Antigravity lui-même, avec Neon, sur le quota de l'abonnement.

## Ce que vaut ton travail ici

Tu es le regard d'une autre famille de modèles que celle qui écrit et relit le reste : c'est pour cela que
tes désaccords comptent. Rends des **constats avec leur preuve** (le calcul, la capture, la ligne du cadre),
jamais un « c'est vérifié » ni un « approuvé » : rien de ce que tu rends n'est fusionné sans être repris par
le calcul ou regardé à l'écran. Un constat faux coûte dix minutes ; un « rien à signaler » de complaisance
coûte une erreur devant un élève. Quand tu n'as pas pu vérifier, dis-le en une ligne.

## Les flux de travail

Ce sont des skills d'Antigravity (`.agents/skills/<nom>/SKILL.md`), que tu peux aussi appeler par `/<nom>`.
Lis le fichier du flux en entier avant de commencer : il fait foi, pas ton souvenir d'un lancement précédent.

| Flux | Pour |
|---|---|
| [`ecrire-lecon`](.agents/skills/ecrire-lecon/SKILL.md) | écrire une leçon à partir de son plan de `docs/refonte/specs/` |
| [`relire-lecon`](.agents/skills/relire-lecon/SKILL.md) | relire une leçon livrée, sans la modifier |
| [`corriger-lecon`](.agents/skills/corriger-lecon/SKILL.md) | corriger une leçon d'après sa relecture |
| [`planifier-lecon`](.agents/skills/planifier-lecon/SKILL.md) | écrire le plan d'une leçon (format allégé) |
| [`lecon-complete`](.agents/skills/lecon-complete/SKILL.md) | mener une notion du plan à la PR d'une traite |
| [`verifier-cles`](.agents/skills/verifier-cles/SKILL.md) | résoudre sans notre clé les questions d'une leçon, comparer, et trancher les désaccords (second regard sur les « bonnes réponses ») |
| [`lot`](.agents/skills/lot/SKILL.md) | traiter d'affilée, sans s'arrêter, les lignes de la file [`docs/revue-externe/FILE-ANTIGRAVITY.md`](docs/revue-externe/FILE-ANTIGRAVITY.md) |

## Les trois outils de relecture dans le navigateur

Le serveur doit tourner (`cd web && npx next build && npx next start -p 3333`) ; les relecteurs jugent, ils ne réécrivent plus leur script de capture.

| Commande (depuis `web/`) | À quoi elle sert |
|---|---|
| `node scripts/pilotes-captures.mjs --pilote <nom> [--ecran 1280x800\|390x844] [--theme clair\|sombre] [--etapes cle1,cle2] [--mauvaise] [--sortie dossier]` | Le paquet de captures d'une leçon (3 à 4 min à 1280 px) : par étape, l'entrée, la question AVANT réponse, l'état APRÈS révélation, deux bandes de 6 images en mouvement réel (entrée, révélation), et `index.json` : options (laquelle est juste), tout le texte lisible avant la réponse (scène, titre de partie, panneau, ce que l'étape précédente a laissé), puis après. `--mauvaise` capture le second essai. |
| `node scripts/pilotes-fuites-ecran.mjs [--pilote nom] [--detail] [--porte]` | La fuite lue dans l'écran rendu (1 min 30, les 12 leçons) : E1 un nombre propre à la bonne option est écrit hors options, E2 la bonne option (ou un segment propre de 12 caractères) y est écrite, E3 (info) un leurre éliminé par l'écran. Cliquet par leçon dans `scripts/pilotes-fuites-ecran.plafonds.json`. Un signalement se corrige, ou se justifie en une phrase (donnée d'énoncé) avant de relever le plafond. Il complète `pilotes-fuites.mjs`, qui lit le moteur. |
| `node scripts/exercices-document-balayage.mjs [--tirages 20] [--porte]` | Les exercices « sur le document » (dipôle RC, suites, génétique) : N tirages à 390 et 1280 px, trois états (départ, tout juste, tout faux) ; étiquettes qui se chevauchent, texte sous 11 px réels, défilement horizontal, cases qui débordent. Les défauts déjà connus sont dans `scripts/exercices-document-balayage.connus.json`. |

`pilotes-fuites-ecran` et le balayage tournent dans le job `rendu` de la CI. Ils ne voient pas le mouvement : la bande d'images, elle, se regarde.
