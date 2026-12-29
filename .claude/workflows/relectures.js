export const meta = {
  name: 'relectures',
  description: "Leçons en ligne : deux lecteurs à question unique (science ; exercices, captures au téléphone comprises), correction, vérification du diff par un lecteur neuf, reprise",
  whenToUse: "Pour une ou plusieurs leçons /pilote/<nom> déjà écrites (trois au plus par exécution) : args { base, tmp, captures, lecons: [{ nom, port }] }. base = commit de départ ; tmp = dossier de travail ; captures = dossier des captures d'exercices à 390 px (pilotes-exercices-captures). Rend, par leçon, les constats, la branche reprise/<nom> et son commit : il reste à relire le diff, regarder les écrans et fusionner. Une exécution coupée ne se reprend pas par resumeFromRunId.",
  phases: [
    { title: 'Relire', detail: 'science et calculs ; exercices (tirages par code et captures à 390 px)' },
    { title: 'Corriger', detail: 'constats vérifiés puis corrigés, commits au fil de l’eau' },
    { title: 'Vérifier', detail: 'un lecteur neuf sur le diff, puis reprise si besoin' },
  ],
}

const POINTS = { type: 'array', items: { type: 'object', properties: { cle: { type: 'string' }, defaut: { type: 'string' }, preuve: { type: 'string' }, correction: { type: 'string' } }, required: ['cle', 'defaut'] } }
const RELECTURE = { type: 'object', properties: { bloquants: POINTS, aCorriger: POINTS, aDiscuter: POINTS, nonVerifie: { type: 'string' } }, required: ['bloquants', 'aCorriger', 'nonVerifie'] }
const LIVRE = { type: 'object', properties: {
  commit: { type: 'string' }, branche: { type: 'string' }, resume: { type: 'string' },
  constats: { type: 'array', items: { type: 'object', properties: { cle: { type: 'string' }, statut: { type: 'string', enum: ['corrigé', 'constat faux', 'sans objet', 'non corrigé'] }, note: { type: 'string' } }, required: ['cle', 'statut'] } },
  controles: { type: 'string' }, nonVerifie: { type: 'string' } }, required: ['commit', 'nonVerifie'] }

const lien = `vérifie que web/node_modules existe, sinon \`ln -s /home/user/BAC/web/node_modules web/node_modules\` sans le commiter. Ne touche jamais à /home/user/BAC (ni fichiers, ni build, ni serveur), ne pousse jamais.`
const lecteur = (l) => `Tu es dans ta propre copie de travail. Avant tout : \`git checkout --detach ${args.base}\` ; ${lien} Tu ne modifies rien et tu ne commites rien. Ne construis pas le site, ne lance pas de serveur. Ne lis pas les rapports de docs/revue-externe/ : dis ce que TU trouves. Dans chaque constat, \`cle\` est la clé exacte de l'étape (ou « exercice <n> », gabarits numérotés à partir de 1 dans l'ordre du fichier, ou « bilan »), avec la preuve (calcul, tirage, ligne du fichier, nom de la capture) et la correction proposée. La leçon est en ligne depuis des semaines et a déjà été relue plusieurs fois dans le navigateur : ce qui reste est ce que ces relectures ne voient pas.`
const regles = `Règles : une citation d'un sujet du bac ne se reformule jamais ; aucun changement au lecteur commun (web/src/components/pilote/noyau.js), au composant commun des exercices (ExercicesPilote.tsx, exercices.css), ni à une autre leçon ; une étape fautive se réécrit en entier plutôt que de se rapiécer ; quand un leurre change, son retour, son indice, son étiquette d'erreur et sa conception dans la fiche du catalogue suivent (régénère la fiche) ; un nombre affiché vient des outils ; aucun plafond ne remonte ; aucun fait historique ou médical non sourcé n'est affiché ; le titre d'un exercice ne donne ni la méthode ni la réponse d'une de ses questions et ne contient pas de formule entre dollars (il n'est pas rendu) ; une tolérance se choisit pour que la méthode de la leçon, arrondie comme la leçon arrondit, soit acceptée, sans qu'aucun piège le soit.`

