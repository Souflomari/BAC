# Audit du 4 décembre 2026 : la chaîne contre l'état de l'art

> Demandé par le propriétaire : comparer notre façon de travailler à ce que font les meilleurs usages de
> Claude Code, dire s'il faut des hooks, des agents ou autre chose, et faire de Neon un vrai poste de la
> chaîne. Suite de l'[audit du 3 décembre](2026-12-03-audit-processus.md), qui portait sur le processus ;
> celui-ci porte sur l'outillage. Deux recherches documentaires faites ce jour (documentation de Claude Code
> et articles d'ingénierie d'Anthropic ; documentation d'Antigravity et essais publiés sur Neon) ; les
> sources sont en fin de page. Ce qui n'a pas tourné une fois est dit **non vérifié**.

## 1. Le verdict

- **Ce que nous faisons déjà comme les meilleurs** : auteur et relecteur séparés, relecteur à contexte neuf,
  boucle écrite en code (deux chaînes enregistrées), contrôles par code avant tout jugement, modèle choisi
  par poste, plans critiqués avant l'écriture.
- **Ce qui manquait et qui est fait aujourd'hui** : trois garde-fous par code, chacun né d'une erreur
  répétée ; un état qui survit au résumé de la conversation ; les flux d'Antigravity au format que son
  outil lit encore demain ; un lanceur qui remplace le lien impossible avec le poste du propriétaire.
- **Le vrai trou** : **nous ne mesurons pas nos juges.** Personne ne sait quelle part des défauts notre
  relecteur trouve, ni si Neon en trouve plus ou moins. Tout l'état de l'art récent dit la même chose :
  on étalonne l'évaluateur sur des cas notés avant de lui faire confiance. Nous avons la matière (environ
  150 défauts consignés, sur des commits connus) et aucun jeu d'étalonnage.
- **Faut-il plus d'agents ?** Non. Quatorze suffisent ; il en faut des **mesurés**. **Des hooks ?** Oui,
  trois, pas plus : un garde-fou ne se justifie que par une erreur déjà commise.

## 2. Pratique par pratique

### Côté Claude

| Pratique | Qui la décrit | Nous, ce matin | Décision |
|---|---|---|---|
| Une règle violée deux fois devient un contrôle par code, pas une consigne de plus | documentation des hooks ; « harness design » | un seul garde (la pousse) | **fait** : attribution des commits (`scripts/git-hooks/commit-msg`), pousse refusée si l'attribution est fausse ou si la CI tourne encore (`scripts/garde-push.sh`) |
| Une liste d'acceptation que l'agent ne peut pas assouplir | « effective harnesses for long-running agents » | les plafonds étaient modifiables par l'agent qui devait les respecter | **fait** : `web/scripts/plafonds-cliquet.mjs`, dans la batterie et en CI ; dérogation écrite et motivée |
| L'état vit dans des fichiers ; il est réinjecté après un résumé | documentation « memory » et hooks | les règles apprises se perdaient à chaque résumé | **fait** : `.claude/rules/travail-en-seance.md` (chargé à chaque ouverture), `scripts/debut-seance.sh` au démarrage |
| Points de reprise : un travail interrompu se reprend | « multi-agent research system » | un agent arrêté laissait 11 fichiers non commités | **fait** dans les consignes de la chaîne : commits au fil de l'eau |
| **Évaluateur étalonné** sur des exemples notés ; une vingtaine de cas pour commencer | « harness design » ; « multi-agent research system » | absent | **à faire en premier** (§4) |
| Une unité de travail par séance neuve, à partir d'un fichier ; l'orchestrateur ne garde que les résultats | bonnes pratiques ; « effective harnesses » | une seule séance très longue, résumée de nombreuses fois, sur le modèle le plus cher | **à essayer** : une séance fille par leçon (chacune a sa machine de quatre cœurs), sur un modèle moins cher pour le travail mécanique. **Non vérifié.** |
| Déclenchement par un événement GitHub | documentation des tâches planifiées | absent : le propriétaire relaie | **au propriétaire** : une tâche déclenchée à l'ouverture d'une PR `antigravity/…` (texte dans [`PIPELINE.md`](../PIPELINE.md)) |
| Retirer un composant dont l'hypothèse ne tient plus | « harness design » | jamais fait | le contrôle des fuites à l'écran (0 fuite connue retrouvée sur 7) et le candidat aveugle passeront sur le jeu d'étalonnage ; celui qui ne trouve rien sort de la chaîne |
| Mémoire propre à un agent, nombre de tours plafonné, hooks dans la fiche d'un agent | documentation des sous-agents | non utilisés | **non retenu** : aucune erreur mesurée ne le demande |
| Règles par dossier | documentation « memory » | aucune | **non retenu** : le skill préchargé de chaque agent porte déjà le métier |
| Évaluation de plugins (`claude plugin eval`) | documentation | non utilisée | **non retenu** : il faudrait empaqueter nos agents en plugin, et l'outil n'a pas de mesure de rappel ; un script de comptage maison suffit |
| Plugins | documentation | aucun | **non** : un dépôt, un propriétaire |

### Côté Neon (Antigravity)

