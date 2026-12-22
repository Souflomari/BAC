# Le pipeline : qui fait quoi, et comment on lance une nuit

> Une page. Elle décrit la chaîne telle qu'elle tourne ; les raisons sont dans les ADR
> [0049](decisions/0049-chaine-v2-modeles-ouverture.md), [0050](decisions/0050-postes-de-la-chaine-credits-outils-google.md),
> [0052](decisions/0052-decisions-du-11-decembre.md) (Claude écrit, Neon relit) et
> [0053](decisions/0053-critere-d-arret-et-seances-courtes.md) (quand une leçon est finie, des séances courtes).
> Ce qui n'a pas encore tourné une fois est marqué **(non vérifié)**.

## Les postes

| # | Poste | Qui | Avec quoi | Ce que ça consomme |
|---|---|---|---|---|
| 1 | Plan d'une leçon | Claude | `notion-designer`, puis la chaîne `plan-lecon` (critique pédagogie + fidélité au bac, révision) | abonnement Claude |
| 2 | Première version | Claude | chaîne `lecon`, une séance fille neuve par leçon | abonnement Claude |
| 3 | Mesures | du code | `pilotes-parcours`, `pilotes-mouvement`, `pilotes-fuites`, `pilotes-fuites-ecran`, `pilotes-exercices-ruses`, captures | rien |
| 4 | Relecture | **Neon dans Antigravity** | flux `relire-lecon`, un rapport en PR par leçon ; jamais fusionné tel quel | abonnement Google |
| 4 bis | Correction | Claude | chaque constat vérifié puis corrigé, et le diff relu par un lecteur neuf | abonnement Claude |
| 5 | Les bonnes réponses | **Neon** et **l'API Claude** | lot 7, flux `verifier-cles` ; solveur indépendant sur les captures **(non vérifié, à écrire)** | abonnement Google ; crédits |
| 6 | Les sources | **NotebookLM** et **l'API Claude** | carnets de [`revue-externe/NOTEBOOKLM.md`](revue-externe/NOTEBOOKLM.md) ; lecture citée des PDF officiels **(non vérifié, à écrire)** | gratuit ; crédits |
| 7 | Fusion | Claude | `scripts/verif-commit.sh`, une pousse par unité vérifiée, CI verte | abonnement Claude |
| 8 | Production | **le propriétaire** | séance supervisée (synchronisation, migrations, fusion vers `main`) | — |

Règle de répartition : Claude écrit, corrige et fusionne ; Neon relit (regard d'une autre famille de modèles, quota
du propriétaire) ; le code mesure tout ce qui peut l'être, et ce qu'il mesure n'est plus demandé aux lecteurs ; les
crédits de l'API paient le travail de masse.

## Lancer une nuit

**Côté propriétaire, trois gestes.**

1. **Antigravity, modèle Neon.** Coller, dans le dépôt à jour :
   « Lis AGENTS.md, puis traite le lot courant de docs/revue-externe/FILE-ANTIGRAVITY.md avec le flux lot, genre
   relire-lecon. Travaille sans t'arrêter et sans poser de question, jusqu'à la dernière ligne ou jusqu'à la
   fin de ton quota. À chaque nouveau lancement, reprends à la première ligne « à faire ». »
2. **Dire à Claude « lance la nuit »** dans cette session, avec le périmètre s'il diffère de l'ordre ci-dessous.
3. Au réveil : lire le bilan de Claude, et fermer ou relancer Antigravity.

**Relancer Neon sans y être : GitHub est le lien.** Le poste du propriétaire n'est pas relié à la session
Claude, et n'a pas besoin de l'être. Claude écrit la file et la pousse ; sa ligne « Lot courant » dit à Neon
quoi traiter. Sur le poste, [`scripts/neon.ps1`](../scripts/neon.ps1) (Windows) ou
[`scripts/neon.sh`](../scripts/neon.sh) lit la file sur GitHub et ne lance `agy -p` que s'il reste une
ligne « à faire » ; lancé par le Planificateur de tâches toutes les cinq heures, il suit le quota tout seul
(la commande est en tête du script). Premier essai : `-Essai` (ou `--essai`), qui dit ce qu'il ferait sans
rien lancer. Sans approbation possible, une action à approuver est sautée : il faut donc des permissions
accordées d'avance dans Antigravity, ou `-SansDemander` (décision du propriétaire, sur son propre poste).
**Non vérifié :** la version PowerShell n'a pas pu être essayée ici, et `agy -p` n'a jamais tourné sur ce
poste (deux signalements publics de blocage hors d'un terminal). L'application a aussi des automatisations
(`/automation`), mais sa documentation ne propose pour elles que Flash Lite, Flash ou Pro.

**Côté Claude, l'ordre d'une nuit.** Chaque unité se fusionne seule ; si l'usage manque, la nuit s'arrête
proprement entre deux unités.

1. Fusionner ce qui est prêt ; reprendre ce qui est à moitié fait.
2. Passer par la chaîne `lecon` les leçons dont le plan est approuvé.
3. Traiter chaque rapport de Neon arrivé : une séance neuve par lot de rapports d'une même matière, deux ou trois à
   la fois au plus ; bloquants et à corriger seulement.
4. Écrire et critiquer les plans suivants du palier 1.
5. Bilan dans `docs/ETAT.md`, réécrit et non allongé : ce qui est fusionné, ce qui reste, ce qui n'a pas été vérifié.

Jamais pendant une nuit : toucher à `main`, fusionner la PR 2, lancer une migration.

## Ce que le propriétaire installe une fois

1. **Le lanceur de Neon**, sur son poste, dans le dépôt à jour. D'abord `scripts\neon.ps1 -Essai` (rien n'est
   lancé) ; puis `agy models` pour lire le nom exact de Neon ; puis les commandes accordées d'avance et la
   tâche planifiée, toutes deux écrites en tête du script.
