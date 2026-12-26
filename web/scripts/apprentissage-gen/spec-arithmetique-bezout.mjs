import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const C = (...L) => L.map((n) => `maths-sm 2.1.${n}`);
const A = (id) => `ari.${id}`;
const RE = A("reste-mal-pris"), TE = A("terme-non-reduit"), DI = A("congruence-divisee"), EC = A("ecriture-pour-nombre"), RT = A("retenue-en-base"), CR = A("critere-autre-base"), EU = A("euclide-mal-remonte"),
  PR = A("premier-pour-premiers-entre-eux"), IN = A("inverse-mauvais-coefficient"), GA = A("gauss-sans-hypothese"), EX = A("nombre-de-solutions"), SO = A("solution-generale-fausse"), PU = A("puissance-mal-reduite"), BE = A("bezout-portee"), SU = A("conclusion-supposee");
// les libellés d'erreur des gabarits
const L = {
  "reste négatif": RE, "reste du nombre opposé": RE, "quotient pris pour le reste": RE, "un terme du calcul oublié": TE, "exposant pris pour un facteur ou parité oubliée": PU,
  "restes lus dans le mauvais ordre": EC, "chiffres lus comme en base 10": EC, "retenue faite à 10, comme en base 10": RT, "retenue oubliée": RT, "dernier chiffre pris pour le reste": CR, "somme alternée au lieu de la somme": CR, "critère d’une autre base": CR,
  "arrêt trop tôt dans Euclide": EU, "reste nul pris pour le PGCD": EU, "un diviseur commun pris pour le plus grand": "i", "signe perdu en remontant": EU, "portée de Bézout mal lue": BE, "premier et premiers entre eux confondus": PR,
  "coefficient de l’autre nombre pris pour inverse": IN, "inverse donné à la place de la solution": IN, "congruence divisée comme une égalité": DI, "inverse cherché sans vérifier le PGCD": IN,
  "Gauss sans son hypothèse": GA, "mauvaise paire de nombres premiers entre eux": GA, "contre-exemple qui n’en est pas un": "-", "taille prise pour une raison": GA,
  "existence mal jugée": EX, "une seule solution annoncée": EX, "coefficients échangés": SO, "signe de l’équation oublié": SO, "PGCD oublié dans le pas": SO, "solution négative gardée dans ℕ": "i", "q donné à la place de x": "i", "reste oublié dans x": "i",
  "résultat non réduit": "i", "pas la plus petite solution": "i", "une seule des deux congruences respectée": "-", "coefficient de l’autre nombre donné": EU,
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/arithmetique-bezout.js");
export default {
  nom: "ARITHMETIQUE_BEZOUT", matiere: "maths", entete: entete("arithmetique-bezout", 8, false),
  nouvelles: [RE, TE, DI, EC, RT, CR, EU, PR, IN, GA, EX, SO, PU, BE, SU],
  caps: { DIV: C(8), CON: C(7), CHI: C(6), EUC: C(3), INV: C(3, 7), GAU: C(8), EQU: C(9), PRV: C(6, 8) },
  q: {
    savoir: ["DIV", "-", RE, RE],
    combi: ["DIV", "-", "i", "i"],
    congru: ["CON", "-", "-", "-"],
    operations: ["CON", "-", TE, TE],
    proprietes: ["CON", "-", "-", "-"],
    puissance: ["CON", "-", PU, PU],
    simplifier: ["CON", "-", DI, "i"],
    "base-critere": ["CHI", "-", CR, CR],
    "euclide-pourquoi": ["EUC", "-", "-", "-"],
    remonter: ["EUC", "-", EU, EU],
    "remonter-long": ["EUC", "-", EU, EU],
    "bezout-un": ["EUC", "-", PR, "-"],
    portee: ["EUC", "-", BE, BE],
    existe: ["INV", "-", PR, IN],
    resoudre: ["INV", "-", "i", "i"],
    rappel: ["INV", "-", IN, IN],
    "gauss-cas": ["GAU", "-", GA, GA],
    "gauss-preuve": ["GAU", "-", "i", "i"],
    raison: ["GAU", "-", "-", "-"],
    "copie-fausse": ["GAU", GA, "-", "-"],
    "preuve-19": ["PRV", "-", GA, GA],
    "preuve-retour": ["PRV", "-", SU, "i"],
    existence: ["EQU", "-", EX, EX],
    particuliere: ["EQU", "-", SO, SO],
    soustraire: ["EQU", "-", "-", "-"],
    "avant-gauss": ["EQU", "-", GA, GA],
    generale: ["EQU", "-", GA, EX],
    parametre: ["EQU", "-", SO, SO],
    reciproque: ["EQU", "-", SO, EX],
    "bac-geste": ["EUC", "-", RE, RE],
    "bac-congruence": ["CON", "-", "i", "i"],
    "bac-equivalence": ["PRV", "-", SU, "-"],
    "bac-systeme": ["INV", "-", DI, "-"],
    "bac-solutions": ["CON", "-", SO, "i"],
    "seul-soustraire": ["EQU", "-", SO, "i"],
    "seul-gauss": ["EQU", "-", GA, "-"],
    "seul-solutions": ["EQU", "-", SO, SO],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => { if (!L[x]) throw new Error(`étiquette absente : ${x}`); return [x, L[x]]; }))])),
};
