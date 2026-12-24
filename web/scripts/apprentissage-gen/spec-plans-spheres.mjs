import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const c = (...L) => L.map((x) => `maths-sexp ${x}`);
const SCAL = c("2.1.1", "2.1.3"), PLAN = c("2.2.1"), DROITE = c("2.2.2"), DEV = c("2.2.3"), SPHERE = c("2.2.4"), DIST = c("2.2.6"), ORTHO = c("2.1.2", "2.1.3");
const B = (id) => `esp.${id}`;
const SIGNE = B("signe-perdu"), VECTEUR = B("scalaire-vecteur"), NORMAL = B("normal-autre"), ECHANGE = B("point-direction"), UNT = B("t-commun"), DONNE = B("distance-point-donne"), FORMULE = B("distance-formule"), CR = B("centre-rayon"),
  DIAM = B("diametre"), PYTH = B("rayon-cercle"), CENTRE = B("centre-cercle"), SEUL = B("un-seul-plan"), POS = B("position"), ANGLE = B("signe-angle");
// les libellés d'erreur des gabarits
const L = {
  "un signe perdu": SIGNE, "le produit scalaire pris pour un vecteur": VECTEUR, "vecteur normal confondu avec le point ou un autre vecteur": NORMAL, "point et direction échangés": ECHANGE, "une valeur de t oubliée ou inventée": UNT,
  "la distance prise jusqu’au point donné": DONNE, "formule de la distance mal formée": FORMULE, "centre ou rayon mal lu": CR, "diamètre et centre confondus": DIAM, "rayon du cercle mal calculé": PYTH, "centre du cercle mal placé": CENTRE,
  "un seul plan vérifié": SEUL, "position mal lue": POS, "sommes et produits échangés": VECTEUR, "signe et angle mal reliés": ANGLE,
  "départ oublié ou mauvais point de départ": ECHANGE, "terme constant oublié": "i",
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/plans-spheres.js");
export default {
  nom: "PLANS_SPHERES", matiere: "maths", entete: entete("plans-spheres", 7, false),
  nouvelles: [],
  caps: { SCAL, PLAN, DROITE, DEV, SPHERE, DIST, ORTHO },
  q: {
    savoir: ["", "-", "i", "i"],
    scalaire: ["SCAL", "-", SIGNE, VECTEUR],
    dedans: ["ORTHO", "-", SIGNE, NORMAL],
    equation: ["PLAN", "-", SIGNE, "i"],
    "lire-normal": ["PLAN", "-", NORMAL, NORMAL],
    "deux-plans": ["ORTHO", "-", NORMAL, NORMAL],
    avancer: ["DROITE", "-", ECHANGE, SIGNE],
    droite: ["DROITE", "-", ECHANGE, NORMAL],
    "un-seul-t": ["DROITE", "-", SIGNE, UNT],
    pied: ["DROITE", "-", "i", NORMAL],
    distance: ["DIST", "-", FORMULE, FORMULE],
    signe: ["DIST", "-", FORMULE, FORMULE],
    sphere: ["SPHERE", "-", CR, CR],
    rappel: ["DIST", "-", FORMULE, FORMULE],
    carre: ["DEV", "-", CR, SIGNE],
    developpee: ["DEV", "-", CR, CR],
    rayon: ["DEV", "-", CR, SIGNE],
    vide: ["DEV", "-", CR, CR],
    coupe: ["DIST", "-", PYTH, PYTH],
    "trois-cas": ["DIST", "-", POS, POS],
    centre: ["DIST", "-", CENTRE, CENTRE],
    perce: ["DIST", "-", UNT, UNT],
    "bac-geste": ["DIST", "-", DONNE, "-"],
    "bac-copie": ["DIST", "-", SIGNE, FORMULE],
    "bac-droite": ["DROITE", "-", ECHANGE, ECHANGE],
    "bac-h": ["DROITE", "-", SIGNE, UNT],
    "bac-mediatrice": ["SCAL", "-", "-", "-"],
    "seul-h": ["DROITE", "-", SIGNE, "i"],
    "seul-tangent": ["DIST", "-", FORMULE, FORMULE],
    "seul-contact": ["DIST", "-", CENTRE, CENTRE],
    "seul-deux": ["DIST", "-", "i", "i"],
    "seul-centre": ["DIST", "-", "-", CENTRE],
    "seul-deux-plans": ["PLAN", "-", SEUL, NORMAL],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
