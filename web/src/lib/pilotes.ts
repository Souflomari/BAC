/**
 * Les leçons interactives (/pilote/<cle>) que le site propose, et le chapitre du programme où chacune se range.
 *
 * On n'y met une leçon que lorsqu'elle est finie au sens de l'ADR 0053 (contrôles verts, une relecture complète,
 * constats corrigés, corrections relues). Trois y sont depuis octobre, avant ce critère : logarithme, radioactivite et
 * expression-genetique. L'ordre de la liste est l'ordre d'étude à l'intérieur d'un chapitre.
 */

import { chapterInFiliere, DEFAULT_SUBJECT_ORDER, getFiliere, type FiliereId, type SubjectId } from "@/lib/curriculum";
import { notionHref } from "@/lib/subjects";

export interface LeconPilote {
  cle: string;
  matiere: SubjectId;
  /** Le chapitre du programme (`curriculum.ts`) ; absent quand le programme de l'application n'en a pas encore. */
  chapitre?: string;
  /** Sans chapitre : le titre de l’unité (`curriculum.ts`) en tête de laquelle la leçon se range. */
  unite?: string;
  /** Absent = commun à toutes les filières qui ont ce chapitre. */
  filieres?: FiliereId[];
  titre: string;
}

export const PILOTES_PROPOSES: LeconPilote[] = [
  // maths
  { cle: "limites", matiere: "maths", chapitre: "limites-continuite", titre: "Les limites" },
  { cle: "tvi", matiere: "maths", chapitre: "limites-continuite", titre: "Le théorème des valeurs intermédiaires" },
  { cle: "derivation", matiere: "maths", chapitre: "derivabilite-etude-fonctions", titre: "Dérivation et étude de fonctions" },
  { cle: "reciproque", matiere: "maths", chapitre: "derivabilite-etude-fonctions", titre: "Fonction réciproque, Rolle et accroissements finis" },
  { cle: "suites", matiere: "maths", chapitre: "suites-numeriques", titre: "Les suites numériques" },
  { cle: "logarithme", matiere: "maths", chapitre: "fonction-logarithme", titre: "Fonction logarithme népérien" },
  { cle: "ln-fonction", matiere: "maths", chapitre: "fonction-logarithme", titre: "Étude et limites de la fonction ln" },
  { cle: "exponentielle", matiere: "maths", chapitre: "fonction-exponentielle", titre: "Fonction exponentielle" },
  { cle: "primitives", matiere: "maths", chapitre: "calcul-integral", titre: "Primitives et calcul intégral" },
  { cle: "integration-parties", matiere: "maths", chapitre: "calcul-integral", titre: "Intégration par parties et applications" },
  { cle: "integrales-sm", matiere: "maths", chapitre: "calcul-integral", titre: "Fonctions définies par une intégrale", filieres: ["sm-a", "sm-b"] },
  { cle: "integrales-sm-2", matiere: "maths", chapitre: "calcul-integral", titre: "Sommes de Riemann et suites d’intégrales", filieres: ["sm-a", "sm-b"] },
  { cle: "equations-differentielles", matiere: "maths", chapitre: "equations-differentielles", titre: "Équations différentielles" },
  { cle: "complexes", matiere: "maths", chapitre: "nombres-complexes-1", titre: "Forme algébrique et équations" },
  { cle: "complexes-2", matiere: "maths", chapitre: "nombres-complexes-2", titre: "Tourner et agrandir" },
  { cle: "complexes-3", matiere: "maths", chapitre: "nombres-complexes-2", titre: "Euler, linéarisation, ensembles de points" },
  { cle: "complexes-4", matiere: "maths", chapitre: "nombres-complexes-2", titre: "Compléments pour les SM", filieres: ["sm-a", "sm-b"] },
  { cle: "arithmetique-bezout", matiere: "maths", chapitre: "arithmetique", titre: "Diviser, Bézout, Gauss", filieres: ["sm-a", "sm-b"] },
  { cle: "arithmetique-fermat", matiere: "maths", chapitre: "arithmetique", titre: "Nombres premiers et théorème de Fermat", filieres: ["sm-a", "sm-b"] },
  { cle: "structures-groupes", matiere: "maths", chapitre: "structures-algebriques", titre: "Lois et groupes", filieres: ["sm-a", "sm-b"] },
  { cle: "structures-corps", matiere: "maths", chapitre: "structures-algebriques", titre: "Anneaux, corps, espaces vectoriels", filieres: ["sm-a", "sm-b"] },
  { cle: "denombrement", matiere: "maths", chapitre: "denombrement", titre: "Compter un tirage" },
  { cle: "conditionnelles", matiere: "maths", chapitre: "probabilites-conditionnelles", titre: "Sachant que…" },
  { cle: "variable-aleatoire", matiere: "maths", chapitre: "probabilites-conditionnelles", titre: "Un nombre au hasard" },
  { cle: "probabilites-sm", matiere: "maths", chapitre: "probabilites-conditionnelles", titre: "Compléments pour les SM", filieres: ["sm-a", "sm-b"] },
  { cle: "plans-spheres", matiere: "maths", chapitre: "geometrie-espace", titre: "Plans et sphères", filieres: ["pc", "svt"] },
  { cle: "produit-vectoriel", matiere: "maths", chapitre: "geometrie-espace", titre: "Le produit vectoriel", filieres: ["pc", "svt"] },
  // physique-chimie
  { cle: "ondes-progressives", matiere: "pc", chapitre: "ondes-mecaniques-progressives", titre: "Les ondes mécaniques progressives" },
  { cle: "ondes-periodiques", matiere: "pc", chapitre: "ondes-mecaniques-periodiques", titre: "Les ondes progressives périodiques" },
  { cle: "lumiere", matiere: "pc", chapitre: "propagation-onde-lumineuse", titre: "Propagation d’une onde lumineuse" },
  { cle: "radioactivite", matiere: "pc", chapitre: "decroissance-radioactive", titre: "Décroissance radioactive" },
  { cle: "noyaux", matiere: "pc", chapitre: "noyaux-masse-energie", titre: "Noyaux, masse et énergie" },
  { cle: "dipole-rc", matiere: "pc", chapitre: "rc-charge", titre: "Le dipôle RC" },
  { cle: "dipole-rl", matiere: "pc", chapitre: "dipole-rl", titre: "Le dipôle RL" },
  { cle: "rlc-libre", matiere: "pc", chapitre: "rlc-serie", titre: "Les oscillations libres" },
  { cle: "rlc-force", matiere: "pc", chapitre: "rlc-serie", titre: "Le régime forcé (SM)", filieres: ["sm-a", "sm-b"] },
  { cle: "modulation", matiere: "pc", chapitre: "ondes-em-modulation", titre: "La modulation d’amplitude", filieres: ["sm-a", "sm-b", "pc"] },
  { cle: "lois-de-newton", matiere: "pc", chapitre: "lois-de-newton", titre: "Les lois de Newton" },
  { cle: "chute-verticale", matiere: "pc", chapitre: "chute-mouvements-plans", titre: "La chute verticale" },
  { cle: "mouvement-plan", matiere: "pc", chapitre: "chute-mouvements-plans", titre: "Mouvement plan : le projectile" },
  { cle: "particule-chargee", matiere: "pc", chapitre: "chute-mouvements-plans", titre: "La particule chargée dans un champ uniforme", filieres: ["sm-a", "sm-b", "pc"] },
  { cle: "satellites", matiere: "pc", chapitre: "chute-mouvements-plans", titre: "Satellites et planètes", filieres: ["sm-a", "sm-b", "pc"] },
  { cle: "rotation", matiere: "pc", chapitre: "rotation-axe-fixe", titre: "La rotation autour d’un axe fixe", filieres: ["sm-a", "sm-b", "pc"] },
  { cle: "oscillateur-elastique", matiere: "pc", chapitre: "systemes-oscillants", titre: "L’oscillateur élastique : solide et ressort" },
  { cle: "energie-ressort", matiere: "pc", chapitre: "aspects-energetiques", titre: "L’énergie de l’oscillateur solide-ressort" },
  { cle: "ressort-incline", matiere: "pc", chapitre: "aspects-energetiques", titre: "Le ressort vertical ou incliné", filieres: ["sm-a", "sm-b", "pc"] },
  { cle: "atome", matiere: "pc", chapitre: "atome-mecanique-newton", titre: "L’atome et la mécanique de Newton", filieres: ["sm-a", "sm-b", "pc"] },
  { cle: "pendules", matiere: "pc", chapitre: "systemes-oscillants", titre: "Les pendules : torsion, pesant et simple", filieres: ["sm-a", "sm-b", "pc"] },
  { cle: "energie-pendules", matiere: "pc", chapitre: "aspects-energetiques", titre: "L’énergie des pendules", filieres: ["sm-a", "sm-b", "pc"] },
  { cle: "cinetique", matiere: "pc", chapitre: "suivi-temporel-vitesse", titre: "La cinétique chimique" },
  { cle: "transformations-non-totales", matiere: "pc", chapitre: "transformations-deux-sens", titre: "Transformations non totales" },
  { cle: "acides-bases", matiere: "pc", chapitre: "reactions-acido-basiques", titre: "État d’équilibre, acides et bases" },
  { cle: "conductivite", matiere: "pc", chapitre: "etat-equilibre", titre: "La conductivité d’une solution" },
  { cle: "dosage", matiere: "pc", chapitre: "reactions-acido-basiques", titre: "Le dosage acido-basique" },
  { cle: "evolution-spontanee", matiere: "pc", chapitre: "evolution-spontanee", titre: "Évolution spontanée d’un système chimique" },
  { cle: "esterification", matiere: "pc", chapitre: "esterification-hydrolyse", titre: "Estérification et hydrolyse" },
  { cle: "controle-evolution", matiere: "pc", chapitre: "controle-catalyse", titre: "Contrôler l’évolution d’un système" },
  { cle: "piles", matiere: "pc", chapitre: "piles", titre: "Les piles" },
  // SVT
  { cle: "respiration-fermentation", matiere: "svt", chapitre: "liberation-energie-matiere-organique", titre: "Respiration cellulaire et fermentation", filieres: ["svt", "pc"] },
  { cle: "muscle", matiere: "svt", unite: "Consommation de la matière organique et flux d’énergie", titre: "Le muscle strié squelettique", filieres: ["svt", "pc"] },
  { cle: "mitose-adn", matiere: "svt", unite: "Génétique", titre: "L’information génétique : mitose, ADN, réplication", filieres: ["svt", "pc"] },
  { cle: "expression-genetique", matiere: "svt", unite: "Génétique", titre: "Du gène à la protéine", filieres: ["svt", "pc"] },
  { cle: "genie-genetique", matiere: "svt", unite: "Génétique", titre: "Le génie génétique", filieres: ["svt"] },
  { cle: "meiose", matiere: "svt", unite: "Génétique", titre: "La méiose, la fécondation et les brassages", filieres: ["svt", "pc", "sm-a"] },
  { cle: "cycles", matiere: "svt", unite: "Génétique", titre: "Cycles de développement et cycles chromosomiques (SM-A)", filieres: ["sm-a"] },
  { cle: "transmission", matiere: "svt", chapitre: "transmission-caracteres", titre: "Les lois de la transmission des caractères", filieres: ["svt", "pc", "sm-a"] },
  { cle: "heredite-sexe", matiere: "svt", chapitre: "transmission-caracteres", titre: "Hérédité liée au sexe et codominance", filieres: ["svt", "pc", "sm-a"] },
  { cle: "genetique-humaine", matiere: "svt", chapitre: "genetique-humaine", titre: "Arbres, hérédité liée au sexe, caryotypes", filieres: ["svt", "sm-a"] },
  { cle: "biometrie", matiere: "svt", chapitre: "genetique-populations", titre: "La biométrie (SM-A)", filieres: ["sm-a"] },
  { cle: "genetique-populations", matiere: "svt", chapitre: "genetique-populations", titre: "L’équilibre de Hardy-Weinberg", filieres: ["svt", "sm-a"] },
  { cle: "immunite-soi", matiere: "svt", chapitre: "soi-non-soi", titre: "Le soi, le non-soi et la première défense", filieres: ["svt"] },
  { cle: "evolution-populations", matiere: "svt", chapitre: "genetique-populations", titre: "Ce qui fait varier une population", filieres: ["svt", "sm-a"] },
  { cle: "immunite-reponse", matiere: "svt", chapitre: "moyens-de-defense", titre: "La réponse immunitaire spécifique", filieres: ["svt"] },
  { cle: "immunite-aides", matiere: "svt", chapitre: "dysfonctionnements-immunitaires", titre: "Allergie, SIDA, vaccins et sérums", filieres: ["svt"] },
  { cle: "dechets", matiere: "svt", unite: "Utilisation des matières organiques et inorganiques", titre: "Les ordures ménagères", filieres: ["pc"] },
  { cle: "eaux", matiere: "svt", unite: "Utilisation des matières organiques et inorganiques", titre: "Les eaux polluées et ce qui s’y accumule", filieres: ["pc"] },
  { cle: "climat", matiere: "svt", unite: "Utilisation des matières organiques et inorganiques", titre: "L’air, le climat et l’énergie nucléaire", filieres: ["pc"] },
  { cle: "geologie-chaines", matiere: "svt", chapitre: "chaines-de-montagnes", titre: "Chaînes de montagnes et déformations", filieres: ["svt", "pc"] },
  { cle: "geologie-subduction", matiere: "svt", chapitre: "chaines-de-montagnes", titre: "Subduction, métamorphisme et magma", filieres: ["svt", "pc"] },
  { cle: "geologie-granites", matiere: "svt", chapitre: "chaines-de-montagnes", titre: "Métamorphisme de collision et granites", filieres: ["svt", "pc"] },
];

