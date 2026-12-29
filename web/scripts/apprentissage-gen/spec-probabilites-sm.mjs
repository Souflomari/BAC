import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
// Les erreurs qui sont celles des leçons d'avant gardent leur identifiant (« den.* », « cond.* », « va.* »).
const CPT = ["maths-sm 2.3.1"], LOI = ["maths-sm 2.3.5"], REP = ["maths-sm 2.3.6"], BIN = ["maths-sm 2.3.7"];
const P = (id) => `ps.${id}`;
const EG = P("repartition-egalite"), CO = P("repartition-continue"), MA = P("marche-hauteur"), SA = P("saut-mauvais-cote"), BL = P("bloc-ordre"), FR = P("frequence-nombre"), BO = P("borne-mal-traduite");
const UN = "cond.univers-garde", VO = "va.valeurs-mal-listees", EV = "va.evenement-mal-traduit", CA = "va.carre-mal-place", CH = "va.chemins-oublies", VE = "va.valeurs-egales";
// les libellés d'erreur des gabarits
const L = {
  "F(x) prise pour p(X = x)": EG, "F tracée en pente": CO, "le saut compté du mauvais côté": SA, "la marche et la hauteur confondues": MA, "une borne mal traduite": BO,
  "la boule sortie, oubliée": UN, "un bloc mal compté": BL, "l’ordre des boules mal compté": BL, "le rang de la dernière boule mal traduit": EG,
  "une valeur oubliée, ou de trop": VO, "la fréquence prise pour le nombre de succès": FR, "le nombre de chemins oublié": CH, "des valeurs crues également probables": VE,
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/probabilites-sm.js");
const { hasard } = await import("../../src/components/pilote/exercices/hasard.js");
/** la table d'un gabarit : les libellés qu'il produit vraiment, chacun avec son étiquette */
const table = (ex) => {
  const t = {};
  for (let g = 0; g < 400; g++) for (const q of ex.gen(hasard(g)).questions) for (const o of [...(q.options || []), ...(q.pieges || [])]) if (o.erreur) t[o.erreur] = L[o.erreur];
  return t;
};
export default {
  nom: "PROBABILITES_SM", matiere: "maths", entete: entete("probabilites-sm", 5, false),
  nouvelles: [EG, CO, MA, SA, BL, FR, BO],
  caps: { CPT, LOI, REP, BIN },
  q: {
    savoir: ["LOI", "-", EG, EV],
    cote: ["REP", "-", SA, "-"],
    crochets: ["REP", "-", SA, SA],
    "crochets-2": ["REP", "-", MA, SA],
    difference: ["REP", "-", BO, BO],
    rappel: ["REP", "-", SA, MA],
    "n-boules": ["CPT", "-", UN, UN],
    "bac-variance": ["LOI", "-", CA, CA],
    "freq-valeurs": ["BIN", "-", FR, VO],
    "seul-suite": ["CPT", "-", BL, BL],
    "seul-valeurs": ["LOI", "-", VO, VO],
    "seul-traduire": ["LOI", "-", EG, "-"],
    "seul-rang": ["LOI", "-", EG, "-"],
  },
  g: Object.fromEntries(EXERCICES.map((ex) => [ex.id, table(ex)])),
};
