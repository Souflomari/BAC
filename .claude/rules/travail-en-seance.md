# Le travail en séance : ce que la mémoire de la conversation ne garde pas

> Chargé à chaque ouverture et après chaque résumé. Chaque ligne vient d'une erreur faite au moins une
> fois ; quand un contrôle par code la tient, il est nommé. La chaîne complète : [`docs/PIPELINE.md`](../../docs/PIPELINE.md).

## Pousser

- `scripts/verif-commit.sh` dans un appel, `git push` dans un appel **séparé** : le garde
  (`scripts/garde-push.sh`) lit le témoin avant que la commande s'exécute.
- Une pousse par unité vérifiée. Le garde refuse de pousser pendant que la CI tourne sur le commit distant
  (une pousse l'annulerait) ; pour passer outre une fois, créer `.git/pousse-quand-meme`.
- GitHub : seulement `gh api` (REST). Jamais `main`, jamais la PR 2.

## Signer

- Au début d'une séance, écrire dans `.git/attribution` les lignes d'attribution que la séance impose. Le
  crochet `scripts/git-hooks/commit-msg` les pose sur chaque commit de ce clone, agents compris.
- Le travail d'une séance fille (sa propre signature, sa propre branche, sa PR) entre ici en **un commit de
  cette séance** qui dit d'où il vient : `git merge --no-commit <branche>`, résoudre, `git merge --quit`, puis un
  `git commit` ordinaire (il signe ; `git commit-tree` ne signe pas, et GitHub affiche alors « Unverified » :
  trois commits du 5 décembre). Le garde refuse une autre signature ; on ne réécrit ni les commits d'une autre
  séance ni le garde pour passer.

## Déléguer

- Un agent ne reçoit jamais un chiffre à atteindre : il reçoit des défauts et des exemples. Un plafond ne
  remonte pas (`web/scripts/plafonds-cliquet.mjs`) ; une dérogation s'écrit avec sa raison, par celui qui fusionne.
- Une citation d'un sujet du bac ne se reformule jamais pour faire taire un contrôle.
- Une séance fille neuve par unité, deux ou trois à la fois (ADR 0053) : une longue séance relit tout son contexte à
  chaque tour, et c'est le gros de la dépense.
- Deux agents qui construisent en même temps, au plus, dans un conteneur de quatre cœurs. Au-delà : des
  séances filles, une par leçon.
- Un agent commite au fil de l'eau sur sa branche : un travail non commité se perd quand l'agent est arrêté.
- Un serveur s'arrête par son numéro de processus (`lsof -ti :<port>`, ou `ss -ltnp | grep ':<port> '` quand `ss` est là ; puis `kill`), jamais par `pkill -f`.
  `lsof` ne voit pas toujours le serveur : vérifier avec `ps -eo pid,args | grep next-server` qu'il est bien mort avant
  d'en lancer un autre. Un ancien serveur sur un build neuf rend des pages qui ne démarrent pas (22 décembre).
- Le rapport d'un agent est un témoignage, pas une preuve : regarder le diff et au moins les captures des
  étapes changées avant de fusionner.
- Avant de lancer des agents : `get_session` sans identifiant, champ `rate_limit_info`. Fenêtre de cinq heures
  en `allowed_warning` : ne rien lancer avant `resetsAt`. À la limite, toute la séance se fige jusqu'à la remise
  à zéro (nuit du 4 au 5 décembre : 5 h 45 perdues, deux correcteurs coupés en plein travail).

## Tenir l'état

- Ce qui doit survivre à la conversation va dans `docs/ETAT.md` (état), un ADR (décision) ou la file
  d'Antigravity (travail en attente), pas dans un message.
- Ne jamais attendre par `sleep` ni par une boucle qui cite sa propre commande : une tâche de fond prévient
  quand elle finit.
