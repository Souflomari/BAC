// @ts-nocheck
/**
 * Les exercices de chaque leçon pilote, par nom de pilote. Le composant
 * ExercicesPilote les lit ici (les fonctions des gabarits ne peuvent pas
 * passer du serveur au navigateur) ; la page serveur n'y lit que les
 * identifiants de capacités, pour afficher leur libellé officiel.
 */
import { EXERCICES as logarithme } from "./logarithme.js";
import { EXERCICES as radioactivite } from "./radioactivite.js";
import { EXERCICES as expressionGenetique } from "./expression-genetique.js";
import { EXERCICES as exponentielle } from "./exponentielle.js";
import { EXERCICES as meiose } from "./meiose.js";
import { EXERCICES as transmission } from "./transmission.js";
import { EXERCICES as noyaux } from "./noyaux.js";
import { EXERCICES as suites } from "./suites.js";
import { EXERCICES as dipoleRc } from "./dipole-rc.js";
import { EXERCICES as dipoleRl } from "./dipole-rl.js";
import { EXERCICES as rlcLibre } from "./rlc-libre.js";
import { EXERCICES as transformationsNonTotales } from "./transformations-non-totales.js";
import { EXERCICES as complexes } from "./complexes.js";
import { EXERCICES as complexes2 } from "./complexes-2.js";
import { EXERCICES as complexes3 } from "./complexes-3.js";
import { EXERCICES as complexes4 } from "./complexes-4.js";
import { EXERCICES as acidesBases } from "./acides-bases.js";
import { EXERCICES as dosage } from "./dosage.js";
import { EXERCICES as genetiqueHumaine } from "./genetique-humaine.js";
import { EXERCICES as muscle } from "./muscle.js";
import { EXERCICES as limites } from "./limites.js";
import { EXERCICES as evolutionSpontanee } from "./evolution-spontanee.js";
import { EXERCICES as cinetique } from "./cinetique.js";
import { EXERCICES as loisDeNewton } from "./lois-de-newton.js";
import { EXERCICES as derivation } from "./derivation.js";
import { EXERCICES as tvi } from "./tvi.js";
import { EXERCICES as equationsDifferentielles } from "./equations-differentielles.js";
import { EXERCICES as ondesProgressives } from "./ondes-progressives.js";
import { EXERCICES as ondesPeriodiques } from "./ondes-periodiques.js";
import { EXERCICES as modulation } from "./modulation.js";
import { EXERCICES as rlcForce } from "./rlc-force.js";
import { EXERCICES as reciproque } from "./reciproque.js";
import { EXERCICES as genetiquePopulations } from "./genetique-populations.js";
import { EXERCICES as lnFonction } from "./ln-fonction.js";
import { EXERCICES as lumiere } from "./lumiere.js";
import { EXERCICES as mitoseAdn } from "./mitose-adn.js";
import { EXERCICES as genieGenetique } from "./genie-genetique.js";
import { EXERCICES as primitives } from "./primitives.js";
import { EXERCICES as respirationFermentation } from "./respiration-fermentation.js";
import { EXERCICES as integrationParties } from "./integration-parties.js";
import { EXERCICES as biometrie } from "./biometrie.js";
import { EXERCICES as mouvementPlan } from "./mouvement-plan.js";

export const CATALOGUE = {
  logarithme,
  radioactivite,
  "expression-genetique": expressionGenetique,
  exponentielle,
  meiose,
  transmission,
  noyaux,
  suites,
  "dipole-rc": dipoleRc,
  "dipole-rl": dipoleRl,
  "rlc-libre": rlcLibre,
  "transformations-non-totales": transformationsNonTotales,
  complexes,
  "complexes-2": complexes2,
  "complexes-3": complexes3,
  "complexes-4": complexes4,
  "acides-bases": acidesBases,
  dosage,
  "genetique-humaine": genetiqueHumaine,
  limites,
  "evolution-spontanee": evolutionSpontanee,
  cinetique,
  "lois-de-newton": loisDeNewton,
  derivation,
  tvi,
  "equations-differentielles": equationsDifferentielles,
  "ondes-progressives": ondesProgressives,
  "ondes-periodiques": ondesPeriodiques,
  modulation,
  "rlc-force": rlcForce,
  reciproque,
  "genetique-populations": genetiquePopulations,
  "ln-fonction": lnFonction,
  lumiere,
  "mitose-adn": mitoseAdn,
  muscle,
  "genie-genetique": genieGenetique,
  primitives,
  "respiration-fermentation": respirationFermentation,
  "integration-parties": integrationParties,
  biometrie,
  "mouvement-plan": mouvementPlan,
};

/** Les séances au-delà de la première, quand une notion en a plusieurs : leur titre. */
export const SEANCES = {
  logarithme: { 2: "ln comme fonction" },
  exponentielle: { 2: "exp comme fonction" },
  suites: { 2: "Encadrer, comparer" },
};
