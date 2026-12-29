import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const MOD = ["maths-sexp 2.5.1", "maths-sm 2.3.1"], PRO = ["maths-sexp 2.5.2", "maths-sm 2.3.2"];
const B = (id) => `den.${id}`;
const AJ = B("choix-ajoutes"), RE = B("remise-confondue"), OR = B("ordre-mal-retire"), QU = B("haut-bas-differents"), EG = B("couleurs-egales"), SE = B("cas-separes"),
  CO = B("contraire-mal-pris"), PL = B("places-oubliees"), IN = B("communs-mal-comptes"), DO = B("compte-double");
// les libellés d'erreur des gabarits
const L = {
  "choix qui se suivent ajoutés": AJ, "avec et sans remise confondus": RE, "ordre compté à tort": OR, "ordre oublié": OR, "division par p au lieu de p!": OR, "base et exposant échangés": "i",
  "zéro façon de ne rien prendre": "-", "p et n échangés ou décalés": "i", "haut et bas comptés différemment": QU, "cas séparés multipliés ou oubliés": SE, "couleurs prises pour des cas égaux": EG,
  "contraire mal pris": CO, "places oubliées": PL, "tirages communs comptés deux fois": IN, "intersection mal lue": IN, "même tirage compté plusieurs fois": DO, "cas impossible gardé": "-", "un seul tirage au lieu de plusieurs": "-",
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/denombrement.js");
export default {
  nom: "DENOMBREMENT", matiere: "maths", entete: entete("denombrement", 6, false),
  nouvelles: [AJ, RE, OR, QU, EG, SE, CO, PL, IN, DO],
  caps: { MOD, PRO },
  q: {
    savoir: ["PRO", "-", EG, "-"],
    remise: ["MOD", "-", AJ, AJ],
    "sans-remise": ["MOD", "-", RE, "i"],
    simultane: ["MOD", "-", OR, RE],
    puissance: ["MOD", "-", "i", AJ],
    "trois-fils": ["MOD", "-", AJ, RE],
    diviser: ["MOD", "-", "i", "i"],
    retour: ["MOD", "-", OR, OR],
    symetrie: ["MOD", "-", OR, "i"],
    tous: ["MOD", "-", "-", OR],
    proba: ["PRO", "-", EG, "-"],
    "deux-comptes": ["PRO", "-", QU, QU],
    et: ["MOD", "-", AJ, EG],
    ou: ["PRO", "-", SE, SE],
    rappel: ["MOD", "-", OR, RE],
    contraire: ["PRO", "-", CO, CO],
    "au-moins": ["PRO", "-", CO, CO],
    inter: ["PRO", "-", IN, "i"],
    reunion: ["PRO", "-", IN, IN],
    places: ["MOD", "-", PL, PL],
    somme: ["MOD", "-", "i", EG],
    "bac-geste": ["PRO", "-", "-", EG],
    "bac-copie": ["PRO", "-", "-", QU],
    "bac-b": ["PRO", "-", SE, "-"],
    "bac-c": ["PRO", "-", "-", CO],
    "seul-total": ["MOD", "-", RE, OR],
    "seul-a": ["PRO", "-", QU, RE],
    "seul-b": ["PRO", "-", QU, SE],
    "seul-c": ["PRO", "-", CO, CO],
    double: ["PRO", "-", "-", DO],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
