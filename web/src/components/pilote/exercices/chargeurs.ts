/**
 * Les exercices d'UNE leçon, chargés dans le navigateur quand sa page s'ouvre. Le catalogue entier
 * (catalogue.js) pèse 480 ko compressés : l'importer ici ferait télécharger 42 leçons pour en faire une.
 * Le type exige exactement les clés du catalogue : une leçon oubliée ne compile pas.
 */
import type { CATALOGUE } from "./catalogue.js";

type Module = { EXERCICES: any[] };

const CHARGEURS: Record<keyof typeof CATALOGUE, () => Promise<Module>> = {
  logarithme: () => import("./logarithme.js"),
  radioactivite: () => import("./radioactivite.js"),
  "expression-genetique": () => import("./expression-genetique.js"),
  exponentielle: () => import("./exponentielle.js"),
  meiose: () => import("./meiose.js"),
  transmission: () => import("./transmission.js"),
  "heredite-sexe": () => import("./heredite-sexe.js"),
  noyaux: () => import("./noyaux.js"),
  suites: () => import("./suites.js"),
  "dipole-rc": () => import("./dipole-rc.js"),
  "dipole-rl": () => import("./dipole-rl.js"),
  "rlc-libre": () => import("./rlc-libre.js"),
  "transformations-non-totales": () => import("./transformations-non-totales.js"),
  complexes: () => import("./complexes.js"),
  "complexes-2": () => import("./complexes-2.js"),
  "complexes-3": () => import("./complexes-3.js"),
  "complexes-4": () => import("./complexes-4.js"),
  "structures-groupes": () => import("./structures-groupes.js"),
  "structures-corps": () => import("./structures-corps.js"),
  "acides-bases": () => import("./acides-bases.js"),
  dosage: () => import("./dosage.js"),
  "genetique-humaine": () => import("./genetique-humaine.js"),
  limites: () => import("./limites.js"),
  "evolution-spontanee": () => import("./evolution-spontanee.js"),
  cinetique: () => import("./cinetique.js"),
  "lois-de-newton": () => import("./lois-de-newton.js"),
  "chute-verticale": () => import("./chute-verticale.js"),
  derivation: () => import("./derivation.js"),
  tvi: () => import("./tvi.js"),
  "equations-differentielles": () => import("./equations-differentielles.js"),
  "ondes-progressives": () => import("./ondes-progressives.js"),
  "ondes-periodiques": () => import("./ondes-periodiques.js"),
  modulation: () => import("./modulation.js"),
  "rlc-force": () => import("./rlc-force.js"),
  reciproque: () => import("./reciproque.js"),
  "genetique-populations": () => import("./genetique-populations.js"),
  "ln-fonction": () => import("./ln-fonction.js"),
  lumiere: () => import("./lumiere.js"),
  "mitose-adn": () => import("./mitose-adn.js"),
  muscle: () => import("./muscle.js"),
  "genie-genetique": () => import("./genie-genetique.js"),
  primitives: () => import("./primitives.js"),
  "respiration-fermentation": () => import("./respiration-fermentation.js"),
  "integration-parties": () => import("./integration-parties.js"),
  biometrie: () => import("./biometrie.js"),
  cycles: () => import("./cycles.js"),
  eaux: () => import("./eaux.js"),
  "plans-spheres": () => import("./plans-spheres.js"),
  "produit-vectoriel": () => import("./produit-vectoriel.js"),
  climat: () => import("./climat.js"),
  "geologie-chaines": () => import("./geologie-chaines.js"),
  "mouvement-plan": () => import("./mouvement-plan.js"),
  "particule-chargee": () => import("./particule-chargee.js"),
  "oscillateur-elastique": () => import("./oscillateur-elastique.js"),
  "energie-ressort": () => import("./energie-ressort.js"),
  rotation: () => import("./rotation.js"),
  esterification: () => import("./esterification.js"),
  satellites: () => import("./satellites.js"),
  atome: () => import("./atome.js"),
  "immunite-soi": () => import("./immunite-soi.js"),
  "immunite-reponse": () => import("./immunite-reponse.js"),
  pendules: () => import("./pendules.js"),
  piles: () => import("./piles.js"),
  "evolution-populations": () => import("./evolution-populations.js"),
  "integrales-sm": () => import("./integrales-sm.js"),
  dechets: () => import("./dechets.js"),
  "arithmetique-bezout": () => import("./arithmetique-bezout.js"),
  "arithmetique-fermat": () => import("./arithmetique-fermat.js"),
  denombrement: () => import("./denombrement.js"),
  conditionnelles: () => import("./conditionnelles.js"),
  "variable-aleatoire": () => import("./variable-aleatoire.js"),
  "probabilites-sm": () => import("./probabilites-sm.js"),
};

/** Les gabarits générés de la leçon ; une liste vide pour un nom inconnu. */
export async function chargerExercices(nom: string): Promise<Module["EXERCICES"]> {
  const charger = (CHARGEURS as Record<string, () => Promise<Module>>)[nom];
  return charger ? (await charger()).EXERCICES : [];
}
