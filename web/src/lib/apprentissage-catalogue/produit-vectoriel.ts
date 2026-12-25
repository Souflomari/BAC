/**
 * Catalogue d'apprentissage de la leçon `produit-vectoriel` (format v3)
 * et de ses 6 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/produit-vectoriel-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/produit-vectoriel.js` (les libellés `erreur`,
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

const PLAN1 = ["maths-sexp 2.2.1"];
const POS = ["maths-sexp 2.2.6"];
const AIRE = ["maths-sexp 2.3.1"];
const PLAN = ["maths-sexp 2.3.2"];
const DIST = ["maths-sexp 2.3.3"];
const CALC = ["maths-sexp 2.3.4"];
const SPH = ["maths-sexp 2.2.3"];
const DROITE = ["maths-sexp 2.2.2", "maths-sexp 2.2.6"];

export const PRODUIT_VECTORIEL: CatalogueLecon = {
  lecon: "produit-vectoriel",
  matiere: "maths",
  signature:
    "tabouret,deux-conditions,savoir,dresse,ordre,premiere,milieu,colineaires,alignes,longueur,rectangle,moitie,hauteur,rappel,trois-points,controle,quel-point,distance-droite,droite-sphere,bac-geste,bac-copie,bac-tangent,bac-tangente,bac-distance,seul-milieu,seul-aire,seul-pied,seul-rayon,seul-contact,seul-distance,seul-paralleles,bac-redige,fin",
  questions: {
    tabouret: { capacites: [], juste: null, options: [{ t: "Il boitera, à certains endroits", e: "aucune" }, { t: "Il ne boitera à aucun endroit", e: "aucune" }, { t: "Il boitera si ses pieds sont iné", e: "aucune" }] },
    "deux-conditions": { capacites: PLAN, juste: 0, options: [{ t: "À AB⃗ et à AC⃗", e: "aucune" }, { t: "À AB⃗ seulement", e: "aucune" }, { t: "À OA⃗ et à OB⃗", e: "esp.vect-normal" }] },
    savoir: { capacites: PLAN1, juste: 0, options: [{ t: "x + 2y + z − 4 = 0", e: "aucune" }, { t: "3x + z − 4 = 0", e: "esp.normal-autre" }, { t: "x + 2y + z + 4 = 0", e: "esp.signe-perdu" }] },
    dresse: { capacites: [], juste: null, options: [{ t: "Un seul", e: "aucune" }, { t: "Deux, de sens opposés", e: "aucune" }, { t: "Une infinité", e: "aucune" }] },
    ordre: { capacites: [], juste: null, options: [{ t: "k⃗", e: "aucune" }, { t: "−k⃗", e: "aucune" }, { t: "0⃗", e: "aucune" }] },
    premiere: { capacites: CALC, juste: 0, options: [{ t: "2×4 − 3×1", e: "aucune" }, { t: "3×1 − 2×4", e: "esp.vect-ordre" }, { t: "2×1 − 3×4", e: "esp.vect-croise" }] },
    milieu: { capacites: CALC, juste: 0, options: [{ t: "La deuxième", e: "aucune" }, { t: "La première", e: "esp.vect-milieu" }, { t: "La troisième", e: "esp.vect-milieu" }] },
    colineaires: { capacites: [], juste: null, options: [{ t: "Il garde sa longueur", e: "aucune" }, { t: "Il raccourcit, jusqu’à 0", e: "aucune" }, { t: "Il se couche sur u⃗", e: "aucune" }] },
    alignes: { capacites: CALC, juste: 0, options: [{ t: "Ils sont alignés", e: "aucune" }, { t: "Ils forment un triangle rectangl", e: "esp.vect-nul" }, { t: "Ils définissent un plan et un se", e: "esp.vect-nul" }] },
    longueur: { capacites: [], juste: null, options: [{ t: "À 30°", e: "aucune" }, { t: "À 90°", e: "aucune" }, { t: "À 150°", e: "aucune" }] },
    rectangle: { capacites: AIRE, juste: 0, options: [{ t: "À l’aire du rectangle", e: "aucune" }, { t: "Au périmètre du rectangle", e: "inattention" }, { t: "Au produit scalaire u⃗ · v⃗", e: "aucune" }] },
    moitie: { capacites: AIRE, juste: 0, options: [{ t: "10", e: "aucune" }, { t: "20", e: "esp.vect-demi" }, { t: "40", e: "esp.vect-demi" }] },
    hauteur: { capacites: DIST, juste: 0, options: [{ t: "4", e: "aucune" }, { t: "6", e: "esp.vect-penche" }, { t: "2", e: "esp.vect-demi" }] },
    rappel: { capacites: CALC, juste: 0, options: [{ t: "(−2 ; −1 ; 1)", e: "aucune" }, { t: "(−2 ; 1 ; 1)", e: "esp.vect-milieu" }, { t: "(0 ; 0 ; 2)", e: "esp.vect-croise" }] },
    "trois-points": { capacites: PLAN, juste: 0, options: [{ t: "(2 ; 1 ; 1)", e: "aucune" }, { t: "(−1 ; 2 ; 0)", e: "esp.vect-normal" }, { t: "(1 ; 0 ; 0)", e: "esp.vect-normal" }] },
    controle: { capacites: PLAN, juste: 0, options: [{ t: "B", e: "aucune" }, { t: "A", e: "inattention" }, { t: "C", e: "inattention" }] },
    "quel-point": { capacites: DIST, juste: 0, options: [{ t: "Elle reste la même", e: "aucune" }, { t: "Elle grandit, comme A′M", e: "esp.vect-penche" }, { t: "Elle diminue, comme l’angle", e: "aucune" }] },
    "distance-droite": { capacites: DIST, juste: 0, options: [{ t: "√2", e: "aucune" }, { t: "2", e: "esp.vect-base" }, { t: "√10", e: "esp.vect-penche" }] },
    "droite-sphere": { capacites: POS, juste: 0, options: [{ t: "Deux points", e: "aucune" }, { t: "Un cercle", e: "esp.position" }, { t: "Un seul point", e: "esp.position" }] },
    "bac-geste": { capacites: CALC, juste: 0, options: [{ t: "Écrire les coordonnées de AB⃗ et", e: "aucune" }, { t: "Croiser les coordonnées de A, B", e: "aucune" }, { t: "Calculer les longueurs AB et AC", e: "aucune" }] },
    "bac-copie": { capacites: CALC, juste: 0, options: [{ t: "1×0 − 1×(−1)", e: "aucune" }, { t: "1×0 − 1×1", e: "inattention" }, { t: "1×(−1) − 1×0", e: "esp.vect-ordre" }] },
    "bac-tangent": { capacites: POS, juste: 0, options: [{ t: "Parce que A est à la distance R", e: "aucune" }, { t: "Parce que A est dans le plan (AB", e: "aucune" }, { t: "Parce que A est sur la droite (A", e: "aucune" }] },
    "bac-tangente": { capacites: DROITE, juste: 0, options: [{ t: "(0 ; 1 ; 3)", e: "aucune" }, { t: "(1 ; 0 ; 1)", e: "esp.point-direction" }, { t: "(−2 ; 1 ; 1)", e: "esp.t-commun" }] },
    "bac-distance": { capacites: DIST, juste: 0, options: [{ t: "√2", e: "aucune" }, { t: "0", e: "aucune" }, { t: "√2/2", e: "aucune" }] },
    "seul-milieu": { capacites: CALC, juste: 0, options: [{ t: "(−2)×2 − 2×(−4)", e: "aucune" }, { t: "2×(−4) − (−2)×2", e: "esp.vect-milieu" }, { t: "2×2 − (−2)×(−4)", e: "esp.vect-croise" }] },
    "seul-aire": { capacites: AIRE, juste: 0, options: [{ t: "6, puis 2", e: "aucune" }, { t: "12, puis 2", e: "esp.vect-demi" }, { t: "6, puis 1", e: "esp.vect-demi" }] },
    "seul-pied": { capacites: POS, juste: 0, options: [{ t: "(DΩ) est perpendiculaire au plan", e: "aucune" }, { t: "D est le milieu du segment [AC]", e: "aucune" }, { t: "D est le point de [AC] le plus p", e: "aucune" }] },
    "seul-rayon": { capacites: SPH, juste: 0, options: [{ t: "(3 ; 4 ; 4) et 3", e: "aucune" }, { t: "(−3 ; −4 ; −4) et 3", e: "esp.centre-rayon" }, { t: "(3 ; 4 ; 4) et 9", e: "esp.centre-rayon" }] },
    "seul-contact": { capacites: POS, juste: 0, options: [{ t: "En D", e: "aucune" }, { t: "En B", e: "esp.centre-cercle" }, { t: "En Ω", e: "esp.centre-cercle" }] },
    "seul-distance": { capacites: POS, juste: 0, options: [{ t: "2", e: "aucune" }, { t: "√14", e: "esp.rayon-cercle" }, { t: "3 − √5", e: "esp.rayon-cercle" }] },
    "seul-paralleles": { capacites: POS, juste: 0, options: [{ t: "−12 ou −24", e: "aucune" }, { t: "−16 ou −20", e: "esp.distance-formule" }, { t: "−7 ou −11", e: "esp.distance-formule" }] },
  },
  gabarits: {
    "composantes": {
      capacites: ["maths-sexp 2.3.4"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "facteurs échangés": "esp.vect-ordre",
        "composantes multipliées sans croiser": "esp.vect-croise",
        "signe de la composante du milieu": "esp.vect-milieu",
        "un signe perdu": "esp.signe-perdu",
      },
    },
    "alignes": {
      capacites: ["maths-sexp 2.3.4"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "produit vectoriel nul mal lu": "esp.vect-nul",
        "produit scalaire et produit vectoriel confondus": "aucune",
        "point de départ oublié": "aucune",
        "un signe perdu": "esp.signe-perdu",
      },
    },
    "plan-trois-points": {
      capacites: ["maths-sexp 2.3.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "vecteur normal confondu avec un vecteur du plan": "esp.vect-normal",
        "signe de la composante du milieu": "esp.vect-milieu",
        "nombre seul au mauvais signe": "esp.signe-perdu",
        "un signe perdu": "esp.signe-perdu",
      },
    },
    "aire": {
      capacites: ["maths-sexp 2.3.1", "maths-sexp 2.3.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "facteurs échangés": "esp.vect-ordre",
        "signe de la composante du milieu": "esp.vect-milieu",
        "le ½ de l’aire mal placé": "esp.vect-demi",
        "norme mal calculée": "aucune",
        "distance prise sur un chemin penché": "esp.vect-penche",
        "aire et distance confondues": "esp.vect-base",
      },
    },
    "point-droite": {
      capacites: ["maths-sexp 2.3.3", "maths-sexp 2.2.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "facteurs échangés": "esp.vect-ordre",
        "signe de la composante du milieu": "esp.vect-milieu",
        "aire et distance confondues": "esp.vect-base",
        "distance prise sur un chemin penché": "esp.vect-penche",
        "position mal lue": "esp.position",
        "le ½ de l’aire mal placé": "esp.vect-demi",
        "norme mal calculée": "aucune",
      },
    },
    "type-bac": {
      capacites: ["maths-sexp 2.2.6", "maths-sexp 2.3.2", "maths-sexp 2.3.4", "maths-sexp 2.3.1", "maths-sexp 2.3.3"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "signe de la composante du milieu": "esp.vect-milieu",
        "facteurs échangés": "esp.vect-ordre",
        "nombre seul au mauvais signe": "esp.signe-perdu",
        "formule de la distance mal formée": "esp.distance-formule",
        "rayon du cercle mal calculé": "esp.rayon-cercle",
        "le ½ de l’aire mal placé": "esp.vect-demi",
        "norme mal calculée": "aucune",
        "un signe perdu": "esp.signe-perdu",
        "point de contact mal placé": "esp.centre-cercle",
        "distance prise sur un chemin penché": "esp.vect-penche",
        "aire et distance confondues": "esp.vect-base",
      },
    },
  },
};
