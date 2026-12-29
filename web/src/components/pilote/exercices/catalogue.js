// @ts-nocheck
/**
 * Les exercices de chaque leçon pilote, par nom de pilote : pour le serveur et
 * les contrôles seulement. Un composant du navigateur qui l'importerait ferait
 * télécharger à l'élève les exercices des 42 leçons (480 ko compressés) : il
 * passe par chargeurs.ts, qui n'en charge qu'une. Toute leçon ajoutée ici
 * s'ajoute là-bas (TypeScript le vérifie).
 */
import { EXERCICES as logarithme } from "./logarithme.js";
import { EXERCICES as radioactivite } from "./radioactivite.js";
import { EXERCICES as expressionGenetique } from "./expression-genetique.js";
import { EXERCICES as exponentielle } from "./exponentielle.js";
import { EXERCICES as meiose } from "./meiose.js";
import { EXERCICES as transmission } from "./transmission.js";
import { EXERCICES as herediteSexe } from "./heredite-sexe.js";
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
import { EXERCICES as structuresGroupes } from "./structures-groupes.js";
import { EXERCICES as structuresCorps } from "./structures-corps.js";
import { EXERCICES as conductivite } from "./conductivite.js";
import { EXERCICES as acidesBases } from "./acides-bases.js";
import { EXERCICES as dosage } from "./dosage.js";
import { EXERCICES as genetiqueHumaine } from "./genetique-humaine.js";
import { EXERCICES as muscle } from "./muscle.js";
import { EXERCICES as limites } from "./limites.js";
import { EXERCICES as evolutionSpontanee } from "./evolution-spontanee.js";
import { EXERCICES as cinetique } from "./cinetique.js";
import { EXERCICES as loisDeNewton } from "./lois-de-newton.js";
import { EXERCICES as chuteVerticale } from "./chute-verticale.js";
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
import { EXERCICES as cycles } from "./cycles.js";
import { EXERCICES as eaux } from "./eaux.js";
import { EXERCICES as plansSpheres } from "./plans-spheres.js";
import { EXERCICES as produitVectoriel } from "./produit-vectoriel.js";
import { EXERCICES as climat } from "./climat.js";
import { EXERCICES as geologieChaines } from "./geologie-chaines.js";
import { EXERCICES as geologieSubduction } from "./geologie-subduction.js";
import { EXERCICES as geologieGranites } from "./geologie-granites.js";
import { EXERCICES as mouvementPlan } from "./mouvement-plan.js";
import { EXERCICES as particuleChargee } from "./particule-chargee.js";
import { EXERCICES as oscillateurElastique } from "./oscillateur-elastique.js";
import { EXERCICES as energieRessort } from "./energie-ressort.js";
import { EXERCICES as ressortIncline } from "./ressort-incline.js";
import { EXERCICES as rotation } from "./rotation.js";
import { EXERCICES as esterification } from "./esterification.js";
import { EXERCICES as controleEvolution } from "./controle-evolution.js";
import { EXERCICES as satellites } from "./satellites.js";
import { EXERCICES as atome } from "./atome.js";
import { EXERCICES as immuniteSoi } from "./immunite-soi.js";
import { EXERCICES as immuniteReponse } from "./immunite-reponse.js";
import { EXERCICES as immuniteAides } from "./immunite-aides.js";
import { EXERCICES as pendules } from "./pendules.js";
import { EXERCICES as piles } from "./piles.js";
import { EXERCICES as electrolyse } from "./electrolyse.js";
import { EXERCICES as evolutionPopulations } from "./evolution-populations.js";
import { EXERCICES as integralesSm } from "./integrales-sm.js";
import { EXERCICES as energiePendules } from "./energie-pendules.js";
import { EXERCICES as integralesSm2 } from "./integrales-sm-2.js";
import { EXERCICES as dechets } from "./dechets.js";
import { EXERCICES as arithmetiqueBezout } from "./arithmetique-bezout.js";
import { EXERCICES as arithmetiqueFermat } from "./arithmetique-fermat.js";
import { EXERCICES as denombrement } from "./denombrement.js";
import { EXERCICES as conditionnelles } from "./conditionnelles.js";
import { EXERCICES as variableAleatoire } from "./variable-aleatoire.js";
import { EXERCICES as probabilitesSm } from "./probabilites-sm.js";

export const CATALOGUE = {
  logarithme,
  radioactivite,
  "expression-genetique": expressionGenetique,
  exponentielle,
  meiose,
  transmission,
  "heredite-sexe": herediteSexe,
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
  "structures-groupes": structuresGroupes,
  "structures-corps": structuresCorps,
  "acides-bases": acidesBases,
  conductivite,
  dosage,
  "genetique-humaine": genetiqueHumaine,
  limites,
  "evolution-spontanee": evolutionSpontanee,
  cinetique,
  "lois-de-newton": loisDeNewton,
  "chute-verticale": chuteVerticale,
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
  cycles,
  eaux,
  "plans-spheres": plansSpheres,
  "produit-vectoriel": produitVectoriel,
  climat,
  "geologie-chaines": geologieChaines,
  "geologie-subduction": geologieSubduction,
  "geologie-granites": geologieGranites,
  "mouvement-plan": mouvementPlan,
  "particule-chargee": particuleChargee,
  "oscillateur-elastique": oscillateurElastique,
  "energie-ressort": energieRessort,
  "ressort-incline": ressortIncline,
  rotation,
  esterification,
  "controle-evolution": controleEvolution,
  satellites,
  atome,
  "immunite-soi": immuniteSoi,
  "immunite-reponse": immuniteReponse,
  "immunite-aides": immuniteAides,
  pendules,
  piles,
  electrolyse,
  "evolution-populations": evolutionPopulations,
  "integrales-sm": integralesSm,
  "energie-pendules": energiePendules,
  "integrales-sm-2": integralesSm2,
  dechets,
  "arithmetique-bezout": arithmetiqueBezout,
  "arithmetique-fermat": arithmetiqueFermat,
  denombrement,
  conditionnelles,
  "variable-aleatoire": variableAleatoire,
  "probabilites-sm": probabilitesSm,
};

export { SEANCES } from "./seances.js";