| Constat | Source | Décision |
|---|---|---|
| Le dossier `.agents/workflows/` est déprécié ; l'outil lit `.agents/skills/<nom>/SKILL.md` | documentation d'Antigravity | **fait** : sept flux déplacés, liens corrigés |
| Les automatisations de l'application ne proposent pas le modèle le plus fort ; la ligne de commande `agy -p` le permet | documentation | **fait** : `scripts/neon.ps1` et `scripts/neon.sh`, lancés à la main ou par le planificateur. **Non vérifié sur le poste.** |
| Sans personne pour approuver, une action à approuver est sautée et l'exécution finit « réussie » | documentation | permissions accordées d'avance (les commandes sont dans l'en-tête du lanceur) ; regarder le journal |
| Dans le seul essai indépendant trouvé, Neon relecteur trouve de vrais défauts que l'autre modèle manque, mais approuve trois changements gravement fautifs | un essai de praticien, novembre 2026 | **fait** dans `AGENTS.md` : Neon rend des constats avec preuve, jamais une approbation |
| Sur les bancs de code publiés, Neon et le meilleur modèle d'Anthropic sont au coude à coude | comparatifs secondaires | aucun des deux n'est « le relecteur » par principe : **c'est le jeu d'étalonnage qui répartit** |
| Des agents distants de Google tournent sans le poste et se relient à GitHub | documentation | **au propriétaire** : regarder si Neon y est proposé ; si oui, le poste n'est plus nécessaire |
| Sous-agents en copies de travail séparées | documentation | permis pour la vérification des clés seulement (trois à la fois) |
| Quota : fenêtre de cinq heures et plafond hebdomadaire, partagés entre les trois modèles | documentation | régler « dépassement sur crédits » à « jamais » ; le lanceur ne fait rien quand la file est vide |

## 3. Le lien avec le poste du propriétaire

Le poste ne se relie pas à la séance. Ce n'est pas nécessaire : **GitHub est le lien**. Claude écrit la file
et sa ligne « Lot courant », et la pousse ; le lanceur, sur le poste, lit la file sur GitHub et ne démarre
Neon que s'il reste une ligne à faire ; Neon rend des PR ; Claude les lit sur GitHub. Le propriétaire ne
relaie plus rien : il installe le lanceur une fois.

## 4. La suite, dans l'ordre

1. **Le jeu d'étalonnage.** Pour cinq leçons, le commit d'avant correction et la liste des défauts connus
   par clé d'étape (rapports 16, 20, 21 et 23), dans `docs/revue-externe/etalon/` ; un script qui compare un
   rapport de relecture à cette liste et rend rappel et faux positifs. Deux leçons servent d'exemples notés
   dans le skill du relecteur, trois servent de mesure, jamais les mêmes.
2. **Trois mesures sur ce jeu** : notre relecteur ; Neon avec le flux `relire-lecon` (un lot de la file) ;
   le candidat aveugle et le contrôle des fuites à l'écran. Le relecteur de première ligne devient celui
   qui trouve le plus ; l'autre contre-vérifie.
3. **Un essai sur deux leçons de Neon** : l'une arrive telle quelle chez Claude, l'autre après une relecture
   et une correction par Neon dans des conversations neuves. On compare ce que Claude trouve encore et ce
   que cela lui coûte.
4. **Une nuit par séances filles** : une leçon, une séance, une PR ; cette séance-ci ne lit que les bilans.
5. **Le solveur indépendant par l'API**, une fois la clé posée.

## 5. Ce qui n'est pas vérifié

Le lanceur PowerShell (pas de PowerShell ici) et `agy -p` sur le poste ; le hook de début de séance (il ne se
déclenche qu'à la prochaine ouverture) ; les séances filles ; la tâche déclenchée par GitHub ; tout chiffre
de coût. Les comparaisons de modèles viennent de sources secondaires ou d'un seul essai.

## Sources

Claude Code : [hooks](https://code.claude.com/docs/en/hooks.md) · [guide des hooks](https://code.claude.com/docs/en/hooks-guide.md) ·
[sous-agents](https://code.claude.com/docs/en/sub-agents.md) · [skills](https://code.claude.com/docs/en/skills.md) ·
[memory](https://code.claude.com/docs/en/memory.md) · [workflows](https://code.claude.com/docs/en/workflows.md) ·
[tâches planifiées](https://code.claude.com/docs/en/routines.md) · [bonnes pratiques](https://code.claude.com/docs/en/best-practices.md) ·
[environnements en nuage](https://code.claude.com/docs/en/cloud-environments.md) · [évaluation de plugins](https://code.claude.com/docs/en/plugin-evals.md).
Anthropic : [harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps) ·
[effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) ·
[multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system).
Antigravity : [règles](https://antigravity.google/docs/rules/) · [skills](https://antigravity.google/docs/skills/) ·
[des workflows aux skills](https://antigravity.google/docs/migration/workflows-to-skills/) ·
[mode sans fenêtre](https://antigravity.google/docs/cli/headless/) · [automatisations](https://antigravity.google/docs/commands/automation/) ·
[agents distants](https://antigravity.google/docs/remote-agents.md) · [sous-agents](https://antigravity.google/docs/subagents.md) ·
[offres et quotas](https://antigravity.google/docs/plans/) ·
[signalement 318 de la ligne de commande](https://github.com/google-antigravity/antigravity-cli/issues/318).
Neon : [essai comme relecteur de code](https://www.huuhka.net/testing-gemini-4-neon-as-a-code-reviewer/) ·
[comparatif](https://www.datacamp.com/blog/gemini-4-neon-vs-claude-opus-5-5) ·
[deux agents sur un dépôt](https://www.qodo.ai/glossary/what-is-cross-agent-code-review/).
