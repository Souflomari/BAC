/**
 * chapitres-cites.ts — les numéros de chapitre qu'un corrigé cite (« chapitre 10 », « chapitres 4 et 5 »).
 *
 * Le numéro est celui que la page du cours écrit affiche (`lib/chapters.ts`). Un renvoi qui nomme une AUTRE leçon
 * (« leçon « Systèmes oscillants », chapitre 5 ») est laissé de côté : le lien mènerait au mauvais cours. Une
 * étendue (« chapitres 2 à 6 ») aussi : elle dit ce que le cours couvre ou ne couvre pas, pas où regarder.
 * `scripts/test-examens.mjs` tient ces cas.
 */
const RENVOI = /chapitres?\s+(\d+)(?:\s+(à|et)\s+(\d+))?/g;
const AUTRE_LECON = /(?:leçons?|notions?)\s*(?:«|\*)/;

export function numerosDesChapitres(textes: string[]): number[] {
  const n = new Set<number>();
  for (const t of textes)
    for (const m of t.matchAll(RENVOI)) {
      const autour = t.slice(Math.max(0, m.index - 70), m.index) + t.slice(m.index + m[0].length, m.index + m[0].length + 50);
      if (m[2] === "à" || AUTRE_LECON.test(autour)) continue;
      n.add(Number(m[1]));
      if (m[2] === "et" && /^chapitres/.test(m[0])) n.add(Number(m[3]));
    }
  return [...n].sort((a, b) => a - b);
}
