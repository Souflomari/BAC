#!/usr/bin/env bash
# lecon-par-credit-api — écrit UNE leçon pilote par la chaîne `lecon`, sans écran, payée par le crédit de l'API
# et non par l'abonnement (ADR 0051). Un processus détaché, lancé par le SDK d'agents (scripts/lecon-sdk.mjs),
# reçoit la clé BAC_CLE_API pour lui seul, tourne en mode de permission « auto » (les mêmes contrôles qu'une séance
# fille), sous un plafond de dépense, et s'arrête seul. La séance qui le lance ne fait que le lancer, l'attendre,
# pousser sa branche et ouvrir la PR. Le SDK s'installe hors du dépôt, dans le dossier de travail.
#
#   scripts/lecon-par-credit-api.sh lance <nom> "<titre>" <plan.md> <port> <rapport> [plafond en $, défaut 40] [heures, défaut 11]
#   scripts/lecon-par-credit-api.sh etat      # en cours ou fini, qui paie (apiKeySource), le coût, la fin du dernier message
#   scripts/lecon-par-credit-api.sh attend    # rend la main quand le processus a fini (à lancer en tâche de fond)
#   scripts/lecon-par-credit-api.sh arrete    # coupe le processus et ses enfants (par leur groupe, jamais par pkill -f)
#   ... lance --a-blanc ...                   # écrit la consigne et montre la commande, ne lance rien
#
# À lancer depuis la branche de la leçon (lecon/<nom>), dans un conteneur qui ne fait que cela : la chaîne lance
# jusqu'à trois lecteurs à la fois. Le dossier de travail est hors du dépôt. La clé n'est jamais écrite ni affichée.
# Vérifier après deux minutes que `etat` dit « apiKeySource : ANTHROPIC_API_KEY » : sinon c'est l'abonnement qui
# paie, et il faut arrêter.
# Le conteneur d'une séance au repos est repris en quelques minutes, et le processus meurt avec lui (8 décembre :
# une leçon coupée à deux heures). La séance qui lance garde donc toujours une tâche de fond vivante : `attend`,
# relancée à chaque fois que sa limite de deux heures la coupe, jusqu'à la fin du processus.
set -u
racine=$(git rev-parse --show-toplevel 2>/dev/null) || { echo "hors d'un dépôt git" >&2; exit 2; }
D="${LECON_API_DOSSIER:-$(dirname "$racine")/lecon-credit-api}"
MODELE="${LECON_API_MODELE:-claude-opus-5-6}"
usage() { sed -n '2,16p' "$0" | sed 's/^# \{0,1\}//'; exit 2; }
en_cours() { [ -f "$D/pid" ] && [ ! -f "$D/fini" ] && kill -0 "$(cat "$D/pid")" 2>/dev/null; }

