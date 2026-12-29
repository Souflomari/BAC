/**
 * marques-corrige.ts — les points que le corrigé officiel pose ligne par ligne (« **(0,25 pt)** »), pour que
 * l'élève coche ce que sa copie contient au lieu de juger la question en bloc.
 *
 * On ne propose les cases que si la somme des marques fait exactement les points de la question : un corrigé
 * qui n'en marque qu'une partie, ou qui écrit « 4 x 0,25 pt », garde les trois boutons.
 *
 * Fonctions pures : l'écran les affiche, `scripts/test-marques-corrige.mjs` les vérifie.
 */
const NOMBRE = String.raw`\d+(?:[.,]\d+)?`;
/** Une marque : « (0,25 pt) », « 0.25pt », ou un nombre seul en gras (« 0,25 »). Pas « 4 x 0,25 pt ». */
const AVEC_PT = new RegExp(String.raw`\(?\s*(?:(\d+)\s*[x×]\s*)?(${NOMBRE})\s*pts?\b(?:\s*[x×]\s*(\d+))?\s*\)?`, "g");
const SEUL = new RegExp(String.raw`^\(?\s*(${NOMBRE})\s*\)?$`);

export const REPERE = /^([\s\S]*?)⟦(\d+)⟧([\s\S]*?)⟦\/⟧([\s\S]*)$/;

export interface CorrigeMarque {
  /** Le corrigé, chaque marque encadrée d'un repère « ⟦i⟧…⟦/⟧ » que `PointCochable` remplace par une case. */
  md: string;
  valeurs: number[];
}

export function marquesDuCorrige(md: string | undefined, points: number): CorrigeMarque | null {
  if (!md) return null;
  const valeurs: number[] = [];
  let facteur = false;
  const repere = (texte: string, v: string) => `⟦${valeurs.push(parseFloat(v.replace(",", "."))) - 1}⟧${texte.trim()}⟦/⟧`;
  const marque = md.replace(/\*\*([^*\n]+)\*\*/g, (tout, gras: string) => {
    const seul = gras.trim().match(SEUL);
    if (seul) return `**${repere(gras, seul[1])}**`;
    return `**${gras.replace(AVEC_PT, (m, avant: string | undefined, v: string, apres: string | undefined) => {
      if (avant || apres) facteur = true;
      const blanc = m.match(/^\s*/)![0];
      return blanc + repere(m, v);
    })}**`;
  });
  const somme = valeurs.reduce((s, v) => s + v, 0);
  return !facteur && valeurs.length > 1 && Math.abs(somme - points) < 1e-6 ? { md: marque, valeurs } : null;
}

/** Les points gagnés à une question : les lignes cochées quand il y en a, sinon le verdict donné en bloc. */
export function pointsGagnes(verdict: "juste" | "partiel" | "faux" | undefined, points: number, coches?: number[], valeurs?: number[]): number {
  if (verdict === "juste") return points;
  if (verdict !== "partiel") return 0;
  return coches && valeurs ? coches.reduce((s, i) => s + (valeurs[i] ?? 0), 0) : points / 2;
}

/** Cocher ou décocher la ligne `i` : le verdict suit (tout : juste, rien : faux, sinon partiel). */
export function basculer(verdict: "juste" | "partiel" | "faux" | undefined, coches: number[] | undefined, i: number, n: number) {
  const avant = verdict === "juste" ? Array.from({ length: n }, (_, k) => k) : verdict === "partiel" ? (coches ?? []) : [];
  const apres = avant.includes(i) ? avant.filter((k) => k !== i) : [...avant, i].sort((a, b) => a - b);
  return { verdict: apres.length === n ? ("juste" as const) : apres.length === 0 ? ("faux" as const) : ("partiel" as const), coches: apres };
}
