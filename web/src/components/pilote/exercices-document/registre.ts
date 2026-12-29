/**
 * Le registre des exercices « sur le document » : nom de leçon → liste de {id, titre, niveau, capacites, composant}.
 *
 * Pour le serveur et les contrôles ; le navigateur passe par chargeurs.ts, qui ne charge qu'une leçon. Les
 * entrées de la leçon s'ajoutent à la suite des exercices générés, dans la même barre de navigation, sans
 * rien changer au composant. Déclarer une leçon : écrire sa liste (voir dipole-rc/index.ts) et ajouter UNE
 * ligne ci-dessous et une dans chargeurs.ts. La page serveur de la leçon prend ses libellés officiels avec `idsCapacites(nom)`.
 *
 * Rien n'est enregistré dans le journal d'apprentissage pour ces exercices : le catalogue de suivi
 * (lib/apprentissage-catalogue/) ne connaît que les gabarits générés.
 */
import type { ComponentType } from "react";
import { CATALOGUE } from "../exercices/catalogue";
import { EXERCICES_DOCUMENT as dipoleRc } from "./dipole-rc";
import { EXERCICES_DOCUMENT as suites } from "./suites";

export type ExerciceDocument = {
  /** unique dans la leçon */
  id: string;
  titre: string;
  /** 1 application · 2 entraînement · 3 niveau bac */
  niveau: 1 | 2 | 3;
  /** « pc-pc 1.3.1.13 » : la première est celle qu'affiche « Au programme » */
  capacites: string[];
  /** reçoit la graine du tirage ; se remonte (key) à chaque « Nouveaux nombres » */
  composant: ComponentType<{ graine: number }>;
};

export const REGISTRE_DOCUMENT: Record<string, ExerciceDocument[]> = {
  "dipole-rc": dipoleRc,
  suites,
};

/** Les identifiants de capacités d'une leçon : ses gabarits générés et ses exercices sur le document. */
export function idsCapacites(nom: string): Set<string> {
  const generes = ((CATALOGUE as Record<string, { capacites: string[] }[]>)[nom] ?? []).flatMap((e) => e.capacites);
  const documents = (REGISTRE_DOCUMENT[nom] ?? []).flatMap((e) => e.capacites);
  return new Set<string>([...generes, ...documents]);
}
