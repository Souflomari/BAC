/**
 * Catalogue d'apprentissage de la leçon `plans-spheres` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/plans-spheres-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/plans-spheres.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-11-24). Aucun de ces fichiers n'est modifié.
 * Le contrôle `web/scripts/apprentissage-catalogue.mjs` vérifie que chaque `cle`, chaque option
 * (nombre, ordre, début du texte, option juste), chaque gabarit et chaque libellé d'erreur existe
 * encore : si la leçon change, ce catalogue échoue au lieu de dériver
 * en silence.
 *
 * Étiquettes : mêmes règles que `logarithme.ts`. Une option fausse reçoit un identifiant de
 * conception (registre dans `graphe-transversal.ts`) seulement quand son texte et son `fb` montrent
 * sans ambiguïté cette erreur de raisonnement ; « inattention » pour un compte, une lecture ou un
 * signe isolé ; « aucune » sinon (on préfère ne rien dire que d'attribuer une idée fausse au
 * hasard), et pour l'option juste. Les paris sans bonne réponse (`juste: null`) ne sont jamais notés.
 * Capacités : celles des gabarits de la leçon qui exercent le même geste ; les paris de découverte
 * (posés avant que la leçon enseigne la règle) n'en portent aucune.
 */
import type { CatalogueLecon } from "../apprentissage";

const SCAL = ["maths-sexp 2.1.1", "maths-sexp 2.1.3"];
const PLAN = ["maths-sexp 2.2.1"];
const DROITE = ["maths-sexp 2.2.2"];
const DEV = ["maths-sexp 2.2.3"];
const SPHERE = ["maths-sexp 2.2.4"];
const DIST = ["maths-sexp 2.2.6"];
const ORTHO = ["maths-sexp 2.1.2", "maths-sexp 2.1.3"];

