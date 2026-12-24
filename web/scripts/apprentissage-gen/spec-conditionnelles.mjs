import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
// L'erreur qui est celle de la leçon « dénombrement » garde son identifiant « den.* ».
const MOD = ["maths-sexp 2.5.1", "maths-sm 2.3.1"], PRO = ["maths-sexp 2.5.2", "maths-sm 2.3.2"], CON = ["maths-sexp 2.5.3", "maths-sm 2.3.3"], IND = ["maths-sexp 2.5.4", "maths-sm 2.3.4"];
const B = (id) => `cond.${id}`;
const UN = B("univers-garde"), IN = B("inter-sachant"), SE = B("sens-echange"), OP = B("arbre-operations"), PR = B("produit-suppose"), IC = B("independants-incompatibles"),
  BA = B("barre-division"), EG = B("depart-egal"), AR = B("egalite-arrondie");
const AJ = "den.choix-ajoutes", RE = "den.remise-confondue", OR = "den.ordre-mal-retire", CS = "den.cas-separes", CO = "den.communs-mal-comptes";
// les libellés d'erreur des gabarits
const L = {
  "l’information oubliée": UN, "« sachant » et « à la fois » confondus": IN, "les deux sens de « sachant » échangés": SE, "opérations de l’arbre confondues": OP, "un chemin oublié": CS, "indépendance supposée": PR,
  "indépendants et incompatibles confondus": IC, "la barre lue comme une division": BA, "départ cru à chances égales": EG, "ordre compté à tort": OR, "égalité jugée sur des arrondis": AR,
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/conditionnelles.js");
const { hasard } = await import("../../src/components/pilote/exercices/hasard.js");
/** la table d'un gabarit : les libellés qu'il produit vraiment, chacun avec son étiquette */
const table = (ex) => {
  const t = {};
  for (let g = 0; g < 400; g++) for (const q of ex.gen(hasard(g)).questions) for (const o of [...(q.options || []), ...(q.pieges || [])]) if (o.erreur) t[o.erreur] = L[o.erreur];
  return t;
};
export default {
  nom: "CONDITIONNELLES", matiere: "maths", entete: entete("conditionnelles", 7, false),
  nouvelles: [UN, IN, SE, OP, PR, IC, BA, EG, AR],
  caps: { MOD, PRO, CON, IND },
  q: {
    savoir: ["PRO", "-", PR, CO],
    formule: ["CON", "-", BA, SE],
    sens: ["CON", "-", SE, UN],
    lire: ["CON", "-", SE, IN],
    retour: ["CON", "-", UN, "-"],
    "deux-temps": ["CON", "-", UN, "i"],
    multiplier: ["CON", "-", OP, IN],
    bouts: ["CON", "-", CS, EG],
    totales: ["CON", "-", EG, OP],
    rebours: ["CON", "-", SE, UN],
    rappel: ["CON", "-", SE, UN],
    regle: ["IND", "-", OP, "-"],
    produit: ["IND", "-", PR, IC],
    remise: ["IND", "-", RE, RE],
    "bac-geste": ["PRO", "-", PR, "-"],
    "bac-inter": ["PRO", "-", "-", "-"],
    "bac-copie": ["IND", "-", IC, IC],
    "bac-sachant": ["CON", "-", SE, BA],
    "seul-branche": ["CON", "-", UN, "i"],
    "seul-b": ["CON", "-", "i", UN],
    "seul-sachant": ["CON", "-", SE, IN],
    "seul-inter": ["MOD", "-", AJ, OR],
    "seul-court": ["CON", "-", SE, IN],
    "seul-indep": ["IND", "-", "-", IC],
    copie: ["IND", "-", AR, IC],
  },
  g: Object.fromEntries(EXERCICES.map((ex) => [ex.id, table(ex)])),
};
