import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
// Les idées déjà nommées par la leçon 1 (plans-spheres) gardent leur identifiant.
const c = (...L) => L.map((x) => `maths-sexp ${x}`);
const PLAN1 = c("2.2.1"), POS = c("2.2.6"), AIRE = c("2.3.1"), PLAN = c("2.3.2"), DIST = c("2.3.3"), CALC = c("2.3.4"), SPH = c("2.2.3"), DROITE = c("2.2.2", "2.2.6");
const B = (id) => `esp.${id}`;
const MIL = B("vect-milieu"), ORDRE = B("vect-ordre"), CROISE = B("vect-croise"), NUL = B("vect-nul"), NORMAL = B("vect-normal"), DEMI = B("vect-demi"), BASE = B("vect-base"), PENCHE = B("vect-penche"),
  SIGNE = B("signe-perdu"), NORMAL1 = B("normal-autre"), POSIT = B("position"), CR = B("centre-rayon"), PYTH = B("rayon-cercle"), CENTRE = B("centre-cercle"), ECHANGE = B("point-direction"), UNT = B("t-commun"), FORMULE = B("distance-formule");
// les libellés d'erreur des gabarits
const L = {
  "signe de la composante du milieu": MIL, "facteurs échangés": ORDRE, "composantes multipliées sans croiser": CROISE, "produit vectoriel nul mal lu": NUL, "le ½ de l’aire mal placé": DEMI,
  "aire et distance confondues": BASE, "distance prise sur un chemin penché": PENCHE, "nombre seul au mauvais signe": SIGNE, "vecteur normal confondu avec un vecteur du plan": NORMAL, "position mal lue": POSIT,
  "formule de la distance mal formée": FORMULE, "rayon du cercle mal calculé": PYTH, "point de contact mal placé": CENTRE, "point de départ oublié": "-", "produit scalaire et produit vectoriel confondus": "-", "un signe perdu": SIGNE, "norme mal calculée": "-",
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/produit-vectoriel.js");
export default {
  nom: "PRODUIT_VECTORIEL", matiere: "maths", entete: entete("produit-vectoriel", 6, false),
  nouvelles: [],
  caps: { PLAN1, POS, AIRE, PLAN, DIST, CALC, SPH, DROITE },
  q: {
    savoir: ["PLAN1", "-", NORMAL1, SIGNE],
    "deux-conditions": ["PLAN", "-", "-", NORMAL],
    premiere: ["CALC", "-", ORDRE, CROISE],
    milieu: ["CALC", "-", MIL, MIL],
    alignes: ["CALC", "-", NUL, NUL],
    rectangle: ["AIRE", "-", "i", "-"],
    moitie: ["AIRE", "-", DEMI, DEMI],
    hauteur: ["DIST", "-", PENCHE, DEMI],
    rappel: ["CALC", "-", MIL, CROISE],
    "trois-points": ["PLAN", "-", NORMAL, NORMAL],
    controle: ["PLAN", "-", "i", "i"],
    "quel-point": ["DIST", "-", PENCHE, "-"],
    "distance-droite": ["DIST", "-", BASE, PENCHE],
    "droite-sphere": ["POS", "-", POSIT, POSIT],
    "bac-geste": ["CALC", "-", "-", "-"],
    "bac-copie": ["CALC", "-", "i", ORDRE],
    "bac-tangent": ["POS", "-", "-", "-"],
    "bac-tangente": ["DROITE", "-", ECHANGE, UNT],
    "bac-distance": ["DIST", "-", "-", "-"],
    "seul-milieu": ["CALC", "-", MIL, CROISE],
    "seul-aire": ["AIRE", "-", DEMI, DEMI],
    "seul-pied": ["POS", "-", "-", "-"],
    "seul-rayon": ["SPH", "-", CR, CR],
    "seul-contact": ["POS", "-", CENTRE, CENTRE],
    "seul-distance": ["POS", "-", PYTH, PYTH],
    "seul-paralleles": ["POS", "-", FORMULE, FORMULE],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
