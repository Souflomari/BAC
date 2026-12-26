/**
 * bilan-epreuve.ts — ce que l'élève doit reprendre après une épreuve : les
 * questions qu'il a notées « Partiel » ou « Faux », rangées par chapitre, le
 * chapitre qui lui a coûté le plus de points en tête.
 *
 * Fonctions pures : l'écran les affiche, `scripts/test-bilan-epreuve.mjs` les
 * vérifie.
 */

export type VerdictCopie = "juste" | "partiel" | "faux";

/** Le rang du « Problème » qui ferme un sujet de maths : il n'a pas de numéro, et n'emprunte pas celui d'un exercice. */
export const NUMERO_PROBLEME = 99;

/** « 2-3 », « 1.2.1 », « 1-a » pour « 1) a) » : le numéro que le sujet imprime en tête de la question, s'il est transcrit. */
export function numeroImprime(stem: string): string | null {
  const trouves = [...stem.matchAll(/\*\*\s*(\d+(?:\s*[.\-)]\s*(?:\d+|[a-z](?![a-zà-ÿ])))*\s*[a-z]?)\s*[.\-)°]*\s*(?:\*\*|\()/g)];
  const dernier = trouves[trouves.length - 1];
  if (!dernier) return null;
  const n = dernier[1].replace(/\s+/g, "").replace(/\)/g, "-");
  // « **4)** On considère… **a)** (0,25 pt) » : la question est 4-a. Avec plusieurs lettres, elle reste « 4 ».
  const lettres = [...stem.slice(dernier.index).matchAll(/\*\*\s*([a-z])\s*[)\-.]\s*(?:\*\*|\()/g)];
  return lettres.length === 1 && !/[a-z]$/.test(n) ? `${n}-${lettres[0][1]}` : n;
}

/** « **Partie II** », « **B-** », « **II -** » : la partie que cet énoncé ouvre. Les numéros y repartent de 1. */
export function partieOuverte(stem: string): string | null {
  const m = stem.match(/\*\*\s*(?:Partie\s+([IVX]+|[A-E])\b|([A-E]|[IVX]+)\s*[-–]\s*\*\*)/);
  return m ? (m[1] ?? m[2]) : null;
}

/** Le texte du lien vers une question : son numéro imprimé (`numero` de la banque quand l'énoncé ne le porte pas), sinon son rang dans l'exercice. */
export function nomDeQuestion(stem: string, rang: number, id?: string, numero?: string): string {
  // Un identifiant qui n'est pas « q1 », « q2 »… EST le numéro imprimé (« 2-a », « III-4 » : les sujets de SVT).
  const n = numero ?? (id && !/^q/.test(id) ? id : numeroImprime(stem));
  return n ? `question ${n}` : rang === 0 ? "1re question" : `${rang + 1}e question`;
}

/** Où retravailler une question : un chapitre du site, ou une leçon qui n'a pas encore de chapitre (`notionSlug` nul). */
export interface RefChapitre {
  subject: string;
  notionSlug: string | null;
  notionTitle: string;
  lecons?: { cle: string; titre: string }[];
}

export interface MorceauEpreuve extends RefChapitre {
  /** 0 : la partie I d'un sujet de SVT (restitution des connaissances). */
  numero: number | null;
  /** `chapitre` : celui de la question, quand il n'est pas celui du morceau. */
  questions: { id: string; stem: string; numero?: string; chapitre?: RefChapitre }[];
}

/** Un même chapitre visé par ses leçons, ou par son seul cours écrit, donne deux entrées : les liens diffèrent. */
export const cleChapitre = (c: RefChapitre) =>
  c.notionSlug ? `${c.subject}/${c.notionSlug}${c.lecons?.length ? "" : "#cours"}` : `${c.subject}/${c.lecons?.[0]?.cle ?? c.notionTitle}`;

/** Les chapitres d'un morceau, chacun une fois, dans l'ordre de ses questions. */
export function chapitresDuMorceau(exo: MorceauEpreuve): RefChapitre[] {
  const vus = new Map<string, RefChapitre>();
  for (const q of exo.questions) {
    const c = q.chapitre ?? exo;
    if (!vus.has(cleChapitre(c))) vus.set(cleChapitre(c), c);
  }
  return [...vus.values()];
}

export interface QuestionAReprendre {
  cle: string;
  ancre: string;
  numero: number | null;
  nom: string;
  verdict: "partiel" | "faux";
}

export interface ChapitreAReprendre extends RefChapitre {
  perdus: number;
  questions: QuestionAReprendre[];
}

export const ancreQuestion = (exo: number, id: string) => `q-${exo + 1}-${id}`;

export function chapitresAReprendre(
  exercices: MorceauEpreuve[],
  verdicts: Record<string, VerdictCopie>,
  bareme: Map<string, number>,
  /** Les points gagnés quand l'élève a coché le corrigé ligne par ligne ; sinon « Partiel » vaut la moitié. */
  gagnes?: (cle: string) => number
): ChapitreAReprendre[] {
  const parChapitre = new Map<string, ChapitreAReprendre>();
  // Un exercice de la copie est souvent servi en morceaux : le rang d'une question court sur tout l'exercice.
  const vues = new Map<number, number>();
  exercices.forEach((exo, i) => {
    const avant = exo.numero == null ? 0 : (vues.get(exo.numero) ?? 0);
    if (exo.numero != null) vues.set(exo.numero, avant + exo.questions.length);
    let partie: string | null = null;
    exo.questions.forEach((q, k) => {
      partie = partieOuverte(q.stem) ?? partie;
      const rang = avant + k;
      const cle = `${i}:${q.id}`;
      const verdict = verdicts[cle];
      if (verdict !== "partiel" && verdict !== "faux") return;
      const { subject, notionSlug, notionTitle, lecons }: RefChapitre = q.chapitre ?? exo;
      const slug = cleChapitre(q.chapitre ?? exo);
      let c = parChapitre.get(slug);
      if (!c) {
        c = { subject, notionSlug, notionTitle, lecons, perdus: 0, questions: [] };
        parChapitre.set(slug, c);
      }
      const pts = bareme.get(cle) ?? 0;
      c.perdus += pts - (gagnes ? gagnes(cle) : verdict === "faux" ? 0 : pts / 2);
      c.questions.push({ cle, ancre: ancreQuestion(i, q.id), numero: exo.numero, nom: nomDeQuestion(q.stem, rang, q.id, q.numero) + (partie && !q.numero?.includes("(") && /^q/.test(q.id) ? ` (partie ${partie})` : ""), verdict });
    });
  });
  // À égalité de points, l'ordre du sujet (le tri est stable).
  return [...parChapitre.values()].sort((a, b) => b.perdus - a.perdus);
}
