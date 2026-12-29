#!/usr/bin/env bash
# debut-seance — appelé par le hook SessionStart du projet (.claude/settings.json), à chaque ouverture,
# reprise ou résumé de la conversation. Deux gestes, sans jamais faire échouer l'ouverture :
#  1. brancher les crochets git du dépôt (scripts/git-hooks) dans ce clone ;
#  2. dire en trois lignes où en est la branche, pour que la séance reparte de faits et non de souvenirs.
racine=$(git rev-parse --show-toplevel 2>/dev/null) || exit 0
cd "$racine" || exit 0
# Chemin absolu : une copie de travail partie d'un commit plus ancien n'a pas ce dossier, et un chemin relatif
# y laisserait le crochet introuvable (constaté le 2026-12-04 sur une copie d'agent).
git config core.hooksPath "$racine/scripts/git-hooks" 2>/dev/null
branche=$(git rev-parse --abbrev-ref HEAD 2>/dev/null)
tete=$(git rev-parse --short=8 HEAD 2>/dev/null)
non_pousses=$(git rev-list --count "origin/$branche..HEAD" 2>/dev/null || echo "?")
temoin=$(cat "$(git rev-parse --git-common-dir)/verif-ok" 2>/dev/null | cut -c1-8)
copies=$(git worktree list 2>/dev/null | grep -c '/.claude/worktrees/')
echo "État du dépôt à l'ouverture : branche $branche, tête $tete, $non_pousses commit(s) non poussé(s), batterie réussie sur ${temoin:-aucun commit}, $copies copie(s) de travail d'agent."
[ -s "$(git rev-parse --git-common-dir)/attribution" ] || echo "À faire avant le premier commit : écrire dans .git/attribution les lignes d'attribution que la séance impose (le crochet commit-msg les posera)."
exit 0
