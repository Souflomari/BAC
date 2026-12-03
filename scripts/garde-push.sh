#!/usr/bin/env bash
# garde-push — refuse `git push` tant que la batterie locale n'a pas réussi sur le commit de tête.
#
# Appelé par le hook PreToolUse du projet (.claude/settings.json) : il reçoit sur l'entrée standard
# l'appel d'outil en JSON. Il ne bloque (code 2) que dans un seul cas : la commande contient
# `git push` et le témoin écrit par scripts/verif-commit.sh ne porte pas le commit de tête.
# Toute autre situation, y compris une erreur de ce script, laisse passer (leçon : deux pousses avec
# une batterie rouge, parce qu'une chaîne `commande | tail && git push` cachait le code de sortie).
cmd=$(jq -r '.tool_input.command // empty' 2>/dev/null) || exit 0
# Une vraie pousse : `git push` en position de commande (début de ligne, ou après && || ; ( then do),
# pas la même suite de mots citée dans un message ou une chaîne.
printf '%s\n' "$cmd" | grep -Eq '(^|&&|\|\||;|\(|then|do)[[:space:]]*git[[:space:]]+(-C[[:space:]]+[^[:space:]]+[[:space:]]+)?push([[:space:]]|$)' || exit 0
racine=$(git rev-parse --show-toplevel 2>/dev/null) || exit 0
tete=$(git -C "$racine" rev-parse HEAD 2>/dev/null) || exit 0
temoin="$(git -C "$racine" rev-parse --git-common-dir 2>/dev/null)/verif-ok"
case "$temoin" in /*) ;; *) temoin="$racine/$temoin" ;; esac
if [ -f "$temoin" ] && [ "$(cat "$temoin")" = "$tete" ]; then exit 0; fi
echo "Pousse refusée : la batterie locale n'a pas réussi sur ${tete:0:8}. Lance scripts/verif-commit.sh (il écrit le témoin quand tout est vert), puis pousse. Une pousse par unité vérifiée." >&2
exit 2
