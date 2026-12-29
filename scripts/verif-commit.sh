#!/usr/bin/env bash
# verif-commit — la batterie locale (le job `source` de la CI, puis pilotes-fuites-ecran et pilotes-regles) sur un COMMIT,
# dans un arbre propre, tel que la CI le verra. Le geste d'avant chaque poussée.
#
#   scripts/verif-commit.sh            # HEAD
#   scripts/verif-commit.sh <commit>
#
# Pourquoi un arbre à part : la batterie lancée dans l'arbre de travail mesure aussi ce qui n'est
# pas commité (fichiers non suivis, modifications en cours) — elle peut être verte sur ce que la CI
# ne recevra jamais. Ici, un `git worktree` détaché sur le commit, avec le node_modules de web/
# emprunté par lien symbolique (aucune installation). L'arbre est réutilisé d'une fois sur l'autre.
#
# Journal complet : $VERIF_ARBRE/../verif-commit.log. POSIX (Linux, macOS, WSL2).
set -u
RACINE=$(git rev-parse --show-toplevel) || exit 9
REF=$(git -C "$RACINE" rev-parse "${1:-HEAD}") || exit 9
ARBRE=${VERIF_ARBRE:-$(cd "$RACINE/.." && pwd)/$(basename "$RACINE")-verif}
JOURNAL=$(dirname "$ARBRE")/verif-commit.log
if [ ! -d "$ARBRE/.git" ] && [ ! -f "$ARBRE/.git" ]; then
  git -C "$RACINE" worktree add -q --detach "$ARBRE" "$REF" > /dev/null || exit 9
fi
# Une seule batterie à la fois : la phase navigateur suit le bilan de la phase `source`, qu'on prend pour la fin. Deux
# lancements partagent l'arbre, le journal et le port 3961, et chaque leçon échoue (26 décembre). Un verrou mort se reprend.
VERROU="$ARBRE.pid"
if [ -f "$VERROU" ] && kill -0 "$(cat "$VERROU")" 2>/dev/null; then
  echo "verif-commit tourne déjà (processus $(cat "$VERROU")) : attendre sa fin." >&2; exit 8
fi
echo $$ > "$VERROU"
trap 'rm -f "$VERROU"' EXIT
git -C "$ARBRE" checkout -q --detach "$REF" || exit 9
[ -e "$ARBRE/web/node_modules" ] || ln -s "$RACINE/web/node_modules" "$ARBRE/web/node_modules"
cd "$ARBRE/web" && timeout 1800 node scripts/batterie-locale.mjs > "$JOURNAL" 2>&1
code=$?
# La réponse lisible À L'ÉCRAN avant la question (pilotes-fuites-ecran, job `rendu` de la CI) : il faut un build et
# un navigateur. Seulement pour les leçons que le commit touche par rapport à la branche visée, ou toutes si un
# fichier partagé bouge (scripts/verif-ecran-lecons.mjs) ; VERIF_ECRAN=toutes force les 34. Mêmes plafonds que la CI.
# Leçon : muscle (PR 82) et ondes-periodiques (PR 76), vertes ici et rouges en CI tant que ce contrôle n'y était pas.
LECONS=${VERIF_ECRAN:-$(node scripts/verif-ecran-lecons.mjs "$REF")}
if [ "$LECONS" = "aucune" ]; then
  echo "· pilotes-fuites-ecran : aucune leçon pilote touchée, rien à parcourir" >> "$JOURNAL"
else
  t0=$(date +%s)
  # Next garde les résultats d'ESLint d'une version à l'autre : une règle neuve de la 15.5 passait ici, rouge en CI et chez Vercel.
  rm -rf .next/cache/eslint
  if timeout 1200 npx next build > "$JOURNAL.build" 2>&1; then
    [ "$LECONS" = "toutes" ] && seules=() || seules=(--pilote "$LECONS")
    # Une syntaxe qu'iOS 15 refuse rend la page blanche ; rien d'autre ici ne la voit (rouge en CI le 24 décembre).
    timeout 120 node scripts/syntaxe-vieux-moteurs.mjs --porte >> "$JOURNAL" 2>&1
    cs=$?
    [ "$cs" -eq 0 ] || echo "✗ syntaxe des vieux navigateurs (iOS 15) — code $cs" >> "$JOURNAL"
    # Le compresseur de Next 15.5 a cassé du code juste (rlc-libre, 25 décembre) : la batterie était verte.
    timeout 120 node scripts/noms-non-declares.mjs --porte >> "$JOURNAL" 2>&1
    cn=$?
    [ "$cn" -eq 0 ] || { echo "✗ noms non déclarés dans les fichiers livrés — code $cn" >> "$JOURNAL"; cs=$cn; }
    timeout 2400 node scripts/pilotes-fuites-ecran.mjs --porte --port 3961 ${seules[@]+"${seules[@]}"} >> "$JOURNAL" 2>&1
    ce=$?
    # Les règles du format (mots par étape…) : six mots de trop dans un énoncé, vert ici et rouge en CI (28 décembre).
    timeout 1200 node scripts/pilotes-regles.mjs --porte --port 3961 ${seules[@]+"${seules[@]}"} >> "$JOURNAL" 2>&1
    cr=$?
    [ "$cr" -eq 0 ] || { echo "✗ pilotes-regles — code $cr" >> "$JOURNAL"; ce=$cr; }
    [ "$cs" -eq 0 ] || ce=$cs
  else
    tail -20 "$JOURNAL.build" >> "$JOURNAL"; ce=1
  fi
  if [ "$ce" -eq 0 ]; then echo "✓ pilotes-fuites-ecran ($LECONS) — $(( $(date +%s) - t0 )) s, build compris" >> "$JOURNAL"
  else echo "✗ pilotes-fuites-ecran ($LECONS) — code $ce" >> "$JOURNAL"; code=1; fi
fi
# Le témoin lu par scripts/garde-push.sh : le commit sur lequel la batterie vient de réussir.
TEMOIN=$(git -C "$RACINE" rev-parse --git-common-dir)/verif-ok
case "$TEMOIN" in /*) ;; *) TEMOIN="$RACINE/$TEMOIN" ;; esac
if [ "$code" -eq 0 ]; then echo "$REF" > "$TEMOIN"; else rm -f "$TEMOIN"; fi
echo "batterie $REF → exit $code   (journal : $JOURNAL)"
grep -E "✗" "$JOURNAL" | head -12
grep -E "^(batterie verte|[0-9]+ contrôle)|pilotes-fuites-ecran \(" "$JOURNAL"
exit $code
