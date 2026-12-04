# Le pipeline : qui fait quoi, et comment on lance une nuit

> Une page. Elle décrit la chaîne telle qu'elle tourne ; les raisons sont dans les ADR
> [0049](decisions/0049-chaine-v2-modeles-ouverture.md) et [0050](decisions/0050-postes-de-la-chaine-credits-outils-google.md).
> Ce qui n'a pas encore tourné une fois est marqué **(non vérifié)**.

## Les postes

| # | Poste | Qui | Avec quoi | Ce que ça consomme |
|---|---|---|---|---|
| 1 | Plan d'une leçon | Claude | `notion-designer`, puis la chaîne `plan-lecon` (critique pédagogie + fidélité au bac, révision) | abonnement Claude |
| 2 | Première version | **Neon dans Antigravity** | lot 6 de la [file](revue-externe/FILE-ANTIGRAVITY.md), flux `lecon-complete` ; une PR brouillon par leçon | abonnement Google |
| 2 bis | Première version, sans Neon | Claude | chaîne `lecon`, étape « Écrire » | abonnement Claude |
| 3 | Mesures | du code | contrôles, `pilotes-captures`, `pilotes-fuites`, `pilotes-fuites-ecran` | rien |
| 4 | Relecture, correction, vérification | Claude | chaîne `lecon` (avec `depart` = la PR de Neon) : relecteur dans le navigateur, correcteur, deux tours au plus | abonnement Claude |
| 5 | Les bonnes réponses | **Neon** et **l'API Claude** | lot 7, flux `verifier-cles` ; solveur indépendant sur les captures **(non vérifié, à écrire)** | abonnement Google ; crédits |
| 6 | Les sources | **NotebookLM** et **l'API Claude** | carnets de [`revue-externe/NOTEBOOKLM.md`](revue-externe/NOTEBOOKLM.md) ; lecture citée des PDF officiels **(non vérifié, à écrire)** | gratuit ; crédits |
| 7 | Fusion | Claude | `scripts/verif-commit.sh`, une pousse par unité vérifiée, CI verte | abonnement Claude |
| 8 | Production | **le propriétaire** | séance supervisée (synchronisation, migrations, fusion vers `main`) | — |

Règle de répartition : Neon écrit et contre-vérifie (regard d'une autre famille de modèles, quota du
propriétaire) ; Claude juge, corrige et fusionne ; le code mesure tout ce qui peut l'être ; les crédits de
l'API paient le travail de masse qui n'a pas besoin de cette session.

## Lancer une nuit

**Côté propriétaire, trois gestes.**

1. **Antigravity, modèle Neon.** Coller, dans le dépôt à jour :
   « Lis AGENTS.md, puis traite le lot 7 de docs/revue-externe/FILE-ANTIGRAVITY.md avec le flux lot, genre
   verifier-cles. Travaille sans t'arrêter et sans poser de question, jusqu'à la dernière ligne ou jusqu'à la
   fin de ton quota. À chaque nouveau lancement, reprends à la première ligne « à faire ». »
   Pour les premières versions : même phrase avec « lot 6 » et « genre lecon-complete ».
2. **Dire à Claude « lance la nuit »** dans cette session, avec le périmètre s'il diffère de l'ordre ci-dessous.
3. Au réveil : lire le bilan de Claude, et fermer ou relancer Antigravity.

**Relancer Neon sans y être (non vérifié sur ce poste).** Antigravity a une ligne de commande :
`agy -p "<la phrase ci-dessus>" --model <nom donné par agy models>` exécute une demande et s'arrête ; la
connexion se fait une fois, dans une session `agy` ordinaire. Sans approbation possible, une demande refusée
est sautée : l'exécution a donc besoin des permissions accordées d'avance, ou de `--dangerously-skip-permissions`
(décision du propriétaire, sur son propre poste). L'application a aussi des automatisations (`/automation`,
cadence horaire à hebdomadaire ou cron) : chaque exécution part d'une conversation neuve, ce qui convient à
la file (« reprends à la première ligne à faire ») ; la documentation ne propose pour elles que Flash Lite,
Flash ou Pro.

**Côté Claude, l'ordre d'une nuit.** Chaque unité se fusionne seule ; si l'usage manque, la nuit s'arrête
proprement entre deux unités.

1. Fusionner ce qui est prêt ; reprendre ce qui est à moitié fait.
2. Passer par la chaîne `lecon` les leçons dont le plan est approuvé.
3. Traiter chaque PR d'Antigravity arrivée : une leçon passe par `lecon` avec `depart` ; un rapport de clés
   donne une correction par clé fausse ou question ambiguë, vérifiée par le calcul.
4. Écrire et critiquer les plans suivants du palier 1.
5. Bilan dans `docs/ETAT.md` : ce qui est fusionné, ce qui reste, ce qui n'a pas été vérifié.

Jamais pendant une nuit : toucher à `main`, fusionner la PR 2, lancer une migration.

## Donner à Claude la main sur le poste du propriétaire (facultatif)

Dans l'application Claude pour ordinateur : Réglages → Code → Remote Control ; activer « Let your phone and
claude.ai start sessions here » et « Let cloud sessions run commands here in auto mode », puis ajouter le
dossier du dépôt. L'application doit rester ouverte. La session peut alors exécuter des commandes dans ce
dossier (donc `agy`), pas piloter l'écran. **(non vérifié sur ce poste)**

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
  lecture citée des corrigés officiels pour lever les réserves « à vérifier » ; (3) un essai du SDK d'agents
  pour faire tourner relecteur et correcteur hors de l'abonnement. Aucun des trois n'a encore tourné.
