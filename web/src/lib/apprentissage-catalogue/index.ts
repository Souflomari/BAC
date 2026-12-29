/**
 * Le catalogue complet : toutes les leçons étiquetées et le graphe transversal, assemblés.
 * C'est le seul point d'entrée de l'interface (la page « où j'en suis ») ; une leçon nouvellement
 * étiquetée s'ajoute à la liste `LECONS`, rien d'autre ne change. Le contrôle
 * `web/scripts/apprentissage-catalogue.mjs` lit cette même liste (et signale une leçon du graphe
 * qui n'y serait pas).
 */
import { composerCatalogue, type CatalogueLecon } from "../apprentissage";
import { GRAPHE } from "./graphe-transversal";
import { LOGARITHME } from "./logarithme";
import { EXPONENTIELLE } from "./exponentielle";
import { SUITES } from "./suites";
import { RADIOACTIVITE } from "./radioactivite";
import { NOYAUX } from "./noyaux";
import { DIPOLE_RC } from "./dipole-rc";
import { DIPOLE_RL } from "./dipole-rl";
import { RLC_LIBRE } from "./rlc-libre";
import { TRANSFORMATIONS_NON_TOTALES } from "./transformations-non-totales";
import { ACIDES_BASES } from "./acides-bases";
import { CONDUCTIVITE } from "./conductivite";
import { DOSAGE } from "./dosage";
import { GENETIQUE_HUMAINE } from "./genetique-humaine";
import { COMPLEXES } from "./complexes";
import { COMPLEXES_2 } from "./complexes-2";
import { COMPLEXES_3 } from "./complexes-3";
import { COMPLEXES_4 } from "./complexes-4";
import { STRUCTURES_GROUPES } from "./structures-groupes";
import { STRUCTURES_CORPS } from "./structures-corps";
import { EXPRESSION_GENETIQUE } from "./expression-genetique";
import { MEIOSE } from "./meiose";
import { TRANSMISSION } from "./transmission";
import { HEREDITE_SEXE } from "./heredite-sexe";
import { LIMITES } from "./limites";
import { EVOLUTION_SPONTANEE } from "./evolution-spontanee";
import { CINETIQUE } from "./cinetique";
import { LOIS_DE_NEWTON } from "./lois-de-newton";
import { CHUTE_VERTICALE } from "./chute-verticale";
import { DERIVATION } from "./derivation";
import { TVI } from "./tvi";
import { EQUATIONS_DIFFERENTIELLES } from "./equations-differentielles";
import { ONDES_PROGRESSIVES } from "./ondes-progressives";
import { ONDES_PERIODIQUES } from "./ondes-periodiques";
import { MODULATION } from "./modulation";
import { RLC_FORCE } from "./rlc-force";
import { RECIPROQUE } from "./reciproque";
import { GENETIQUE_POPULATIONS } from "./genetique-populations";
import { LN_FONCTION } from "./ln-fonction";
import { LUMIERE } from "./lumiere";
import { MITOSE_ADN } from "./mitose-adn";
import { MUSCLE } from "./muscle";
import { GENIE_GENETIQUE } from "./genie-genetique";
import { PRIMITIVES } from "./primitives";
import { RESPIRATION_FERMENTATION } from "./respiration-fermentation";
import { INTEGRATION_PARTIES } from "./integration-parties";
import { BIOMETRIE } from "./biometrie";
import { CYCLES } from "./cycles";
import { EAUX } from "./eaux";
import { PLANS_SPHERES } from "./plans-spheres";
import { PRODUIT_VECTORIEL } from "./produit-vectoriel";
import { CLIMAT } from "./climat";
import { GEOLOGIE_CHAINES } from "./geologie-chaines";
import { GEOLOGIE_SUBDUCTION } from "./geologie-subduction";
import { GEOLOGIE_GRANITES } from "./geologie-granites";
import { MOUVEMENT_PLAN } from "./mouvement-plan";
import { PARTICULE_CHARGEE } from "./particule-chargee";
import { OSCILLATEUR_ELASTIQUE } from "./oscillateur-elastique";
import { ENERGIE_RESSORT } from "./energie-ressort";
import { RESSORT_INCLINE } from "./ressort-incline";
import { ROTATION } from "./rotation";
import { ESTERIFICATION } from "./esterification";
import { CONTROLE_EVOLUTION } from "./controle-evolution";
import { SATELLITES } from "./satellites";
import { ATOME } from "./atome";
import { IMMUNITE_SOI } from "./immunite-soi";
import { IMMUNITE_REPONSE } from "./immunite-reponse";
import { IMMUNITE_AIDES } from "./immunite-aides";
import { PENDULES } from "./pendules";
import { PILES } from "./piles";
import { ELECTROLYSE } from "./electrolyse";
import { EVOLUTION_POPULATIONS } from "./evolution-populations";
import { INTEGRALES_SM } from "./integrales-sm";
import { ENERGIE_PENDULES } from "./energie-pendules";
import { INTEGRALES_SM_2 } from "./integrales-sm-2";
import { DECHETS } from "./dechets";
import { ARITHMETIQUE_BEZOUT } from "./arithmetique-bezout";
import { ARITHMETIQUE_FERMAT } from "./arithmetique-fermat";
import { DENOMBREMENT } from "./denombrement";
import { CONDITIONNELLES } from "./conditionnelles";
import { VARIABLE_ALEATOIRE } from "./variable-aleatoire";
import { PROBABILITES_SM } from "./probabilites-sm";

