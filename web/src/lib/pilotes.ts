/**
 * Les leçons interactives (/pilote/<cle>) que le site propose, et le chapitre du programme où chacune se range.
 *
 * On n'y met une leçon que lorsqu'elle est finie au sens de l'ADR 0053 (contrôles verts, une relecture complète,
 * constats corrigés, corrections relues). Trois y sont depuis octobre, avant ce critère : logarithme, radioactivite et
 * expression-genetique. L'ordre de la liste est l'ordre d'étude à l'intérieur d'un chapitre.
 */

import type { SubjectId } from "@/lib/curriculum";

export interface LeconPilote {
  cle: string;
  matiere: SubjectId;
  /** Le chapitre du programme (`curriculum.ts`) ; absent quand le programme de l'application n'en a pas encore. */
  chapitre?: string;
  titre: string;
}

export const PILOTES_PROPOSES: LeconPilote[] = [
  { cle: "limites", matiere: "maths", chapitre: "limites-continuite", titre: "Les limites" },
  { cle: "tvi", matiere: "maths", chapitre: "limites-continuite", titre: "Le théorème des valeurs intermédiaires" },
  { cle: "derivation", matiere: "maths", chapitre: "derivabilite-etude-fonctions", titre: "Dérivation et étude de fonctions" },
  { cle: "reciproque", matiere: "maths", chapitre: "derivabilite-etude-fonctions", titre: "Fonction réciproque, Rolle et accroissements finis" },
  { cle: "logarithme", matiere: "maths", chapitre: "fonction-logarithme", titre: "Fonction logarithme népérien" },
  { cle: "equations-differentielles", matiere: "maths", chapitre: "equations-differentielles", titre: "Équations différentielles" },
  { cle: "complexes-2", matiere: "maths", chapitre: "nombres-complexes-2", titre: "Tourner et agrandir" },
  { cle: "complexes-3", matiere: "maths", chapitre: "nombres-complexes-2", titre: "Euler, linéarisation, ensembles de points" },
  { cle: "ondes-progressives", matiere: "pc", chapitre: "ondes-mecaniques-progressives", titre: "Les ondes mécaniques progressives" },
  { cle: "ondes-periodiques", matiere: "pc", chapitre: "ondes-mecaniques-periodiques", titre: "Les ondes progressives périodiques" },
  { cle: "radioactivite", matiere: "pc", chapitre: "decroissance-radioactive", titre: "Décroissance radioactive" },
  { cle: "lois-de-newton", matiere: "pc", chapitre: "lois-de-newton", titre: "Les lois de Newton" },
  { cle: "cinetique", matiere: "pc", chapitre: "suivi-temporel-vitesse", titre: "La cinétique chimique" },
  { cle: "evolution-spontanee", matiere: "pc", chapitre: "evolution-spontanee", titre: "Évolution spontanée d’un système chimique" },
  { cle: "expression-genetique", matiere: "svt", titre: "Du gène à la protéine" },
];

export function pilotesDuChapitre(matiere: SubjectId, chapitre: string): LeconPilote[] {
  return PILOTES_PROPOSES.filter((p) => p.matiere === matiere && p.chapitre === chapitre);
}