2. **Dans Antigravity** : régler le dépassement sur crédits à « jamais » ; regarder si les agents distants
   (ceux qui tournent chez Google, poste éteint) proposent Neon — si oui, le dire à Claude : le poste ne
   sera plus nécessaire.
3. **Une tâche déclenchée par GitHub** (claude.ai/code/routines ; l'application GitHub de Claude doit être
   installée sur le dépôt) : événement `pull_request.opened`, filtre « branche de tête commence par
   `antigravity/` », un modèle léger, et cette consigne :
   « Une PR vient d'être ouverte par Antigravity. Lis docs/PIPELINE.md. Fais seulement le tri mécanique :
   depuis web/, npx next build ; si la PR porte une leçon /pilote/<nom>, lance sur elle pilotes-parcours
   --porte, pilotes-fuites --detail, pilotes-fuites-ecran --detail, puis plafonds-cliquet --porte ; si elle
   porte un rapport docs/revue-externe/rapports/cles-*.md, compte les clés fausses et les questions
   ambiguës. Écris le résultat en un commentaire sur la PR (codes de sortie, dix lignes au plus). Ne corrige
   rien, ne fusionne rien. » Elle consomme l'usage de l'abonnement, d'où le modèle léger. **(non vérifié)**
4. **La clé de l'API**, section suivante.

## Les garde-fous par code

| Erreur déjà commise | Ce qui la tient maintenant |
|---|---|
| pousser avec une batterie rouge, ou sans l'avoir lancée | `scripts/garde-push.sh` (hook du projet) : témoin de `scripts/verif-commit.sh` égal au commit de tête |
| pousser pendant que la CI tourne, et l'annuler | le même garde lit la CI du commit distant ; `.git/pousse-quand-meme` pour passer outre une fois |
| un commit d'agent signé d'un autre nom | `scripts/git-hooks/commit-msg`, branché par `scripts/debut-seance.sh` ; le garde le revérifie à la pousse |
| un plafond relevé par l'agent qui devait le respecter | `web/scripts/plafonds-cliquet.mjs`, batterie et CI ; dérogation motivée dans `plafonds-derogations.json` |
| des copies de travail parties de `main` | `worktree.baseRef: "head"` dans `.claude/settings.json` |
| les règles apprises perdues au résumé de la conversation | `.claude/rules/travail-en-seance.md`, chargé à chaque ouverture |

## Les crédits de l'API

- **Ce qu'ils couvrent** : l'API Claude (dont les lots à moitié prix et la lecture de PDF et d'images), le
  SDK d'agents et les agents hébergés. **Pas Claude Code** : ni cette session, ni `claude -p`, ni l'action
  GitHub de Claude Code. Ils expirent à la fin de chaque mois de facturation.
- **Où va la clé** : dans une variable d'environnement de l'environnement de la session, nommée
  `BAC_CLE_API`, saisie par le propriétaire (jamais dans la conversation, jamais sous le nom
  `ANTHROPIC_API_KEY`). Côté console : rechargement automatique coupé, et un espace de travail dédié avec un
  plafond mensuel.
- **À quoi ils servent, dans l'ordre** : (1) le solveur indépendant, qui reçoit la capture « avant » de
  chaque question et ses options, résout sans la clé, et dont les désaccords vont au relecteur ; (2) la
  lecture citée des corrigés officiels pour lever les réserves « à vérifier » ; (3) le SDK d'agents,
  pour écrire une leçon entière hors de l'abonnement : `scripts/lecon-par-credit-api.sh`
  ([ADR 0051](decisions/0051-une-lecon-payee-par-le-credit-de-l-api.md)), une leçon par séance fille, sous
  plafond de dépense. Le premier tourne depuis le 7 décembre (rapport 34), le troisième depuis le 8 ; le deuxième
  n'a pas encore tourné.