export function pilotesDuChapitre(matiere: SubjectId, chapitre: string): LeconPilote[] {
  return PILOTES_PROPOSES.filter((p) => p.matiere === matiere && p.chapitre === chapitre);
}

export function pilotesDeLUnite(matiere: SubjectId, unite: string): LeconPilote[] {
  return PILOTES_PROPOSES.filter((p) => p.matiere === matiere && !p.chapitre && p.unite === unite);
}

/** Une leçon sans chapitre se range à sa place d'étude : en tête de l'unité, ou après ses chapitres (le muscle vient après la respiration). */
export function suitLesChapitres(p: LeconPilote, chapitres: string[]): boolean {
  const rangs = PILOTES_PROPOSES.flatMap((x, i) => (x.matiere === p.matiere && x.chapitre && chapitres.includes(x.chapitre) ? [i] : []));
  return rangs.length > 0 && PILOTES_PROPOSES.indexOf(p) > Math.max(...rangs);
}

/** Les leçons d'une filière dans l'ordre d'étude : ses matières dans son ordre, puis l'ordre de la liste. */
export function parcoursDesLecons(filiere: FiliereId | null): LeconPilote[] {
  const matieres = getFiliere(filiere)?.subjects.map((s) => s.id) ?? DEFAULT_SUBJECT_ORDER;
  return matieres.flatMap((m) => PILOTES_PROPOSES.filter((p) => p.matiere === m && chapterInFiliere(p, filiere)));
}

/** La leçon qui suit `cle` pour cette filière ; à la fin d'une matière, la première de la suivante. */
export function leconSuivante(cle: string, filiere: FiliereId | null): LeconPilote | null {
  const parcours = parcoursDesLecons(filiere);
  const i = parcours.findIndex((p) => p.cle === cle);
  return i >= 0 ? (parcours[i + 1] ?? null) : null;
}

/** Le cours écrit du chapitre où se range une leçon ; `test-accueil.mjs` vérifie qu'il existe toujours. */
export function coursDeLaLecon(cle: string): string | null {
  const l = PILOTES_PROPOSES.find((p) => p.cle === cle);
  return l?.chapitre ? notionHref(l.matiere, l.chapitre) : null;
}
