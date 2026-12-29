/**
 * revision.ts — « À revoir aujourd'hui » : quelles questions reposer à l'élève, en fonction pure.
 *
 * Tout vient du journal de l'appareil et du modèle (`apprentissage.ts`), rien n'est inventé :
 *   1. les questions d'exercice restées fausses à leur dernier passage ;
 *   2. les capacités dont le modèle dit que le jour du retour est arrivé (`prochaineRevision`), y compris celles que
 *      l'élève n'a vues que dans une leçon.
 * Ce qui a été travaillé aujourd'hui attend demain. Trois questions par jour au plus : une révision se termine.
 * Le catalogue passé ici ne contient que les leçons ouvertes (`apprentissage-catalogue/chargeurs.ts`), sans le graphe :
 * les prérequis d'une autre leçon restent l'affaire de « Où j'en suis ».
 *
 * `scripts/test-revision.mjs` tient chaque règle.
 */
import { composerCatalogue, jourDe, lireJournal, PREFIXES_FILIERE, suivreCapacites, tentatives, type CatalogueLecon, type Tentative } from "./apprentissage";

export const MAX_DU_JOUR = 3;

export type QuestionARevoir = {
  lecon: string;
  gabarit: string;
  /** La question du gabarit à reposer (celle qui a été manquée, sinon la première). */
  question: number;
  /** `manquee` : la dernière réponse était fausse. `vue` : réussie ou aidée, le moment du retour est venu. */
  motif: "manquee" | "vue";
  /** Depuis combien de jours. Toujours au moins 1. */
  jours: number;
};

export type RevisionDuJour = {
  questions: QuestionARevoir[];
  /** Combien de questions de révision ont déjà été jouées aujourd'hui. */
  faites: number;
};

const ratee = (t: Pick<Tentative, "issue" | "essais">) => t.issue === "echec" || !t.essais.some((e) => e.juste);

