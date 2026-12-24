import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
// Les erreurs qui sont celles des deux leçons d'avant gardent leur identifiant « den.* » ou « cond.* ».
const PRO = ["maths-sexp 2.5.2", "maths-sm 2.3.2"], LOI = ["maths-sexp 2.5.5", "maths-sm 2.3.5"], BIN = ["maths-sexp 2.5.6", "maths-sm 2.3.7"];
const V = (id) => `va.${id}`;
const VO = V("valeurs-mal-listees"), EG = V("valeurs-egales"), VP = V("valeur-probabilite"), PS = V("perte-signe"), MS = V("moyenne-simple"), CA = V("carre-mal-place"), EC = V("echecs-oublies"),
  CH = V("chemins-oublies"), NP = V("parametres-confondus"), BR = V("binomiale-mal-reconnue"), EV = V("evenement-mal-traduit"), SO = V("somme-non-controlee");
const OR = "den.ordre-mal-retire", HB = "den.haut-bas-differents", OP = "cond.arbre-operations", UN = "cond.univers-garde";
// les libellés d'erreur des gabarits
const L = {
  "des valeurs crues également probables": EG, "une valeur oubliée, ou de trop": VO, "valeur et probabilité confondues": VP, "une perte comptée positive": PS, "l’espérance prise pour la moyenne simple": MS,
  "le carré mal placé": CA, "la variance à l’envers": CA, "les échecs oubliés": EC, "le nombre de chemins oublié": CH, "les paramètres confondus": NP, "loi binomiale mal reconnue": BR, "un événement mal traduit": EV,
  "un tirage mal compté": "-", "la somme non contrôlée": SO, "l’urne qui change, oubliée": UN, "des probabilités ajoutées à tort": OP, "un chemin arrêté trop tôt": "-", "la formule de V(X) incomplète": NP,
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/variable-aleatoire.js");
const { hasard } = await import("../../src/components/pilote/exercices/hasard.js");
/** la table d'un gabarit : les libellés qu'il produit vraiment, chacun avec son étiquette */
const table = (ex) => {
  const t = {};
  for (let g = 0; g < 400; g++) for (const q of ex.gen(hasard(g)).questions) for (const o of [...(q.options || []), ...(q.pieges || [])]) if (o.erreur) t[o.erreur] = L[o.erreur];
  return t;
};
export default {
  nom: "VARIABLE_ALEATOIRE", matiere: "maths", entete: entete("variable-aleatoire", 7, false),
  nouvelles: [VO, EG, VP, PS, MS, CA, EC, CH, NP, BR, EV, SO],
  caps: { PRO, LOI, BIN },
  q: {
    savoir: ["PRO", "-", "-", HB],
    nombre: ["", "-", VP, "i"],
    valeurs: ["LOI", "-", VO, VO, VO],
    somme: ["LOI", "-", EG, "i"],
    evenement: ["LOI", "-", EV, EV],
    gain: ["LOI", "-", PS, EG, EG],
    longue: ["", "-", "i", "-"],
    esperance: ["", "-", EG, "i"],
    centre: ["LOI", "-", MS, MS],
    juste: ["LOI", "-", EG, "i"],
    carres: ["", "-", "-", "-"],
    "moyenne-carres": ["LOI", "-", CA, CA],
    variance: ["LOI", "-", CA, CA],
    rappel: ["LOI", "-", MS, VP],
    chemin: ["BIN", "-", "i", OP],
    chemins: ["BIN", "-", CH, "-"],
    combien: ["BIN", "-", OR, "-"],
    formule: ["BIN", "-", EC, "-"],
    cartes: ["BIN", "-", BR, BR],
    "moyenne-bin": ["BIN", "-", EG, VP],
    "bac-geste": ["LOI", "-", VO, BR],
    "bac-copie": ["LOI", "-", "-", "-"],
    "bac-zero": ["LOI", "-", "-", EV],
    "bac-controle": ["LOI", "-", "-", EG],
    "bac-esperance": ["LOI", "-", MS, MS],
    "seul-param": ["BIN", "-", NP, NP],
    "seul-x2": ["BIN", "-", CH, EC],
    "seul-tableau": ["BIN", "-", CH, "i"],
    "seul-esperance": ["BIN", "-", VP, MS],
    "seul-trois": ["BIN", "-", NP, CH, EC],
    "seul-arret": ["LOI", "-", UN, BR],
    "seul-loi": ["LOI", "-", SO, "-"],
    "seul-noire": ["LOI", "-", EV, EV],
    "seul-produit": ["LOI", "-", UN, UN],
  },
  g: Object.fromEntries(EXERCICES.map((ex) => [ex.id, table(ex)])),
};
