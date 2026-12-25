export const meta = {
  name: 'lecon',
  description: "Chaîne d'une leçon pilote : écrire depuis un plan approuvé, mesurer, relire dans le navigateur, corriger, vérifier",
  whenToUse: "Pour produire ou reprendre UNE leçon /pilote/<nom> à partir d'un plan approuvé et commité (docs/refonte/specs/). args : { nom, titre, spec, base, port, tmp, rapport, depart?, complement? }. Une leçon par exécution ; plusieurs exécutions en parallèle pour plusieurs leçons.",
  phases: [
    { title: 'Écrire', detail: 'un seul auteur, dans sa copie de travail' },
    { title: 'Mesurer', detail: 'contrôles, paquet de captures' },
    { title: 'Relire', detail: 'trois regards : écran en mouvement, science et calculs, exercices' },
    { title: 'Corriger', detail: 'correcteur neuf, puis vérification des étapes changées (deux tours au plus)' },
  ],
}

// args : nom ('rlc-libre'), titre, spec (chemin du plan), base (commit de la branche de travail qui contient le plan),
// port (entier, quatre ports consécutifs libres), tmp (dossier temporaire absolu de cette leçon),
// rapport (nom du fichier de rapport sans extension, ex. '24-relecture-rlc-libre'),
// complement (facultatif : ce que le plan ne dit pas, par exemple le format vitrine ; donné à l'auteur, aux relecteurs et aux correcteurs),
// depart (facultatif : commit d'une première version déjà écrite ailleurs, par exemple par Antigravity ; l'écriture est sautée).
const A = args
const PLUS = A.complement ? `\nEn plus du plan : ${A.complement}` : ''
const COPIE = (commit) => `Tu es dans ta propre copie de travail. Avant tout : \`git checkout --detach ${commit}\` (si le commit est introuvable : \`git fetch origin\` puis recommence) ; vérifie que web/node_modules existe, sinon \`ln -s /home/user/BAC/web/node_modules web/node_modules\` sans le commiter. Ne touche jamais à /home/user/BAC, ne pousse jamais.`
const POINTS = { type: 'array', items: { type: 'object', properties: { cle: { type: 'string' }, defaut: { type: 'string' }, preuve: { type: 'string' }, correction: { type: 'string' } }, required: ['cle', 'defaut', 'correction'] } }
const RELECTURE = { type: 'object', properties: { bloquants: POINTS, aCorriger: POINTS, aDiscuter: POINTS, nonVerifie: { type: 'string' } }, required: ['bloquants', 'aCorriger', 'nonVerifie'] }
const LIVRE = { type: 'object', properties: { commit: { type: 'string' }, branche: { type: 'string' }, resume: { type: 'string' }, controles: { type: 'string' }, nonVerifie: { type: 'string' } }, required: ['commit', 'resume', 'nonVerifie'] }

// ---------- 1. Écrire ----------
let version = A.depart ? { commit: A.depart, resume: 'première version fournie', nonVerifie: 'tout' } : null
if (!version) {
  phase('Écrire')
  version = await agent(
    `Écris la leçon « ${A.titre} » (/pilote/${A.nom}) à partir du plan approuvé ${A.spec}. ${COPIE(A.base)} Crée ta branche : \`git checkout -b lecon/${A.nom}\`. Sers ton build sur le port ${A.port}.
Charge le skill lecon-pilote et suis-le ; les fichiers et les champs d'une étape sont dans docs/refonte/08-kit-de-lecon.md. Le plan fait foi pour l'ordre, le périmètre et les conceptions erronées : imite ses trois étapes rédigées, et respecte pour chaque question son tableau « avant / après » (rien de la colonne « avant » ne donne la réponse ; ce qui la donne n'apparaît qu'à la révélation). Déclare la leçon dans toutes les listes partagées (kit, §1), inscris-la à 0 dans web/scripts/pilotes-fuites.plafonds.json, écris ses gabarits d'exercices et sa fiche du catalogue d'apprentissage.
Tu n'as pas fini tant que tous les contrôles du skill ne passent pas après ta dernière modification et que tu n'as pas regardé une capture avant réponse de chaque question, à 1280 et à 390 px. Commite au fil de l'eau sur ta branche, au moins à la fin de chaque partie de la leçon : un travail non commité se perd si tu es arrêté. Rends le hash du dernier commit, ta branche, ce qui est fait, le résultat exact des contrôles et ce que tu n'as pas vérifié.${PLUS}`,
    { label: `écrire ${A.nom}`, phase: 'Écrire', agentType: 'visual-author', isolation: 'worktree', schema: LIVRE })
  if (!version) return { nom: A.nom, etat: "l'écriture a échoué" }
}