export function revisionDuJour(journal: unknown, lecons: CatalogueLecon[], maintenant: Date, filiere?: string | null): RevisionDuJour {
  const cat = composerCatalogue(lecons, { conceptions: [], aretes: [], matieres: {} });
  const lecture = lireJournal(journal, maintenant);
  const ts = tentatives(lecture, cat);
  const auj = jourDe(maintenant.getTime());
  const fil = filiere ? filiere.toUpperCase() : undefined;
  const prefixes = fil ? PREFIXES_FILIERE[fil] : undefined;
  const auProgramme = (cs: string[]) => cs.length > 0 && (!prefixes || cs.some((c) => prefixes.some((p) => c.startsWith(`${p} `))));

  // ce que la révision a déjà posé aujourd'hui
  const posees = new Set<string>();
  if (Array.isArray(journal))
    for (const e of journal as Record<string, unknown>[])
      if (e?.type === "revision_reponse" && typeof e.t === "string" && jourDe(Date.parse(e.t)) === auj) posees.add(`${e.notion}|${e.gabarit}`);
  const faites = posees.size;
  const reste = MAX_DU_JOUR - faites;
  if (reste <= 0) return { questions: [], faites };

  const vuAujourdhui = new Set<string>();
  const dernierDuGabarit = new Map<string, number>();
  for (const t of ts) {
    if (jourDe(t.ms) >= auj) t.capacites.forEach((c) => vuAujourdhui.add(c));
    if (t.source === "exo") dernierDuGabarit.set(`${t.lecon}|${t.ref}`, t.ms);
  }

  const candidates: (QuestionARevoir & { ms: number; capacites: string[] })[] = [];
  // 1. les questions restées fausses à leur dernier passage, la plus ancienne d'abord
  const derniere = new Map<string, Tentative>();
  for (const t of ts) if (t.source === "exo") derniere.set(`${t.lecon}|${t.ref}|${t.question}`, t);
  for (const t of derniere.values()) {
    if (!ratee(t) || !cat.lecons[t.lecon]?.gabarits[t.ref] || !auProgramme(t.capacites)) continue;
    if (jourDe(dernierDuGabarit.get(`${t.lecon}|${t.ref}`)!) >= auj) continue;
    candidates.push({ lecon: t.lecon, gabarit: t.ref, question: t.question, motif: "manquee", jours: auj - jourDe(t.ms), ms: t.ms, capacites: t.capacites });
  }
  candidates.sort((a, b) => a.ms - b.ms);

  // 2. les capacités dont le retour est dû : ce qui a été manqué d'abord, puis la plus en retard
  const dues = suivreCapacites(ts, cat, { maintenant, filiere: fil })
    .filter((s) => s.preuves.length > 0 && s.prochaineRevision && jourDe(Date.parse(s.prochaineRevision)) <= auj)
    .map((s) => {
      const p = s.preuves[s.preuves.length - 1];
      return { s, p, ms: Date.parse(p.date), manquee: p.issue === "echec" || p.issue === "inachevee" };
    })
    .filter((x) => jourDe(x.ms) < auj)
    .sort((a, b) => Number(b.manquee) - Number(a.manquee) || Date.parse(a.s.prochaineRevision!) - Date.parse(b.s.prochaineRevision!) || a.ms - b.ms);
  for (const { s, p, ms, manquee } of dues) {
    const possibles = Object.values(cat.lecons)
      .flatMap((l) => Object.entries(l.gabarits).map(([id, g]) => ({ lecon: l.lecon, id, g })))
      .filter((x) => x.g.capacites.includes(s.capacite) && (dernierDuGabarit.get(`${x.lecon}|${x.id}`) === undefined || jourDe(dernierDuGabarit.get(`${x.lecon}|${x.id}`)!) < auj));
    // la leçon où l'élève a vu ce point, un exercice qui n'est pas de niveau bac, et le moins récent (jamais fait : d'abord)
    const rang = (x: (typeof possibles)[number]) => [x.lecon === p.lecon ? 0 : 1, x.g.niveau > 2 ? 1 : 0, dernierDuGabarit.get(`${x.lecon}|${x.id}`) ?? 0, x.g.niveau];
    possibles.sort((a, b) => {
      const [ra, rb] = [rang(a), rang(b)];
      for (let i = 0; i < ra.length; i++) if (ra[i] !== rb[i]) return ra[i] - rb[i];
      return 0;
    });
    const g = possibles[0];
    if (g) candidates.push({ lecon: g.lecon, gabarit: g.id, question: 0, motif: manquee ? "manquee" : "vue", jours: auj - jourDe(ms), ms, capacites: [s.capacite, ...g.g.capacites] });
  }

  // jamais deux fois le même exercice ni le même point ; une leçon différente à chaque question tant qu'on peut
  const prises: typeof candidates = [];
  const couvertes = new Set(vuAujourdhui);
  for (const memeLecon of [false, true])
    for (const c of candidates) {
      if (prises.length >= reste) break;
      if (prises.includes(c) || prises.some((x) => x.gabarit === c.gabarit && x.lecon === c.lecon) || posees.has(`${c.lecon}|${c.gabarit}`)) continue;
      if (!memeLecon && prises.some((x) => x.lecon === c.lecon)) continue;
      if (couvertes.has(c.capacites[0])) continue;
      prises.push(c);
      c.capacites.forEach((x) => couvertes.add(x));
    }
  return { questions: prises.map(({ lecon, gabarit, question, motif, jours }) => ({ lecon, gabarit, question, motif, jours })), faites };
}

/** Une question qui s'appuie sur la précédente ne se pose pas seule : on revient alors à la première. */
const RENVOI = /question|précédent|ci-dessus|dédui|ce résultat|trouvée?s?\b|obtenue?s?\b|\b[a-e]\)/i;
export function questionPosable(questions: { q: string }[], voulue: number): number {
  return voulue > 0 && voulue < questions.length && !RENVOI.test(questions[voulue].q.replace(/\$[^$]*\$/g, "")) ? voulue : 0;
}
