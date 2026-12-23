import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const CYC = ["svt-sma 1.1.3"], FIG = ["svt-sma 1.1.5"];
const B = (id) => `cyc.${id}`;
const SPORE = B("spore-gamete"), MEIOSE = B("meiose-gametes"), VISIBLE = B("type-visible"), CORPS = B("corps-2n"), DESSIN = B("mauvais-dessin"), CROIT = B("croissance-nombre"), GAMETE = B("gamete-meiose"),
  CERCLE = B("meme-cercle"), ISOLEE = B("isolee-n"), SUIT = B("suit-inverse"), TRAITS = B("traits-echanges"), DEF = B("definition-incomplete"), ROLE = B("roles-echanges"), REDUIT = B("reduction");
// les libellés d'erreur des gabarits
const L = {
  "spore prise pour un gamète": SPORE, "méiose toujours suivie de gamètes": MEIOSE, "type lu sur l’organisme le plus visible": VISIBLE, "un corps cru toujours en 2n": CORPS, "mauvais dessin rendu": DESSIN, "croissance qui change le nombre": CROIT,
  "gamètes toujours nés d’une méiose": GAMETE, "un même cercle pour tous": CERCLE, "cellule isolée crue toujours en n": ISOLEE, "ordre de « suit » inversé": SUIT, "traits simple et double échangés": TRAITS, "définition incomplète": DEF,
  "rôles sporogène et gamétogène échangés": ROLE, "nombre mal réduit par la méiose": REDUIT, "ordre des étapes": "i",
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/cycles.js");
export default {
  nom: "CYCLES", matiere: "svt", entete: entete("cycles", 10, false),
  nouvelles: [SPORE, MEIOSE, VISIBLE, CORPS, DESSIN, CROIT, GAMETE, CERCLE, ISOLEE, SUIT, TRAITS, DEF, ROLE, REDUIT],
  caps: { CYC, FIG },
  q: {
    lame: ["CYC", "-", CORPS, CROIT],
    "gametes-lame": ["CYC", "-", GAMETE, CORPS],
    "deux-evenements": ["CYC", "-", "-", CROIT],
    tavelure: ["CYC", "-", CORPS, CERCLE],
    types: ["CYC", "-", CERCLE, CORPS],
    "spore-gamete": ["CYC", "-", SPORE, SPORE],
    "meiose-donne": ["CYC", "-", GAMETE, MEIOSE],
    rappel: ["CYC", "-", CORPS, "-"],
    generations: ["CYC", "-", VISIBLE, ROLE],
    "deux-cycles": ["FIG", DESSIN, "-", DESSIN],
    "deux-meioses": ["FIG", "-", CERCLE, "-"],
    tracer: ["FIG", "-", "-", "-"],
    justifier: ["CYC", "-", SUIT, VISIBLE],
    "bac-geste": ["CYC", "-", "-", "-"],
    "bac-meiose": ["CYC", "-", GAMETE, CERCLE],
    "bac-thalles": ["CYC", "-", GAMETE, SPORE],
    "bac-type": ["FIG", "-", CORPS, "-"],
    "bac2-generations": ["CYC", CORPS, "-", ROLE, ROLE],
    "bac2-cycle": ["CYC", "-", GAMETE, CERCLE],
    "bac2-figure": ["FIG", "-", "-", "-"],
    "bac3-cellules": ["CYC", "-", ISOLEE, "-", CROIT],
    "bac3-figure": ["FIG", "-", CERCLE, CERCLE],
    seul: ["CYC", "-", ISOLEE, GAMETE],
    q1: ["CYC", SPORE, SPORE, "-", CROIT],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
