import type { ExerciceDocument } from "../registre";
import { ExS1 } from "./ExS1";
import { ExS2 } from "./ExS2";

const cap = (...ids: string[]) => ids.flatMap((id) => [`maths-sexp ${id}`, `maths-sm ${id}`]);

/** Les exercices sur le document des suites (identifiants de capacités déjà utilisés par exercices/suites.js). */
export const EXERCICES_DOCUMENT: ExerciceDocument[] = [
  { id: "doc-construire", titre: "Construire les premiers termes", niveau: 2, capacites: cap("1.1.4"), composant: ExS1 },
  { id: "doc-type-bac", titre: "Exercice de type bac", niveau: 3, capacites: cap("1.1.4", "1.1.2"), composant: ExS2 },
];