const resultats = await pipeline(
  args.lecons,
  async (l) => {
    const [science, exos] = await parallel([
      () => agent(`Relis la science et les calculs de la leçon /pilote/${l.nom}. ${lecteur(l)} Suis ta méthode. Termine par ce que tu n'as pas vérifié.`,
        { label: `science ${l.nom}`, phase: 'Relire', agentType: 'relecteur-science', isolation: 'worktree', schema: RELECTURE }),
      () => agent(`Relis les exercices de la leçon /pilote/${l.nom}. ${lecteur(l)} Suis ta méthode (tirages par code). En plus, et c'est nouveau : les captures de chaque exercice à 390 px de large, prises sur ce même commit, sont dans ${args.captures}/${l.nom} (\`exNN-t1-enonce.png\`, \`exNN-t1-correction.png\`, un second tirage en \`t2\`, et \`index.json\` avec trois mesures par tirage : plus petit texte de figure, débordements, texte non rendu). Regarde avec Read l'image de l'énoncé de CHAQUE exercice, et celle de la correction pour les exercices à figure ou à longues formules, avec quatre questions : (1) les étiquettes et les graduations de la figure se lisent-elles au téléphone (sous 9 px de haut, non) ? (2) la figure, affichée entre l'énoncé et la première question, concerne-t-elle tout l'exercice, ou l'énoncé l'annonce-t-il ? donne-t-elle la réponse d'une question ? (3) le titre, lu à côté des questions, donne-t-il une réponse ou une méthode ; contient-il une formule brute ? (4) une formule de la correction est-elle coupée à droite ? Un défaut vu sur une capture se rend comme les autres, avec le nom de l'image pour preuve. Termine par ce que tu n'as pas vérifié.`,
        { label: `exercices ${l.nom}`, phase: 'Relire', agentType: 'relecteur-exercices', isolation: 'worktree', schema: RELECTURE }),
    ])
    const lus = [science, exos].filter(Boolean)
    const relu = { bloquants: lus.flatMap((r) => r.bloquants || []), aCorriger: lus.flatMap((r) => r.aCorriger || []), aDiscuter: lus.flatMap((r) => r.aDiscuter || []), nonVerifie: lus.map((r) => r.nonVerifie || '').join(' — ') }
    log(`${l.nom} : lecteurs — ${relu.bloquants.length} bloquant(s), ${relu.aCorriger.length} à corriger (${2 - lus.length} lecteur(s) en échec)`)
    return { relu, echecs: 2 - lus.length }
  },
  async (prev, l) => {
    if (prev.relu.bloquants.length + prev.relu.aCorriger.length === 0) return { ...prev, corrige: null }
    const c = await agent(
      `Corrige la leçon en ligne /pilote/${l.nom} d'après les constats de deux lecteurs spécialisés (science et calculs ; exercices), ci-dessous. Dans ta copie de travail : \`git checkout -B lentilles/${l.nom} ${args.base}\` ; ${lien} Ton port : ${l.port}. **Commite après chaque constat ou groupe de constats traité** : un travail non commité se perd si tu es coupé.
**Vérifie chaque constat avant de corriger**, dans le code et par ton propre calcul : un lecteur peut se tromper. Constat faux ou sans objet : ne change rien, dis pourquoi. Deux lecteurs ont pu signaler le même défaut : traite-le une fois. Corrige tous les « bloquants » et « aCorriger » confirmés ; dans « aDiscuter », ne traite que ce qui rend une réponse lisible avant sa question ou enseigne une chose fausse. ${regles}
Pour chaque gabarit d'exercice touché : un comptage sur 1 000 tirages (réponse par la méthode de la leçon refusée : 0 ; piège accepté : 0 ; options égales : 0 ; texte brut ou undefined/NaN dans l'énoncé ou la correction : 0). Après ta dernière modification de code : tous les contrôles de ton skill, dont \`pilotes-exercices-ruses --porte\`, \`pilotes-mouvement --porte\` et \`pilotes-exercices-captures --porte\` à 390 px ; puis le paquet de captures des étapes changées, sur le build de ton dernier commit (\`node scripts/pilotes-captures.mjs --pilote ${l.nom} --etapes <clés> …\`, 1280x800 clair et 390x844 sombre, dans ${args.tmp}/${l.nom}) ; regarde la capture « avant » et « apres » de chaque étape changée, la bande de chaque animation changée, et l'image de chaque exercice touché. Arrête ton serveur par son numéro de processus quand tu as fini.
Rends : le hash du dernier commit et le nom de la branche ; pour chaque constat : « corrigé », « constat faux », « sans objet » ou « non corrigé », avec une phrase ; les comptes ; le résultat exact des contrôles ; ce que tu n'as pas vérifié.
CONSTATS : ${JSON.stringify({ bloquants: prev.relu.bloquants, aCorriger: prev.relu.aCorriger, aDiscuter: prev.relu.aDiscuter })}`,
      { label: `corriger ${l.nom}`, phase: 'Corriger', agentType: 'correcteur-lecon', isolation: 'worktree', schema: LIVRE })
    return { ...prev, corrige: c }
  },
  async (prev, l) => {
    if (!prev.corrige) return { nom: l.nom, commit: null, relu: prev.relu, corrige: null, verif: null, reprise: null }
    const apres = String(prev.corrige.commit).trim().split(/\s+/)[0]
    const v = await agent(
      `Vérifie des corrections faites sur la leçon /pilote/${l.nom} avant leur fusion. Avant : commit ${args.base}. Après : commit ${apres}. Dans ta copie de travail : \`git checkout --detach ${apres}\` ; ${lien} Tu ne modifies rien, tu ne commites rien. Ne construis pas le site, ne lance pas de serveur.
Une réparation crée souvent un défaut à côté : c'est lui que tu cherches. Tu ne relis pas toute la leçon : seulement ce que montre \`git diff ${args.base} ${apres} -- web/src web/scripts/apprentissage-gen\`, et ce qui en dépend. Pour chaque changement : répond-il au défaut sans le contourner ? Est-il juste (recalcule toute valeur nouvelle ; exécute du code) ? Ce qui en dépend a-t-il suivi (retour, indice, étiquette, texte d'après, fiche du catalogue, autre étape qui cite la même valeur, titre de l'exercice, place de la figure par rapport à la question qui s'en sert) ? Pour chaque gabarit d'exercice touché : 1 000 tirages par code, et quatre comptes (réponse par la méthode de la leçon refusée ; leurre ou piège accepté ; options égales en valeur ; undefined, NaN, texte brut ou nombre absurde dans l'énoncé ou la correction). La forme des options désigne-t-elle maintenant la bonne ? Une figure d'exercice se lit-elle sans estimer (grille, graduations) et sans donner la réponse ? Une citation d'un sujet du bac a-t-elle été reformulée ? Un nombre est-il écrit à la main ?
Rends seulement les défauts RESTANTS ou NOUVEAUX : « bloquants » et « aCorriger », chacun avec sa clé exacte, sa preuve et la correction proposée ; puis ce que tu n'as pas vérifié.`,
      { label: `vérifier ${l.nom}`, phase: 'Vérifier', agentType: 'general-purpose', model: 'opus', isolation: 'worktree', schema: RELECTURE })
    if (v) log(`${l.nom} : vérification — ${v.bloquants.length} bloquant(s), ${v.aCorriger.length} à corriger`)
    if (!v || v.bloquants.length + v.aCorriger.length === 0) return { nom: l.nom, commit: apres, relu: prev.relu, corrige: prev.corrige, verif: v, reprise: null }
    const r = await agent(
      `Reprends les corrections de la leçon /pilote/${l.nom} d'après la vérification ci-dessous, faite par un lecteur neuf sur le commit ${apres}. Dans ta copie de travail : \`git checkout -B reprise/${l.nom} ${apres}\` ; ${lien} Ton port : ${l.port}. Commite après chaque constat traité. Vérifie chaque constat avant de corriger (constat faux : ne change rien, dis pourquoi). ${regles} Pour chaque gabarit d'exercice touché, refais le comptage sur 1 000 tirages et donne les comptes. Après ta dernière modification : tous les contrôles de ton skill (dont \`pilotes-exercices-captures --porte\`), puis les captures « avant » et « apres » des étapes changées à 1280 et à 390 px (dans ${args.tmp}/${l.nom}-2) et l'image de chaque exercice touché, que tu regardes. Arrête ton serveur par son numéro de processus quand tu as fini.
Rends le hash du dernier commit et le nom de la branche, ce qui est corrigé ou non et pourquoi, les comptes, le résultat des contrôles, ce que tu n'as pas vérifié.
VÉRIFICATION : ${JSON.stringify({ bloquants: v.bloquants, aCorriger: v.aCorriger })}`,
      { label: `reprendre ${l.nom}`, phase: 'Vérifier', agentType: 'correcteur-lecon', isolation: 'worktree', schema: LIVRE })
    return { nom: l.nom, commit: r ? String(r.commit).trim().split(/\s+/)[0] : apres, branche: r ? `reprise/${l.nom}` : `lentilles/${l.nom}`, relu: prev.relu, corrige: prev.corrige, verif: v, reprise: r }
  }
)
return { base: args.base, resultats: resultats.filter(Boolean) }