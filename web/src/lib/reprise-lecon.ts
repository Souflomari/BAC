/**
 * reprise-lecon.ts — où l'élève en était, lu dans le journal de l'appareil (lib/journal). Fonctions pures :
 * l'accueil les affiche, `scripts/test-parcours-lecons.mjs` les vérifie.
 */

export type RepriseLecon = { cle: string; phrase: string; href: string; action: string };

/** La dernière leçon (ou série d'exercices) ouverte, et ce qu'il y a à y faire maintenant. */
export function repriseLecon(journal: Record<string, unknown>[], existe: (cle: string) => boolean): RepriseLecon | null {
  for (let i = journal.length - 1; i >= 0; i--) {
    const e = journal[i];
    const cle = typeof e.notion === "string" ? e.notion : "";
    if (!cle || !existe(cle) || typeof e.type !== "string") continue;
    const lecon = `/pilote/${cle}`;
    if (e.type.startsWith("exo_")) return { cle, phrase: "Tu en étais aux exercices.", href: `${lecon}/exercices`, action: "Continuer les exercices" };
    const etape = e.type === "lecon_etape" && typeof e.index === "number" && typeof e.total === "number" ? { index: e.index, total: e.total } : null;
    // La dernière étape est le bilan : la leçon est finie dès qu'il s'affiche (`lecon_fin` n'est écrit qu'à « Recommencer »).
    if (e.type === "lecon_fin" || (etape && etape.index >= etape.total))
      return { cle, phrase: "Leçon finie. La suite\u202f: ses exercices.", href: `${lecon}/exercices`, action: "Faire les exercices" };
    if (etape) return { cle, phrase: `Tu en étais à l’étape ${etape.index} sur ${etape.total}.`, href: lecon, action: "Reprendre la leçon" };
  }
  return null;
}
