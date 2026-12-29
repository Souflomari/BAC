/**
 * revision-legere.ts — ce que l'accueil et /revision font avant (et pour) charger le modèle. Aucune dépendance lourde ici :
 * ce fichier est dans le premier JavaScript de l'accueil ; le modèle et les catalogues n'arrivent que s'il y a de quoi revoir.
 */
import type { RevisionDuJour } from "./revision";

const REPONSES = new Set(["lecon_reponse", "exo_reponse", "revision_reponse"]);
/** Le jour de l'élève, comme `jourDe` du modèle (Maroc, UTC+1) ; `test-revision.mjs` compare les deux. */
export const jourMaroc = (ms: number) => Math.floor((ms + 3_600_000) / 86_400_000);

type Brut = Record<string, unknown>;

/** Y a-t-il au moins une réponse donnée avant aujourd'hui ? Sinon il n'y a rien à revoir, et rien à charger.
 *  Écrite sans aucune référence extérieure : l'accueil l'exécute aussi avant la première peinture (`accueil-avant-peinture.ts`). */
export function aDejaRepondu(journal: Brut[], maintenant: number): boolean {
  const jour = (ms: number) => Math.floor((ms + 3600000) / 86400000);
  return journal.some((e) => /^(lecon|exo|revision)_reponse$/.test(String(e && e.type)) && jour(Date.parse(String(e.t))) < jour(maintenant));
}

/** Une question manquée aujourd'hui revient demain (`revision.ts`) : « rien à revoir » serait faux pour qui vient d'en manquer. */
export function manqueAujourdhui(journal: Brut[], maintenant: number): boolean {
  return journal.some((e) => REPONSES.has(String(e?.type)) && e.juste === false && jourMaroc(Date.parse(String(e.t))) === jourMaroc(maintenant));
}

/** La révision du jour, avec les catalogues des seules leçons où l'élève a répondu. */
export async function chargerRevision(journal: Brut[], maintenant: Date, filiere: string | null): Promise<RevisionDuJour> {
  const [{ revisionDuJour }, { CHARGEURS_CATALOGUE }] = await Promise.all([import("./revision"), import("./apprentissage-catalogue/chargeurs")]);
  const lecons = [...new Set(journal.filter((e) => REPONSES.has(String(e?.type))).map((e) => String(e.notion)))].filter((l) =>
    Object.prototype.hasOwnProperty.call(CHARGEURS_CATALOGUE, l),
  );
  return revisionDuJour(journal, await Promise.all(lecons.map((l) => CHARGEURS_CATALOGUE[l]())), maintenant, filiere);
}

/** « manquée hier », « vue il y a 4 jours ». */
export function quand(motif: "manquee" | "vue", jours: number): string {
  return `${motif === "manquee" ? "manquée" : "vue"} ${jours <= 1 ? "hier" : `il y a ${jours} jours`}`;
}
