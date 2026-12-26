/**
 * reprise-lecon.ts — où l'élève en était, lu dans le journal de l'appareil (lib/journal). Fonctions pures :
 * l'accueil les affiche, `scripts/test-parcours-lecons.mjs` les vérifie.
 *
 * Aucune référence extérieure : l'accueil exécute aussi `repriseLecon` avant la première peinture, recopiée dans la page
 * (`accueil-avant-peinture.ts`).
 */

/** `autre` : une AUTRE leçon laissée en route, avec son étape ; l'accueil la rappelle sous l'action principale. */
export type RepriseLecon = { cle: string; phrase: string; href: string; action: string; autre?: { cle: string; index: number; total: number } };

/**
 * La dernière leçon (ou série d'exercices) ouverte, et ce qu'il y a à y faire maintenant.
 *
 * - Arriver au bilan ne suffit pas : si la leçon dit qu'il reste trop de questions manquées (`a_reprendre`, écrit par
 *   `noyau.js` à la dernière étape), la suite est de les reprendre, pas de passer aux exercices.
 * - Ouvrir les exercices n'efface pas une leçon commencée : on y revient d'abord.
 */
export function repriseLecon(journal: Record<string, unknown>[], existe: (cle: string) => boolean): RepriseLecon | null {
  // la dernière étape connue de chaque leçon ; `fin` : le bilan s'est affiché (`lecon_fin` n'est écrit qu'à « Recommencer »)
  const etapes: Record<string, { index: number; total: number; fin: boolean; aReprendre: number; rang: number }> = {};
  let derniere = "";
  let exercices = false;
  for (let i = 0; i < journal.length; i++) {
    const e = journal[i];
    const cle = e && typeof e.notion === "string" ? e.notion : "";
    if (!cle || typeof e.type !== "string" || !existe(cle)) continue;
    if (e.type.indexOf("exo_") === 0) {
      derniere = cle;
      exercices = true;
    } else if (e.type === "lecon_fin") {
      const avant = etapes[cle];
      etapes[cle] = { index: 1, total: 1, fin: true, aReprendre: avant ? avant.aReprendre : 0, rang: i };
      derniere = cle;
      exercices = false;
    } else if (e.type === "lecon_etape" && typeof e.index === "number" && typeof e.total === "number") {
      etapes[cle] = { index: e.index, total: e.total, fin: e.index >= e.total, aReprendre: typeof e.a_reprendre === "number" ? e.a_reprendre : 0, rang: i };
      derniere = cle;
      exercices = false;
    }
  }
  if (!derniere) return null;
  let autre: RepriseLecon["autre"];
  let rang = -1;
  for (const c in etapes) {
    const x = etapes[c];
    // deux étapes vues ne sont qu'un coup d'œil
    if (c !== derniere && !x.fin && x.index > 2 && x.rang > rang) {
      autre = { cle: c, index: x.index, total: x.total };
      rang = x.rang;
    }
  }
  const lecon = "/pilote/" + derniere;
  const ou = etapes[derniere];
  const dire = (phrase: string, href: string, action: string): RepriseLecon => (autre ? { cle: derniere, phrase, href, action, autre } : { cle: derniere, phrase, href, action });
  if (ou && ou.fin && ou.aReprendre > 0 && !exercices)
    return dire(ou.aReprendre > 1 ? "Leçon parcourue. " + ou.aReprendre + " questions sont à reprendre avant les exercices." : "Leçon parcourue. Une question est à reprendre avant les exercices.", lecon, "Reprendre mes erreurs");
  if (ou && !ou.fin && !(exercices && ou.index <= 2))
    return dire(exercices ? "La leçon t’attend à l’étape " + ou.index + " sur " + ou.total + ", puis ses exercices." : "Tu en étais à l’étape " + ou.index + " sur " + ou.total + ".", lecon, "Reprendre la leçon");
  if (exercices || !ou) return dire("Tu en étais aux exercices.", lecon + "/exercices", "Continuer les exercices");
  return dire("Leçon finie. La suite\u202f: ses exercices.", lecon + "/exercices", "Faire les exercices");
}
