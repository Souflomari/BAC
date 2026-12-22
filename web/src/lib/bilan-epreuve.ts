/**
 * bilan-epreuve.ts — ce que l'élève doit reprendre après une épreuve : les
 * questions qu'il a notées « Partiel » ou « Faux », rangées par chapitre, le
 * chapitre qui lui a coûté le plus de points en tête.
 *
 * Fonctions pures : l'écran les affiche, `scripts/test-bilan-epreuve.mjs` les
 * vérifie.
 */

export type VerdictCopie = "juste" | "partiel" | "faux";

/** « 2-3 », « 1.2.1 » : le numéro que le sujet imprime en tête de la question, s'il est transcrit. */
export function numeroImprime(stem: string): string | null {
  const trouves = [...stem.matchAll(/\*\*\s*(\d+(?:\s*[.\-]\s*(?:\d+|[a-z](?![a-zà-ÿ])))*\s*[a-z]?)\s*[.\-)°]*\s*(?:\*\*|\()/g)];
  const dernier = trouves[trouves.length - 1];
  return dernier ? dernier[1].replace(/\s+/g, "") : null;
}

/** Le texte du lien vers une question : son numéro imprimé, sinon son rang dans l'exercice. */
export function nomDeQuestion(stem: string, rang: number): string {
  const n = numeroImprime(stem);
  return n ? `question ${n}` : rang === 0 ? "1re question" : `${rang + 1}e question`;
}

export interface MorceauEpreuve {
  numero: number | null;
  subject: string;
  notionSlug: string;
  notionTitle: string;
  questions: { id: string; stem: string }[];
}

export interface QuestionAReprendre {
  cle: string;
  ancre: string;
  numero: number | null;
  nom: string;
  verdict: "partiel" | "faux";
}

export interface ChapitreAReprendre {
  subject: string;
  notionSlug: string;
  notionTitle: string;
  perdus: number;
  questions: QuestionAReprendre[];
}

export const ancreQuestion = (exo: number, id: string) => `q-${exo + 1}-${id}`;

export function chapitresAReprendre(
  exercices: MorceauEpreuve[],
  verdicts: Record<string, VerdictCopie>,
  bareme: Map<string, number>
): ChapitreAReprendre[] {
  const parChapitre = new Map<string, ChapitreAReprendre>();
  // Un exercice de la copie est souvent servi en morceaux : le rang d'une question court sur tout l'exercice.
  const vues = new Map<number, number>();
  exercices.forEach((exo, i) => {
    const avant = exo.numero == null ? 0 : (vues.get(exo.numero) ?? 0);
    if (exo.numero != null) vues.set(exo.numero, avant + exo.questions.length);
    exo.questions.forEach((q, k) => {
      const rang = avant + k;
      const cle = `${i}:${q.id}`;
      const verdict = verdicts[cle];
      if (verdict !== "partiel" && verdict !== "faux") return;
      const slug = `${exo.subject}/${exo.notionSlug}`;
      let c = parChapitre.get(slug);
      if (!c) {
        c = { subject: exo.subject, notionSlug: exo.notionSlug, notionTitle: exo.notionTitle, perdus: 0, questions: [] };
        parChapitre.set(slug, c);
      }
      const pts = bareme.get(cle) ?? 0;
      c.perdus += verdict === "faux" ? pts : pts / 2;
      c.questions.push({ cle, ancre: ancreQuestion(i, q.id), numero: exo.numero, nom: nomDeQuestion(q.stem, rang), verdict });
    });
  });
  // À égalité de points, l'ordre du sujet (le tri est stable).
  return [...parChapitre.values()].sort((a, b) => b.perdus - a.perdus);
}
