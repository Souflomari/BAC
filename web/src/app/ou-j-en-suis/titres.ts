/** Les titres des leçons pilotes tels que l'élève les lit (ceux de la barre de chaque leçon). */
export const TITRES_LECONS: Record<string, string> = {
  logarithme: "Fonction logarithme népérien",
  exponentielle: "Fonction exponentielle",
  suites: "Les suites numériques",
  radioactivite: "Décroissance radioactive",
  noyaux: "Noyaux, masse et énergie",
  "dipole-rc": "Le dipôle RC",
  "dipole-rl": "Le dipôle RL",
  "rlc-libre": "Le circuit RLC série",
  "transformations-non-totales": "Transformations non totales",
  dosage: "Le dosage acido-basique",
  "genetique-humaine": "La génétique humaine",
  "complexes-2": "Nombres complexes : tourner et agrandir",
  complexes: "Nombres complexes : forme algébrique et équations",
  "acides-bases": "État d’équilibre, acides et bases",
  "expression-genetique": "Du gène à la protéine",
  meiose: "La méiose, la fécondation et les brassages",
  transmission: "Les lois de la transmission des caractères",
  limites: "Les limites",
  "evolution-spontanee": "Évolution spontanée d’un système chimique",
  cinetique: "La cinétique chimique",
  "lois-de-newton": "Les lois de Newton",
  derivation: "Dérivation et étude de fonctions",
  tvi: "Le théorème des valeurs intermédiaires",
  "equations-differentielles": "Équations différentielles",
};

export const titreLecon = (nom: string): string => TITRES_LECONS[nom] ?? nom;
