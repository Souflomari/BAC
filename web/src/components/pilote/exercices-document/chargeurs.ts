/**
 * Les exercices « sur le document » d'UNE leçon, chargés dans le navigateur quand sa page s'ouvre
 * (même raison que ../exercices/chargeurs.ts). Déclarer une leçon : une ligne ici et une dans registre.ts.
 */
import type { ExerciceDocument } from "./registre";

const CHARGEURS: Record<string, () => Promise<{ EXERCICES_DOCUMENT: ExerciceDocument[] }>> = {
  "dipole-rc": () => import("./dipole-rc"),
  suites: () => import("./suites"),
};

export async function chargerDocuments(nom: string): Promise<ExerciceDocument[]> {
  return CHARGEURS[nom] ? (await CHARGEURS[nom]()).EXERCICES_DOCUMENT : [];
}
