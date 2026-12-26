import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const n = (...k) => k.map((x) => `svt-svt 5.${x}`);
const REP = n("2.3"), RAI = n("2.4"), COO = n("2.5"), MAR = n("1.2");
const I = (id) => `imr.${id}`;
const MOULE = I("moule"), UNI = I("vise-tout"), ACD = I("anticorps-detruit"), ACIN = I("anticorps-dedans"), LBLT = I("lb-lt"), MONO = I("cmh-oublie"), THY = I("thymus"), SEULB = I("lb-seuls"), CONT = I("contact"), LT4T = I("lt4-tueur"), LT4D = I("lt4-direct"),
  MEMAC = I("memoire-anticorps"), OUBLI = I("memoire-oubliee"), SUP = "ims.support-peptide", COMPA = I("comparaison"), JUST = I("justification"), HYP = I("hypothese-resultat"), VITE = I("rapide-fort");
// les libellés d'erreur des gabarits
const L = {
  "une comparaison qui prouve autre chose": COMPA, "la mitose crue changer les gènes": "-",
  "un anticorps ou un lymphocyte cru bon pour tout": UNI, "résultat mal lu": "i", "l’antigène cru fabriquer la bonne cellule": MOULE, "phases dans le désordre": "-", "rôle du thymus et de la moelle échangé": THY, "LB et LT échangés": LBLT,
  "l’anticorps cru capable de détruire seul": ACD, "l’anticorps cru capable d’entrer dans une cellule": ACIN, "le CMH ou le peptide oublié": MONO, "deux choses changées dans une comparaison": COMPA, "LT4 et LTc confondus": LT4T, "les LB crus suffisants": SEULB,
  "le message pris pour un contact": CONT, "l’antigène oublié": COMPA, "le résultat répété à la place d’une cause": HYP, "conclusion inverse": "-", "la mémoire oubliée": OUBLI, "la mémoire attribuée aux anticorps": MEMAC, "plus rapide et plus fort confondus": VITE, "une idée sans rapport avec la question": "-",
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/immunite-reponse.js");
export default {
  nom: "IMMUNITE_REPONSE", matiere: "svt", entete: entete("immunite-reponse", 9, false),
  nouvelles: [MOULE, UNI, ACD, ACIN, LBLT, MONO, THY, SEULB, CONT, LT4T, LT4D, MEMAC, OUBLI, COMPA, JUST, HYP, VITE],
  caps: { REP, RAI, COO, MAR },
  q: {
    "sav-cmh": ["MAR", "-", SUP, SUP],
    "sav-mitose": [null, "-", "i", "-"],
    "nossal-lire": ["REP", "-", CONT, "-"],
    y: ["REP", "-", UNI, "-"],
    souche: ["REP", MONO, "-", "-"],
    rappel: ["REP", "-", LBLT, ACIN, LBLT],
    probleme: ["RAI", "-", "-", "-"],
    lots: ["COO", "-", SEULB, LBLT],
    "bac22-cooperer": ["COO", "-", COMPA, COMPA],
    "bac22-nature": ["COO", "-", JUST, JUST, LBLT],
    lt4: ["REP", "-", LT4T, LT4D],
    messager: ["COO", "-", CONT, "-"],
    "bac22-courbe": ["RAI", "-", "i", "i"],
    "deux-courbes": ["REP", "-", VITE, VITE],
    hypothese: ["RAI", "-", "-", HYP],
    retour: ["REP", "-", MEMAC, "-", MOULE],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