// ---------- 2. Mesurer ----------
phase('Mesurer')
const mesures = await agent(
  `Travail mécanique, sans jugement : produire les mesures de la leçon /pilote/${A.nom} au commit ${version.commit}. ${COPIE(version.commit)}
Depuis web/ : \`npx next build\`, puis sers sur le port ${A.port + 1} (\`npx next start -p ${A.port + 1} &\`). Crée ${A.tmp} et lance, en gardant chaque sortie dans un fichier de ce dossier (lis l'en-tête de chaque script pour ses options et pour lui donner ton port) :
1. node scripts/pilotes-parcours.mjs --porte --pilote ${A.nom}, puis avec --ecran 390x844 ;
2. node scripts/pilotes-fuites.mjs --detail --pilote ${A.nom} ;
3. node scripts/pilotes-fuites-ecran.mjs --detail --pilote ${A.nom} ;
4. node scripts/pilotes-captures.mjs --pilote ${A.nom} --ecran 1280x800 --theme clair --sortie ${A.tmp}/captures-1280, puis --ecran 390x844 --theme sombre --sortie ${A.tmp}/captures-390 ;
Si l'un de ces scripts manque à ce commit (les deux derniers sont récents), prends-le sur la branche de travail, sans rien commiter : \`git checkout claude/vibrant-fermi-v1lxj5 -- web/scripts/<fichier>\` (et son fichier de plafonds s'il en demande un) ; s'il n'y est pas non plus, saute la commande et dis-le.
Arrête ton serveur par son numéro de processus (\`ss -ltnp | grep ':${A.port + 1} '\` puis kill), jamais pkill -f. Ne corrige rien, n'interprète rien. Rends : le dossier, pour chaque commande son code de sortie et le chemin de sa sortie, et les erreurs rencontrées.`,
  { label: `mesurer ${A.nom}`, phase: 'Mesurer', agentType: 'general-purpose', model: 'sonnet', effort: 'low', isolation: 'worktree',
    schema: { type: 'object', properties: { dossier: { type: 'string' }, commandes: { type: 'array', items: { type: 'object', properties: { commande: { type: 'string' }, code: { type: 'integer' }, sortie: { type: 'string' } }, required: ['commande', 'code'] } }, erreurs: { type: 'string' } }, required: ['dossier', 'commandes'] } })
if (!mesures) log(`${A.nom} : les mesures ont échoué ; la relecture se fera sans paquet de captures`)

// Le candidat aveugle est sorti de la chaîne le 2026-12-05 : sur le jeu d'étalonnage, il signalait 104 questions
// sur 109 et ne triait donc rien (docs/revue-externe/etalon/README.md).

// ---------- 3. Relire ----------
phase('Relire')
const pistes = mesures
  ? `Mesures déjà faites (ne les refais pas) : dossier ${A.tmp} — sorties des contrôles (dont les signalements de pilotes-fuites et de pilotes-fuites-ecran, à confirmer ou écarter un par un), paquets de captures captures-1280 et captures-390 (index.json, captures avant et après chaque question, bandes d'images des animations).`
  : `Aucun paquet de captures n'a pu être produit : fais tes propres captures.`
const interdit = `Tu ne modifies rien, tu ne commites rien, tu ne pousses rien. Dans chaque constat, \`cle\` est la clé exacte de l'étape (ou « exercice <n> », gabarits numérotés à partir de 1 dans l'ordre du fichier, ou « bilan »).`
// Trois regards, mesurés sur le jeu d'étalonnage (docs/revue-externe/etalon/README.md) : le relecteur dans le
// navigateur seul retrouvait 47 % des défauts bloquants connus ; avec les deux lecteurs spécialisés, 75 %.
const [ecran, science, exos] = await parallel([
  () => agent(
    `Relis la leçon /pilote/${A.nom} au commit ${version.commit}, première relecture. ${COPIE(version.commit)} Tes scripts et captures : ${A.tmp}/relecture. Ton serveur, si tu en as besoin (mauvaises réponses, second essai, curseurs, ce que le paquet ne montre pas) : port ${A.port + 2}, arrêté par son numéro de processus.
${pistes}
Pars du paquet de captures : regarde la capture « avant » de chaque question et la bande de chaque animation. La science et les exercices sont relus par deux autres lecteurs : ton affaire est ce que l'élève voit. Suis le skill relecture-navigateur pour l'ordre des recherches et la forme du rapport. ${interdit}${PLUS}`,
    { label: `relire ${A.nom} (écran)`, phase: 'Relire', agentType: 'relecteur-navigateur', isolation: 'worktree', schema: RELECTURE }),
  () => agent(
    `Relis la science et les calculs de la leçon /pilote/${A.nom} au commit ${version.commit}. ${COPIE(version.commit)} Ne construis pas le site. ${interdit}${PLUS}`,
    { label: `relire ${A.nom} (science)`, phase: 'Relire', agentType: 'relecteur-science', isolation: 'worktree', schema: RELECTURE }),
  () => agent(
    `Relis les exercices de la leçon /pilote/${A.nom} au commit ${version.commit} (web/src/components/pilote/exercices/${A.nom}.js). ${COPIE(version.commit)} Ne construis pas le site. ${interdit}`,
    { label: `relire ${A.nom} (exercices)`, phase: 'Relire', agentType: 'relecteur-exercices', isolation: 'worktree', schema: RELECTURE }),
])
const lus = [ecran, science, exos].filter(Boolean)
const relu = lus.length === 0 ? null : {
  bloquants: lus.flatMap((r) => r.bloquants || []),
  aCorriger: lus.flatMap((r) => r.aCorriger || []),
  aDiscuter: lus.flatMap((r) => r.aDiscuter || []),
  nonVerifie: [ecran ? `Écran : ${ecran.nonVerifie}` : "Écran : la relecture dans le navigateur a échoué.", science ? `Science : ${science.nonVerifie}` : 'Science : la relecture a échoué.', exos ? `Exercices : ${exos.nonVerifie}` : 'Exercices : la relecture a échoué.'].join(' '),
}
if (!relu) return { nom: A.nom, etat: 'écrite, non relue', commit: version.commit }
log(`${A.nom} : première relecture — ${relu.bloquants.length} bloquant(s), ${relu.aCorriger.length} à corriger`)

