#!/usr/bin/env bash
# neon.sh — lance Neon (Antigravity en ligne de commande, `agy`) sur la file, sans personne devant l'écran.
# Même rôle que scripts/neon.ps1, pour Linux, macOS ou WSL. Le poste du propriétaire n'est pas relié à la
# session Claude : GitHub est le seul lien. Claude écrit la file et la pousse ; ce script la lit et ne
# lance Neon que s'il reste une ligne « à faire ». Neon rend son travail en PR brouillon.
#
#   scripts/neon.sh --essai                 dit ce qu'il ferait, ne lance rien
#   scripts/neon.sh --modele <nom>          <nom> : une ligne de `agy models`
#   scripts/neon.sh --mode auto             mode de permission de agy (accept-edits, auto, plan) ; auto par défaut
#   scripts/neon.sh --sans-demander         remplace le mode par --dangerously-skip-permissions (décision du propriétaire)
#
# Permissions : sans personne pour approuver, agy SAUTE toute action à approuver et finit avec le code 0.
# Accorder d'avance les commandes du travail dans ~/.gemini/antigravity-cli/settings.json :
#   "permissions": { "allow": ["command(git)", "command(gh)", "command(npm)", "command(npx)", "command(node)"] }
#
# Toutes les cinq heures (crontab -e) :  0 */5 * * * cd <dépôt> && scripts/neon.sh --modele <nom>
# Non vérifié à l'écriture : n'a jamais tourné sur le poste du propriétaire. Journal : .neon-journal.txt.
set -u
racine=$(cd "$(dirname "$0")/.." && pwd); cd "$racine" || exit 1
journal="$racine/.neon-journal.txt"
note() { printf '%s %s\n' "$(date +%FT%T)" "$1" | tee -a "$journal"; }

modele="${BAC_NEON_MODELE:-}"; duree="4h"; mode="auto"; sans=0; essai=0
while [ $# -gt 0 ]; do
  case "$1" in
    --modele) modele="$2"; shift 2 ;;
    --duree) duree="$2"; shift 2 ;;
    --mode) mode="$2"; shift 2 ;;
    --sans-demander) sans=1; shift ;;
    --essai) essai=1; shift ;;
    *) echo "option inconnue : $1" >&2; exit 2 ;;
  esac
done

# Un seul lancement à la fois : un verrou de moins de six heures arrête celui-ci.
verrou="$racine/.git/neon.verrou"
if [ -f "$verrou" ] && [ -n "$(find "$verrou" -mmin -360 2>/dev/null)" ]; then
  note "un lancement est déjà en cours (verrou récent) : arrêt"; exit 0
fi

# La file vivante est sur antigravity/file quand cette branche existe, sinon sur la branche de travail.
git fetch origin --quiet
ref="origin/claude/vibrant-fermi-v1lxj5"
[ -n "$(git ls-remote --heads origin antigravity/file)" ] && ref="origin/antigravity/file"
if ! git show "$ref:docs/revue-externe/FILE-ANTIGRAVITY.md" | grep -Eq '\|[[:space:]]*à faire[[:space:]]*\|'; then
  note "aucune ligne « à faire » dans la file ($ref) : rien à lancer"; exit 0
fi

phrase="Lis AGENTS.md, puis traite la file docs/revue-externe/FILE-ANTIGRAVITY.md avec le flux lot (.agents/skills/lot/SKILL.md) : prends le lot courant indiqué en tête de la file. Travaille sans t'arrêter et sans poser de question, jusqu'à la dernière ligne ou jusqu'à la fin de ton quota. Reprends à la première ligne « à faire »."
set -- -p "$phrase" --print-timeout "$duree" --output-format json
[ -n "$modele" ] && set -- "$@" --model "$modele"
if [ "$sans" = 1 ]; then set -- "$@" --dangerously-skip-permissions; else set -- "$@" --mode "$mode"; fi

if [ "$essai" = 1 ]; then note "essai, rien n'est lancé : agy $*"; exit 0; fi

: > "$verrou"; trap 'rm -f "$verrou"' EXIT
note "lancement (file : $ref ; modèle : ${modele:-celui par défaut})"
agy "$@" >> "$journal" 2>&1
note "fin, code $?"