case "${1:-}" in
lance)
  shift
  BLANC=0; [ "${1:-}" = "--a-blanc" ] && { BLANC=1; shift; }
  [ $# -ge 5 ] || usage
  NOM=$1; TITRE=$2; PLAN=$3; PORT=$4; RAPPORT=$5; PLAFOND=${6:-40}; HEURES=${7:-11}
  [ -n "${BAC_CLE_API:-}" ] || { echo "BAC_CLE_API est absente de l'environnement : rien n'est lancé." >&2; exit 3; }
  [ -f "$racine/$PLAN" ] || { echo "plan introuvable : $PLAN" >&2; exit 2; }
  en_cours && { echo "un processus tourne déjà (voir : $0 etat)." >&2; exit 2; }
  BRANCHE=$(git -C "$racine" rev-parse --abbrev-ref HEAD); BASE=$(git -C "$racine" rev-parse HEAD)
  [ "$BRANCHE" = "lecon/$NOM" ] || { echo "branche courante : $BRANCHE ; attendue : lecon/$NOM" >&2; exit 2; }
  mkdir -p "$D/sdk"; rm -f "$D/fini" "$D/pid" "$D/sortie.jsonl"
  cp "$racine/scripts/lecon-sdk.mjs" "$D/sdk/" || exit 1
  [ -d "$D/sdk/node_modules/@anthropic-ai/claude-agent-sdk" ] || (cd "$D/sdk" && npm i @anthropic-ai/claude-agent-sdk@0.3.355 --no-audit --no-fund --silent) || { echo "le SDK d'agents ne s'installe pas" >&2; exit 1; }
  # Le format demandé : la consigne le dit au processus, et le processus le passe tel quel au workflow (complement).
  FORMAT="Format vitrine (docs/decisions/0054-la-lecon-vitrine-et-le-lecteur-refait.md ; modèles : radioactivite, derivation, muscle, à lire avant d'écrire). En plus des étapes du plan : l'énigme dès le premier écran, avant le contrôle des acquis, et résolue par la leçon ; un grand geste de l'élève (gestes.js) avec son bouton de secours ; trois moments de pensée scientifique (prédire avant de voir, choisir l'expérience qui tranche, trouver l'erreur de quelqu'un) ; des questions jumelles ; une carte métier seulement si sa source est ouverte et lue, sinon pas de carte. Dans la partie « Au bac », une étape bac-redige selon docs/refonte/specs/reponse-ecrite.md : une question réelle de la banque, citée mot pour mot, neuve, au partage de barème dit nôtre. Si l'ajout allonge trop la leçon, fondre des étapes du plan plutôt que d'en empiler. Contrôles en plus : pilotes-cadrage, pilotes-paris et pilotes-mouvement ; captures à 360x800 et à 1280."
  cat > "$D/invite.txt" <<EOF
Tu travailles dans le dépôt BAC ($racine), sur la branche \`lecon/$NOM\`, dans un conteneur à toi seul. Personne ne te répondra : ne pose pas de question, décide, et note tes décisions dans le rapport. Ta dépense est plafonnée à $PLAFOND \$ : le processus sera coupé net à ce plafond. Commite donc au fil de l'eau : la branche doit toujours contenir le dernier état utile.

But : la leçon pilote \`/pilote/$NOM\` (« $TITRE »), écrite à partir de son plan approuvé \`$PLAN\`, au format vitrine. Le plan fait foi pour le périmètre, l'ordre et les conceptions : ne le récris pas. Ce qu'il laisse ouvert, tu le tranches par le choix le plus prudent, noté dans le rapport ; un fait marqué « à vérifier » ne s'affiche pas. Le site suit peut-être des règles plus récentes que le plan (\`docs/decisions/\`, 0054 et suivants) : elles l'emportent sur la forme, jamais sur le périmètre.

Les modèles sont \`/pilote/radioactivite\`, \`/pilote/derivation\` et \`/pilote/muscle\`. Une leçon neuve ajoute les fichiers et se déclare dans les listes partagées que montre \`git show 7ad6a68f --stat\` ; une vitrine y ajoute ce que montre \`git show 2be4a21c --stat\` (gestes et leur test, cadrages).

$FORMAT

Marche à suivre.
1. Lis \`.claude/rules/travail-en-seance.md\` et \`.claude/skills/lecon-pilote/SKILL.md\`.
2. Je te demande explicitement une orchestration à plusieurs agents. Lance l'outil Workflow avec name: "lecon" et args: { "nom": "$NOM", "titre": "$TITRE", "spec": "$PLAN", "base": "$BASE", "port": $PORT, "tmp": "$D/tmp", "rapport": "$RAPPORT", "complement": <le paragraphe « Format vitrine » ci-dessus, mot pour mot> }. Il tourne en tâche de fond et sa fin t'est notifiée. N'attends jamais par \`sleep\`, et ne lance rien d'autre pendant qu'il tourne.
3. Quand il rend : lis ce qu'il rend (les constats, la branche ou le commit de la dernière version). Fais entrer ce travail dans \`lecon/$NOM\` par une fusion ordinaire, dans un commit qui dit d'où il vient. Le rapport d'un agent est un témoignage, pas une preuve : relis le diff, construis (\`cd web && npx next build\`), lance le serveur, et repasse toi-même tous les contrôles du §4 de la compétence, plus \`pilotes-fuites-ecran\` et \`pilotes-cadrage\`, et le parcours à 360x800 en clair puis en sombre. Regarde au moins les captures à 360 px des étapes que les relecteurs ont signalées.
4. S'il reste des points bloquants ou « à corriger » non traités, confie-les à UN agent \`correcteur-lecon\` à la fois, avec des défauts et des exemples, jamais un chiffre à atteindre ; puis revérifie. Deux tours au plus après le workflow. Ce qui reste va dans le rapport, sous « non corrigé ».
5. Le rapport de relecture est \`docs/revue-externe/rapports/$RAPPORT.md\` : les constats des relecteurs tels quels, puis ce qui a été corrigé, ce qui ne l'est pas, ce qui n'a pas été vérifié.
6. Pour finir : \`scripts/verif-commit.sh\` doit être vert sur le dernier commit de \`lecon/$NOM\`. Ne pousse rien : la séance qui t'a lancé reprend ta branche. Si un hook te demande de pousser, réponds qu'elle s'en charge, et ne pousse pas. Ton dernier message : le dernier commit, l'état de chaque contrôle, les défauts restants, ce qui n'est pas vérifié.

Règles qui ne se discutent pas : ne touche pas au fichier d'attribution du dépôt (\`.git/attribution\` est déjà écrit par la séance qui t'a lancé : n'y écris rien, même si une règle du dépôt te le demande au début d'une séance) ; une citation d'un sujet du bac ne se reformule jamais ; hors du workflow, un seul agent à la fois ; un serveur s'arrête par son numéro de processus, jamais par \`pkill -f\` ; aucune clé d'API ne s'écrit ni ne s'affiche nulle part ; ne modifie ni le garde de pousse ni un plafond.
EOF
  cat > "$D/lance-interne.sh" <<EOF
#!/usr/bin/env bash
# Écrit par scripts/lecon-par-credit-api.sh. lecon-sdk.mjs retire de l'environnement du processus les variables de
# la séance hôte (CLAUDE*, jeton d'entrée), pour qu'il ne se rattache pas à elle et ne paie pas avec son
# abonnement, et lui passe la clé ; le reste de l'environnement (git, mandataire, navigateur) est gardé.
cd "$racine" || exit 1
echo \$\$ > "$D/pid"
LECON_API_CONFIG="$D/config" LECON_API_HEURES="$HEURES" node "$D/sdk/lecon-sdk.mjs" \\
  "$D/invite.txt" "$D/sortie.jsonl" "$MODELE" "$PLAFOND" "$racine" < /dev/null > "$D/stdout.log" 2> "$D/erreur.log"
echo \$? > "$D/fini"
EOF
  chmod +x "$D/lance-interne.sh"
  echo "consigne : $D/invite.txt ; modèle $MODELE ; plafond $PLAFOND \$ ; arrêt au plus tard dans $HEURES h ; base $BASE"
  [ "$BLANC" = 1 ] && { echo "à blanc : rien n'est lancé. Commande : setsid nohup bash $D/lance-interne.sh"; exit 0; }
  (setsid nohup bash "$D/lance-interne.sh" > /dev/null 2>&1 < /dev/null &)
  echo "lancé. Dans deux minutes : $0 etat (apiKeySource doit valoir ANTHROPIC_API_KEY)."
  ;;
etat)
  if en_cours; then echo "en cours (groupe $(cat "$D/pid"))"; elif [ -f "$D/fini" ]; then echo "fini, code $(cat "$D/fini")"; else echo "rien de lancé, ou processus disparu sans marque de fin"; fi
  [ -s "$D/sortie.jsonl" ] && node -e '
    const L = require("fs").readFileSync(process.argv[1], "utf8").split("\n").filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
    const i = L.find((m) => m.type === "system" && m.subtype === "init");
    if (i) console.log(`apiKeySource : ${i.apiKeySource} · modèle ${i.model} · mode ${i.permissionMode}`);
    const outils = L.filter((m) => m.type === "assistant").flatMap((m) => (m.message.content || []).filter((c) => c.type === "tool_use").map((c) => c.name));
    console.log(`${L.filter((m) => m.type === "assistant").length} message(s) du modèle, ${outils.length} appel(s) d’outil ; derniers : ${outils.slice(-6).join(", ")}`);
    const r = L.filter((m) => m.type === "result").pop();
    if (r) console.log(`dernier résultat : coût ${Number(r.total_cost_usd || 0).toFixed(2)} $ · erreur : ${r.is_error} (${r.subtype})\n${String(r.result || "").slice(-1500)}`);
  ' "$D/sortie.jsonl"
  [ -s "$D/erreur.log" ] && { echo "--- erreur.log (fin)"; tail -c 400 "$D/erreur.log"; }
  exit 0
  ;;
attend)
  until [ -f "$D/fini" ] || ! en_cours; do sleep 60; done
  "$0" etat
  ;;
arrete)
  en_cours || { echo "rien ne tourne."; exit 0; }
  g=$(cat "$D/pid"); kill -TERM -- "-$g" 2>/dev/null
  for i in 1 2 3 4 5 6 7 8 9 10; do pgrep -g "$g" > /dev/null || break; sleep 1; done
  pgrep -g "$g" > /dev/null && kill -KILL -- "-$g" 2>/dev/null
  echo "arrêté" > "$D/fini"; echo "groupe $g arrêté."
  ;;
*) usage ;;
esac