// ---------- 4. Corriger, vérifier (deux tours au plus) ----------
phase('Corriger')
let commit = version.commit, aFaire = relu, reste = null, tours = 0
while (tours < 2 && (aFaire.bloquants.length > 0 || aFaire.aCorriger.length > 0)) {
  tours++
  const corrige = await agent(
    `Corrige la leçon /pilote/${A.nom} d'après la relecture ci-dessous (tour ${tours}). ${COPIE(commit)} Reprends la branche : \`git checkout -B lecon/${A.nom}\`. Ton port : ${A.port + 3}.
${tours === 1 ? `Enregistre d'abord le rapport tel quel, mis en forme, dans docs/revue-externe/rapports/${A.rapport}.md (trois listes, puis ce qui n'a pas été vérifié).` : `Ajoute au rapport docs/revue-externe/rapports/${A.rapport}.md une section « Vérification, tour ${tours - 1} » avec ces points.`}
Tous les points « bloquants » et « aCorriger » ; « aDiscuter » seulement si c'est une réponse lisible avant sa question. Commite au fil de l'eau par-dessus ${commit} (un travail non commité se perd si tu es arrêté). Rends le hash du dernier commit, ce qui est corrigé, ce qui ne l'est pas et pourquoi, le résultat exact des contrôles, ce que tu n'as pas vérifié.
RELECTURE : ${JSON.stringify(aFaire)}${PLUS}`,
    { label: `corriger ${A.nom} (${tours})`, phase: 'Corriger', agentType: 'correcteur-lecon', isolation: 'worktree', schema: LIVRE })
  if (!corrige) { log(`${A.nom} : la correction du tour ${tours} a échoué`); break }
  const verifie = await agent(
    `Vérifie une correction de la leçon /pilote/${A.nom} : avant ${commit}, après ${corrige.commit}. ${COPIE(corrige.commit)} Tes scripts et captures : ${A.tmp}/verification-${tours}. Ton serveur : port ${A.port + 2}, arrêté par son numéro de processus.
Seulement les étapes changées (\`git diff ${commit} ${corrige.commit}\`) et leurs deux voisines, dans le navigateur, en mouvement, à 1280 et à 390 px ; plus cinq mauvaises réponses pour voir le second essai. Pour chaque point de la relecture ci-dessous : corrigé, à moitié, ou non. Cherche surtout le défaut créé à côté d'une correction. Dans « bloquants » et « aCorriger », ne mets que ce qui RESTE ou ce qui est NOUVEAU.
RELECTURE CORRIGÉE : ${JSON.stringify(aFaire)}`,
    { label: `vérifier ${A.nom} (${tours})`, phase: 'Corriger', agentType: 'relecteur-navigateur', isolation: 'worktree', schema: RELECTURE })
  commit = corrige.commit
  if (!verifie) { log(`${A.nom} : la vérification du tour ${tours} a échoué`); reste = null; break }
  reste = verifie
  log(`${A.nom} : après le tour ${tours} — ${verifie.bloquants.length} bloquant(s), ${verifie.aCorriger.length} à corriger`)
  aFaire = verifie
}

return {
  nom: A.nom, commit, branche: `lecon/${A.nom}`, tours,
  premiereRelecture: { bloquants: relu.bloquants.length, aCorriger: relu.aCorriger.length },
  reste: reste ? { bloquants: reste.bloquants, aCorriger: reste.aCorriger, aDiscuter: reste.aDiscuter || [], nonVerifie: reste.nonVerifie } : 'non vérifié',
  dossier: A.tmp,
}