export const PLANS_SPHERES: CatalogueLecon = {
  lecon: "plans-spheres",
  matiere: "maths",
  signature:
    "orange,savoir,scalaire,droit,mat,dedans,equation,lire-normal,deux-plans,avancer,droite,un-seul-t,pied,plus-court,distance,signe,sphere,rappel,carre,developpee,rayon,vide,angle-droit,tranche,coupe,trois-cas,centre,perce,bac-geste,bac-copie,bac-droite,bac-h,bac-mediatrice,seul-h,seul-tangent,seul-contact,seul-deux,seul-centre,seul-deux-plans,bac-redige,fin",
  questions: {
    orange: { capacites: [], juste: null, options: [{ t: "2 cm", e: "aucune" }, { t: "4 cm", e: "aucune" }, { t: "5 cm", e: "aucune" }] },
    savoir: { capacites: [], juste: 0, options: [{ t: "3", e: "aucune" }, { t: "5", e: "inattention" }, { t: "9", e: "inattention" }] },
    scalaire: { capacites: SCAL, juste: 0, options: [{ t: "0", e: "aucune" }, { t: "8", e: "esp.signe-perdu" }, { t: "(2 ; −4 ; 2)", e: "esp.scalaire-vecteur" }] },
    droit: { capacites: [], juste: null, options: [{ t: "À 90°", e: "aucune" }, { t: "À 180°", e: "aucune" }, { t: "À 0°", e: "aucune" }] },
    mat: { capacites: [], juste: null, options: [{ t: "Avec une seule", e: "aucune" }, { t: "Avec deux, comme les axes", e: "aucune" }, { t: "Avec toutes", e: "aucune" }] },
    dedans: { capacites: ORTHO, juste: 0, options: [{ t: "0 : M est dans le plan", e: "aucune" }, { t: "8 : M est hors du plan", e: "esp.signe-perdu" }, { t: "0 : M est sur le mât", e: "esp.normal-autre" }] },
    equation: { capacites: PLAN, juste: 0, options: [{ t: "(x − 1) − 2y + 2(z − 2) = 0", e: "aucune" }, { t: "(x + 1) − 2y + 2(z + 2) = 0", e: "esp.signe-perdu" }, { t: "(x − 1) + 2(z − 2) = 0", e: "inattention" }] },
    "lire-normal": { capacites: PLAN, juste: 0, options: [{ t: "(3 ; 0 ; −1)", e: "aucune" }, { t: "(3 ; −1 ; 4)", e: "esp.normal-autre" }, { t: "(3 ; −1 ; 0)", e: "esp.normal-autre" }] },
    "deux-plans": { capacites: ORTHO, juste: 0, options: [{ t: "(1 ; 2 ; 1) · (1 ; 0 ; −1)", e: "aucune" }, { t: "(1 ; 2 ; 1) · (1 ; −1 ; 3)", e: "esp.normal-autre" }, { t: "(1 ; 2 ; 1) = k × (1 ; 0 ; −1)", e: "esp.normal-autre" }] },
    avancer: { capacites: DROITE, juste: 0, options: [{ t: "(4 ; −1 ; 4)", e: "aucune" }, { t: "(−5 ; 3 ; −6)", e: "esp.point-direction" }, { t: "(4 ; −5 ; 4)", e: "esp.signe-perdu" }] },
    droite: { capacites: DROITE, juste: 0, options: [{ t: "x = 5 + t ; y = −3 − 2t ; z = 6", e: "aucune" }, { t: "x = 1 + 5t ; y = −2 − 3t ; z = 2", e: "esp.point-direction" }, { t: "x = 5 + 2t ; y = −3 + 2t ; z = 6", e: "esp.normal-autre" }] },
    "un-seul-t": { capacites: DROITE, juste: 0, options: [{ t: "y est bon, z est faux", e: "aucune" }, { t: "z est bon, y est faux", e: "esp.signe-perdu" }, { t: "y et z sont bons", e: "esp.t-commun" }] },
    pied: { capacites: DROITE, juste: 0, options: [{ t: "(5 + t) − 2(−3 − 2t) + 2(6 + 2t)", e: "aucune" }, { t: "(5 + t) − 2(−3 − 2t) + 2(6 + 2t)", e: "inattention" }, { t: "(5 + t) + (−3 − 2t) + (6 + 2t) −", e: "esp.normal-autre" }] },
    "plus-court": { capacites: [], juste: null, options: [{ t: "Elle est plus petite que CA", e: "aucune" }, { t: "Elle est égale à CA", e: "aucune" }, { t: "Elle change selon le point A cho", e: "aucune" }] },
    distance: { capacites: DIST, juste: 0, options: [{ t: "18 / ‖n⃗‖", e: "aucune" }, { t: "18 / ‖n⃗‖²", e: "esp.distance-formule" }, { t: "18 × ‖n⃗‖", e: "esp.distance-formule" }] },
    signe: { capacites: DIST, juste: 0, options: [{ t: "2", e: "aucune" }, { t: "−2", e: "esp.distance-formule" }, { t: "6", e: "esp.distance-formule" }] },
    sphere: { capacites: SPHERE, juste: 0, options: [{ t: "(x − 1)² + (y + 2)² + z² = 9", e: "aucune" }, { t: "(x − 1)² + (y + 2)² + z² = 3", e: "esp.centre-rayon" }, { t: "(x + 1)² + (y − 2)² + z² = 9", e: "esp.centre-rayon" }] },
    rappel: { capacites: DIST, juste: 0, options: [{ t: "2", e: "aucune" }, { t: "6", e: "esp.distance-formule" }, { t: "6/5", e: "esp.distance-formule" }] },
    carre: { capacites: DEV, juste: 0, options: [{ t: "(x − 2)²", e: "aucune" }, { t: "(x − 4)²", e: "esp.centre-rayon" }, { t: "(x + 2)²", e: "esp.signe-perdu" }] },
    developpee: { capacites: DEV, juste: 0, options: [{ t: "(2 ; −1 ; 3)", e: "aucune" }, { t: "(−2 ; 1 ; −3)", e: "esp.centre-rayon" }, { t: "(−4 ; 2 ; −6)", e: "esp.centre-rayon" }] },
    rayon: { capacites: DEV, juste: 0, options: [{ t: "R² = 4 + 1 + 9 − 5", e: "aucune" }, { t: "R² = 4 + 1 + 9 + 5", e: "esp.centre-rayon" }, { t: "R² = 5 − 4 − 1 − 9", e: "esp.signe-perdu" }] },
    vide: { capacites: DEV, juste: 0, options: [{ t: "Aucun point", e: "aucune" }, { t: "Un seul point", e: "esp.centre-rayon" }, { t: "Toute une sphère", e: "esp.centre-rayon" }] },
    "angle-droit": { capacites: [], juste: null, options: [{ t: "Le plan perpendiculaire à [AB] e", e: "aucune" }, { t: "La sphère de centre A qui passe", e: "aucune" }, { t: "La sphère de diamètre [AB]", e: "aucune" }] },
    tranche: { capacites: [], juste: null, options: [{ t: "Plus de 2,5 cm", e: "aucune" }, { t: "Moins de 2,5 cm", e: "aucune" }, { t: "2,5 cm, la moitié", e: "aucune" }] },
    coupe: { capacites: DIST, juste: 0, options: [{ t: "r² = 5² − 3²", e: "aucune" }, { t: "r² = 5² + 3²", e: "esp.rayon-cercle" }, { t: "r = 5 − 3", e: "esp.rayon-cercle" }] },
    "trois-cas": { capacites: DIST, juste: 0, options: [{ t: "Un seul", e: "aucune" }, { t: "Aucun", e: "esp.position" }, { t: "Une infinité", e: "esp.position" }] },
    centre: { capacites: DIST, juste: 0, options: [{ t: "Au pied de la perpendiculaire is", e: "aucune" }, { t: "En A, le point du plan que l’on", e: "esp.centre-cercle" }, { t: "En Ω, au centre même de la sphèr", e: "esp.centre-cercle" }] },
    perce: { capacites: DIST, juste: 0, options: [{ t: "Deux", e: "aucune" }, { t: "Un seul", e: "esp.t-commun" }, { t: "Aucun", e: "esp.t-commun" }] },
    "bac-geste": { capacites: DIST, juste: 0, options: [{ t: "La distance de Ω à (P)", e: "aucune" }, { t: "La distance de Ω à A", e: "esp.distance-point-donne" }, { t: "La distance de A à B", e: "aucune" }] },
    "bac-copie": { capacites: DIST, juste: 0, options: [{ t: "|4 + 2 + 0 + 3| / √(4 + 4 + 1)", e: "aucune" }, { t: "|4 − 2 + 0 + 3| / √(4 + 4 + 1)", e: "esp.signe-perdu" }, { t: "|4 + 2 + 0| / √(4 + 4 + 1)", e: "esp.distance-formule" }] },
    "bac-droite": { capacites: DROITE, juste: 0, options: [{ t: "x = 2 + 2t ; y = −1 − 2t ; z = t", e: "aucune" }, { t: "x = −1 + 2t ; y = −2t ; z = −1 +", e: "esp.point-direction" }, { t: "x = 2 + 2t ; y = −2 − t ; z = 1", e: "esp.point-direction" }] },
    "bac-h": { capacites: DROITE, juste: 0, options: [{ t: "t = −1", e: "aucune" }, { t: "t = 1", e: "esp.signe-perdu" }, { t: "Aucun t", e: "esp.t-commun" }] },
    "bac-mediatrice": { capacites: SCAL, juste: 0, options: [{ t: "(Δ) est orthogonale à (AB) et pa", e: "aucune" }, { t: "(Δ) est orthogonale à (AB) et el", e: "aucune" }, { t: "(Δ) passe par Ω et elle passe pa", e: "aucune" }] },
    "seul-h": { capacites: DROITE, juste: 0, options: [{ t: "(−2/5 ; 1 ; 19/5)", e: "aucune" }, { t: "(22/5 ; 1 ; 1/5)", e: "esp.signe-perdu" }, { t: "(−2/5 ; 0 ; 19/5)", e: "inattention" }] },
    "seul-tangent": { capacites: DIST, juste: 0, options: [{ t: "3", e: "aucune" }, { t: "15", e: "esp.distance-formule" }, { t: "15/7", e: "esp.distance-formule" }] },
    "seul-contact": { capacites: DIST, juste: 0, options: [{ t: "En H", e: "aucune" }, { t: "En A", e: "esp.centre-cercle" }, { t: "En Ω", e: "esp.centre-cercle" }] },
    "seul-deux": { capacites: DIST, juste: 0, options: [{ t: "a = 1 et a = 3", e: "aucune" }, { t: "a = 2 et a = 3", e: "inattention" }, { t: "a = −3 et a = 3", e: "inattention" }] },
    "seul-centre": { capacites: DIST, juste: 0, options: [{ t: "Aucune normale n’est colinéaire", e: "aucune" }, { t: "A n’est pas un point de la sphèr", e: "aucune" }, { t: "A est un point de tous les plans", e: "esp.centre-cercle" }] },
    "seul-deux-plans": { capacites: PLAN, juste: 0, options: [{ t: "B et C sont dans (Q)", e: "aucune" }, { t: "B est dans (Q)", e: "esp.un-seul-plan" }, { t: "(Q) ⊥ (ABC)", e: "esp.normal-autre" }] },
  },
  gabarits: {
    "orthogonaux": {
      capacites: ["maths-sexp 2.1.1", "maths-sexp 2.1.2", "maths-sexp 2.1.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "le produit scalaire pris pour un vecteur": "esp.scalaire-vecteur",
        "sommes et produits échangés": "esp.scalaire-vecteur",
        "un signe perdu": "esp.signe-perdu",
        "signe et angle mal reliés": "esp.signe-angle",
      },
    },
    "plan": {
      capacites: ["maths-sexp 2.2.1", "maths-sexp 2.1.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "un signe perdu": "esp.signe-perdu",
        "vecteur normal confondu avec le point ou un autre vecteur": "esp.normal-autre",
      },
    },
    "droite-et-plan": {
      capacites: ["maths-sexp 2.2.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "point et direction échangés": "esp.point-direction",
        "vecteur normal confondu avec le point ou un autre vecteur": "esp.normal-autre",
        "un signe perdu": "esp.signe-perdu",
        "départ oublié ou mauvais point de départ": "esp.point-direction",
      },
    },
    "sphere": {
      capacites: ["maths-sexp 2.2.3", "maths-sexp 2.2.4", "maths-sexp 2.2.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "centre ou rayon mal lu": "esp.centre-rayon",
        "diamètre et centre confondus": "esp.diametre",
      },
    },
    "plan-et-sphere": {
      capacites: ["maths-sexp 2.2.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "formule de la distance mal formée": "esp.distance-formule",
        "rayon du cercle mal calculé": "esp.rayon-cercle",
        "centre du cercle mal placé": "esp.centre-cercle",
        "un signe perdu": "esp.signe-perdu",
        "position mal lue": "esp.position",
        "la distance prise jusqu’au point donné": "esp.distance-point-donne",
      },
    },
    "droite-et-sphere": {
      capacites: ["maths-sexp 2.2.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "terme constant oublié": "inattention",
        "un signe perdu": "esp.signe-perdu",
        "une valeur de t oubliée ou inventée": "esp.t-commun",
        "centre ou rayon mal lu": "esp.centre-rayon",
      },
    },
    "type-bac": {
      capacites: ["maths-sexp 2.1.3", "maths-sexp 2.2.1", "maths-sexp 2.2.2", "maths-sexp 2.2.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "un signe perdu": "esp.signe-perdu",
        "vecteur normal confondu avec le point ou un autre vecteur": "esp.normal-autre",
        "formule de la distance mal formée": "esp.distance-formule",
        "point et direction échangés": "esp.point-direction",
        "départ oublié ou mauvais point de départ": "esp.point-direction",
        "centre du cercle mal placé": "esp.centre-cercle",
        "centre ou rayon mal lu": "esp.centre-rayon",
        "rayon du cercle mal calculé": "esp.rayon-cercle",
        "un seul plan vérifié": "esp.un-seul-plan",
      },
    },
  },
};
