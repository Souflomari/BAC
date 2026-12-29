import type { ExerciceDocument } from "../registre";
import { Ex1 } from "./Ex1";
import { Ex2 } from "./Ex2";
import { Ex3 } from "./Ex3";

/** Les capacités dans les trois cadres : PC et SM ont les mêmes identifiants, SVT décale à partir du 15ᵉ tiret. */
const SVT: Record<string, string> = { "1.3.1.15": "1.3.1.16", "1.3.1.16": "1.3.1.17", "1.3.1.18": "1.3.1.18" };
const cap = (...ids: string[]) => ids.flatMap((id) => [`pc-pc ${id}`, `pc-sm ${id}`, `pc-svt ${SVT[id] ?? id}`]);

/** Les exercices sur le document du dipôle RC (identifiants de capacités déjà utilisés par exercices/dipole-rc.js). */
export const EXERCICES_DOCUMENT: ExerciceDocument[] = [
  { id: "doc-lire-tau", titre: "Lire τ sur la courbe", niveau: 2, capacites: cap("1.3.1.11", "1.3.1.13", "1.3.1.9"), composant: Ex1 },
  { id: "doc-oscilloscope", titre: "Brancher l’oscilloscope", niveau: 1, capacites: cap("1.3.1.15", "1.3.1.13"), composant: Ex2 },
  { id: "doc-type-bac", titre: "Exercice de type bac", niveau: 3, capacites: cap("1.3.1.7", "1.3.1.13", "1.3.1.11", "1.3.1.18"), composant: Ex3 },
];