export const LECONS: CatalogueLecon[] = [
  LOGARITHME,
  EXPONENTIELLE,
  SUITES,
  RADIOACTIVITE,
  NOYAUX,
  DIPOLE_RC,
  DIPOLE_RL,
  RLC_LIBRE,
  TRANSFORMATIONS_NON_TOTALES,
  ACIDES_BASES,
  DOSAGE,
  GENETIQUE_HUMAINE,
  COMPLEXES,
  COMPLEXES_2,
  COMPLEXES_3,
  COMPLEXES_4,
  STRUCTURES_GROUPES,
  STRUCTURES_CORPS,
  EXPRESSION_GENETIQUE,
  MEIOSE,
  TRANSMISSION,
  HEREDITE_SEXE,
  LIMITES,
  EVOLUTION_SPONTANEE,
  CINETIQUE,
  LOIS_DE_NEWTON,
  CHUTE_VERTICALE,
  DERIVATION,
  TVI,
  EQUATIONS_DIFFERENTIELLES,
  ONDES_PROGRESSIVES,
  ONDES_PERIODIQUES,
  MODULATION,
  RLC_FORCE,
  RECIPROQUE,
  GENETIQUE_POPULATIONS,
  LN_FONCTION,
  LUMIERE,
  MITOSE_ADN,
  MUSCLE,
  GENIE_GENETIQUE,
  PRIMITIVES,
  RESPIRATION_FERMENTATION,
  INTEGRATION_PARTIES,
  BIOMETRIE,
  CYCLES,
  EAUX,
  PLANS_SPHERES,
  PRODUIT_VECTORIEL,
  CLIMAT,
  GEOLOGIE_CHAINES,
  GEOLOGIE_SUBDUCTION,
  GEOLOGIE_GRANITES,
  MOUVEMENT_PLAN,
  PARTICULE_CHARGEE,
  DECHETS,
  OSCILLATEUR_ELASTIQUE,
  ENERGIE_RESSORT,
  RESSORT_INCLINE,
  ROTATION,
  ESTERIFICATION,
  CONTROLE_EVOLUTION,
  SATELLITES,
  ATOME,
  IMMUNITE_SOI,
  IMMUNITE_REPONSE,
  IMMUNITE_AIDES,
  ARITHMETIQUE_BEZOUT,
  ARITHMETIQUE_FERMAT,
  PENDULES,
  PILES,
  ELECTROLYSE,
  EVOLUTION_POPULATIONS,
  INTEGRALES_SM,
  ENERGIE_PENDULES,
  INTEGRALES_SM_2,
  CONDUCTIVITE,
  DENOMBREMENT,
  CONDITIONNELLES,
  VARIABLE_ALEATOIRE,
  PROBABILITES_SM,
];

export const CATALOGUE = composerCatalogue(LECONS, GRAPHE);
