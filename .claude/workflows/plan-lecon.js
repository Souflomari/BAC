export const meta = {
  name: 'plan-lecon',
  description: "Critique croisée d'un plan de leçon (pédagogie, fidélité au bac), puis révision du plan",
  whenToUse: "Avant d'écrire une leçon : args { spec } = chemin d'un plan dans docs/refonte/specs/. Le plan est révisé en place, dans l'arbre principal ; il reste à le relire et à le commiter.",
  phases: [
    { title: 'Critiquer', detail: 'deux regards indépendants sur le plan' },
    { title: 'Réviser', detail: 'le plan est repris en place' },
  ],
}

const S = args.spec
const AVIS = { type: 'object', properties: { bloquants: { type: 'array', items: { type: 'string' } }, aCorriger: { type: 'array', items: { type: 'string' } }, aDiscuter: { type: 'array', items: { type: 'string' } } }, required: ['bloquants', 'aCorriger'] }
phase('Critiquer')
const [pedagogie, fidelite] = await parallel([
  () => agent(`Critique le PLAN de leçon ${S}, avant écriture. Pour chaque question prévue : ce que l'élève a sous les yeux à cet instant (le plan en donne le tableau « avant / après ») donne-t-il la réponse ? les trois options ont-elles la même forme ? chaque leurre porte-t-il une erreur réelle ? L'ordre construit-il chaque notion avant de l'utiliser ? Les trois étapes rédigées en exemple sont-elles irréprochables (ce sont elles que l'auteur imitera) ? Chaque point : l'étape du plan et la correction en une phrase.`,
    { label: 'pédagogie', phase: 'Critiquer', agentType: 'pedagogy-critic', schema: AVIS }),
  () => agent(`Vérifie le PLAN de leçon ${S} contre ce que le bac marocain demande : chaque capacité citée existe-t-elle dans docs/referentiel/ avec cet identifiant ? le plan sort-il du cadre, ou oublie-t-il une capacité du sous-domaine ? les écarts entre filières sont-ils justes ? les notations et les formulations sont-elles celles des sujets et des corrigés (docs/sujets/) ? Chaque point : l'étape du plan, la source, la correction en une phrase.`,
    { label: 'fidélité au bac', phase: 'Critiquer', agentType: 'bac-fidelity-critic', schema: AVIS }),
])
phase('Réviser')
const avis = { pedagogie, fidelite }
const revise = await agent(
  `Révise en place le plan ${S} d'après deux critiques indépendantes (ci-dessous). Traite tous les points « bloquants » et « aCorriger » ; quand deux critiques se contredisent, le cadre officiel (docs/referentiel/) tranche, puis la règle « rien à l'écran ne donne la réponse avant la question ». Garde la forme du plan, ses tableaux « avant / après » et ses trois étapes rédigées, que tu corriges aussi. Ajoute en fin de plan une courte section « Critiques traitées » : ce qui a changé, et ce que tu n'as pas suivi avec la raison. Ne modifie aucun autre fichier.
CRITIQUES : ${JSON.stringify(avis)}`,
  { label: 'réviser le plan', phase: 'Réviser', agentType: 'notion-designer',
    schema: { type: 'object', properties: { change: { type: 'array', items: { type: 'string' } }, nonSuivi: { type: 'array', items: { type: 'string' } } }, required: ['change'] } })
return { spec: S, bloquants: [pedagogie, fidelite].filter(Boolean).reduce((n, a) => n + a.bloquants.length, 0), revision: revise }
