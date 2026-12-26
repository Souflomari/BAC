import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const n = (...k) => k.map((x) => `svt-svt 5.${x}`);
const SOI = n("1.1"), MAR = n("1.2"), GEN = n("1.3"), INF = n("2.1"), DEF = n("2.2"), RAI = n("2.4");
const I = (id) => `ims.${id}`;
const SYS = I("abo-cmh"), AGAC = I("marqueur-anticorps"), VISE = I("donneur-vise"), SUP = I("support-peptide"), CACHE = I("virus-cache"), DOSE = I("dose"), OP = I("operation"), MANQUE = I("manque"), FRAT = I("fratrie"), DOM = I("dominance"),
  GERME = I("sans-microbe"), PLACE = I("sans-cellules"), NUIT = I("inflammation-nuit"), SPE = I("premiere-specifique"), COMP = I("complement-anticorps"), TEM = I("temoin"), EXPL = I("expliquer-comparer");
// les libellés d'erreur des gabarits
const L = {
  "le rejet jugé sur la ressemblance": DOSE, "le rejet attribué à l’opération ou à l’animal": OP, "ce qui manque au greffon pris pour la cause": MANQUE, "le support et le peptide confondus": SUP, "un microbe entré cru invisible": CACHE,
  "ABO, CMH et anticorps confondus": SYS, "marqueur et anticorps échangés": AGAC, "le marqueur du receveur visé au lieu de celui du donneur": VISE, "la même famille crue identique": FRAT, "cases mal comptées": "i", "un allèle du CMH cru dominant": DOM,
  "pas de microbe, donc pas de réaction": GERME, "cause et signe mal associés": "-", "les cellules oubliées dans l’inflammation": PLACE, "étape de la phagocytose mal placée": "-", "la première défense crue spécifique": SPE, "le complément pris pour un anticorps": COMP,
  "valeurs lues sans comparer": EXPL, "expliquer au lieu de déduire": EXPL, "témoin mal choisi": TEM, "les deux lots échangés": "i",
  "une idée sans rapport avec la question": "-", "goutte mal lue": "i", "une personne confondue avec la population": "-",
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/immunite-soi.js");
export default {
  nom: "IMMUNITE_SOI", matiere: "svt", entete: entete("immunite-soi", 8, false),
  nouvelles: [SYS, AGAC, VISE, SUP, CACHE, DOSE, OP, MANQUE, FRAT, DOM, GERME, PLACE, NUIT, SPE, COMP, TEM, EXPL],
  caps: { SOI, MAR, GEN, INF, DEF, RAI },
  q: {
    "sav-genes": [null, "-", "-", "-"],
    "sav-noyau": [null, "-", "-", "-"],
    "greffes-lire": ["SOI", "-", OP, "i"],
    "greffes-cause": ["SOI", "-", "-", OP],
    "cmh-ou": ["MAR", "-", SYS, "-"],
    peptides: ["MAR", "-", "-", "-"],
    "cmh-genes": ["GEN", "-", DOM, "-"],
    hybrides: ["SOI", "-", MANQUE, "-"],
    "abo-lire": ["SOI", "-", AGAC, "i", AGAC],
    inconnus: ["GEN", "-", "-", SUP],
    rappel: ["MAR", "-", SUP, SUP],
    sortie: ["DEF", "-", "-", "i"],
    "serum-temoin": ["RAI", "-", TEM, TEM],
    protocole: ["RAI", "-", TEM, TEM],
    pont: ["MAR", "-", SUP, SUP],
    "bac24-geste": ["RAI", "-", EXPL, "i"],
    retour: ["SOI", "-", MANQUE, "-"],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
