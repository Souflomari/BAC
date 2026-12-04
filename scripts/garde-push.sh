#!/usr/bin/env bash
# garde-push — refuse `git push` tant que la batterie locale n'a pas réussi sur le commit de tête.
#
# Appelé par le hook PreToolUse du projet (.claude/settings.json) : il reçoit sur l'entrée standard
# l'appel d'outil en JSON. Il ne bloque (code 2) que pour une vraie commande `git push`, dans trois cas :
# 1. le témoin écrit par scripts/verif-commit.sh ne porte pas le commit de tête ; 2. un commit non poussé
# porte une attribution inattendue ; 3. la CI tourne encore sur le commit distant.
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
if ! { [ -f "$temoin" ] && [ "$(cat "$temoin")" = "$tete" ]; }; then
  echo "Pousse refusée : la batterie locale n'a pas réussi sur ${tete:0:8}. Lance scripts/verif-commit.sh (il écrit le témoin quand tout est vert), puis pousse. Une pousse par unité vérifiée." >&2
  exit 2
fi
gitdir=$(dirname "$temoin")
branche=$(git -C "$racine" rev-parse --abbrev-ref HEAD 2>/dev/null)
distant=$(git -C "$racine" rev-parse -q --verify "origin/$branche" 2>/dev/null)

# 2. L'attribution. Tout commit non poussé qui porte une ligne « Co-Authored-By: Claude … » doit porter
# celle que la séance impose (.git/attribution). Le crochet commit-msg la pose ; ceci rattrape un commit
# fait avant que le crochet soit branché (leçon : deux commits d'agents signés d'un autre nom).
attendu="$gitdir/attribution"
if [ -s "$attendu" ] && [ -n "$distant" ]; then
  ligne=$(head -1 "$attendu")
  fautifs=$(git -C "$racine" log --format='%h%x09%(trailers:key=Co-Authored-By,valueonly,separator=|)' "$distant..HEAD" 2>/dev/null \
    | awk -F'\t' -v l="${ligne#Co-Authored-By: }" '{ n = split($2, t, "|"); for (i = 1; i <= n; i++) if (t[i] ~ /^Claude / && t[i] != l) { print $1; break } }' | tr '\n' ' ')
  if [ -n "$fautifs" ]; then
    echo "Pousse refusée : attribution inattendue dans ${fautifs}(attendu : $ligne). Réécris le message de ces commits, relance scripts/verif-commit.sh, puis pousse." >&2
    exit 2
  fi
fi

# 3. La CI du commit distant. Une pousse pendant que la CI tourne l'annule (concurrency: cancel-in-progress) :
# le commit précédent n'est alors jamais confirmé seul (leçon : trois fois). Pour passer outre une fois,
# créer le fichier .git/pousse-quand-meme : il est consommé par cette pousse.
if [ -f "$gitdir/pousse-quand-meme" ]; then rm -f "$gitdir/pousse-quand-meme"; exit 0; fi
if [ -n "$distant" ] && command -v gh > /dev/null 2>&1; then
  depot=$(git -C "$racine" remote get-url origin 2>/dev/null | sed -nE 's#.*github\.com[:/]+([^/]+/[^/]+)$#\1#p' | sed 's#\.git$##')
  if [ -n "$depot" ]; then
    en_cours=$(timeout 10 gh api "repos/$depot/commits/$distant/check-runs" --jq '[.check_runs[] | select(.app.slug == "github-actions" and .status != "completed")] | length' 2>/dev/null)
    case "$en_cours" in
      ''|0) ;;
      *[!0-9]*) ;;
      *) echo "Pousse refusée : la CI tourne encore sur ${distant:0:8} ($en_cours job(s)) ; pousser maintenant l'annulerait. Attends sa fin (gh api repos/$depot/commits/$distant/check-runs), ou crée .git/pousse-quand-meme pour passer outre une fois." >&2
         exit 2 ;;
    esac
  fi
fi
exit 0
