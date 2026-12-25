/**
 * Catalogue d'apprentissage de la leçon `equations-differentielles` (format v3)
 * et de ses 6 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/equations-differentielles-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/equations-differentielles.js` (les libellés `erreur`,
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

const O1 = ["maths-sexp 1.2.23", "maths-sm 1.3.18"];
const O2 = ["maths-sexp 1.2.24", "maths-sm 1.3.19"];
const SM = ["maths-sm 1.3.20"];

export const EQUATIONS_DIFFERENTIELLES: CatalogueLecon = {
  lecon: "equations-differentielles",
  matiere: "maths",
  signature:
    "cafe,cafe-pari,champ-curseur,newton,sav-test,eq-def,famille-ay,unicite,signe-a,palier-pari,forme-ayb,ci-zero,ci-x0,physique-rc,rappel,osc-pari,osc-omega,osc-ci,carac-eq,delta-pos,delta-nul-pari,delta-nul-ci,delta-neg,delta-neg-ci,sm-ramener,sm-changement,retour-cafe,bac,bac-calc,bac-2,bac-2-ci,bac-redige,q1,q2,q3,fin",
  questions: {
    cafe: { capacites: O1, juste: 0, options: [{ t: "5,5 °C/min", e: "aucune" }, { t: "12,5 °C/min", e: "aucune" }, { t: "27,5 °C/min", e: "aucune" }] },
    "cafe-pari": { capacites: [], juste: null, options: [{ t: "ralentit de plus en plus, vers 2", e: "aucune" }, { t: "baisse à rythme constant jusqu’à", e: "aucune" }, { t: "continue de refroidir sans arrêt", e: "aucune" }] },
    newton: { capacites: [], juste: null, options: [{ t: "proportionnelle à l’écart T − Ta", e: "aucune" }, { t: "proportionnelle à la température", e: "aucune" }, { t: "constante, indépendante de T", e: "aucune" }] },
    "sav-test": { capacites: O1, juste: 0, options: [{ t: "3e3x", e: "aucune" }, { t: "e3x", e: "aucune" }, { t: "3xe3x", e: "aucune" }] },
    "eq-def": { capacites: O1, juste: 0, options: [{ t: "une famille infinie de fonctions", e: "aucune" }, { t: "un seul nombre réel qui annule l", e: "ed.inconnue-nombre" }, { t: "une seule fonction, la fonction", e: "ed.solution-unique" }] },
    "famille-ay": { capacites: O1, juste: 0, options: [{ t: "y(x) = 5e3x", e: "aucune" }, { t: "y(x) = 3e5x", e: "inattention" }, { t: "y(x) = 5e3x + 3", e: "ed.comme-primitive" }] },
    unicite: { capacites: O1, juste: 0, options: [{ t: "z est constante sur ℝ", e: "aucune" }, { t: "z est nulle sur ℝ", e: "ed.solution-unique" }, { t: "y′ est nulle sur ℝ", e: "ed.comme-primitive" }] },
    "signe-a": { capacites: O1, juste: 0, options: [{ t: "elle tend vers 0 sans l’atteindr", e: "aucune" }, { t: "elle tend vers +∞ ou −∞ selon le", e: "ed.signe-a-comportement" }, { t: "elle reste constante égale à −2", e: "ed.signe-a-comportement" }] },
    "palier-pari": { capacites: [], juste: null, options: [{ t: "k = 4", e: "aucune" }, { t: "k = 12", e: "aucune" }, { t: "k = −4", e: "aucune" }] },
    "forme-ayb": { capacites: O1, juste: 0, options: [{ t: "Ce2x + 3", e: "aucune" }, { t: "Ce2x − 6", e: "ed.palier-b" }, { t: "Ce2x − 3", e: "ed.palier-signe" }] },
    "ci-zero": { capacites: O1, juste: 0, options: [{ t: "C = 1", e: "aucune" }, { t: "C = 5", e: "ed.ci-sans-palier" }, { t: "C = 9", e: "inattention" }] },
    "ci-x0": { capacites: O1, juste: 0, options: [{ t: "5e3(x − 2)", e: "aucune" }, { t: "5e3x − 2", e: "ed.ci-exposant-x0" }, { t: "5e3x", e: "ed.ci-sans-palier" }] },
    "physique-rc": { capacites: O1, juste: 0, options: [{ t: "E", e: "aucune" }, { t: "E / (RC0)", e: "ed.palier-b" }, { t: "−E", e: "ed.palier-signe" }] },
    rappel: { capacites: O1, juste: 0, options: [{ t: "3e−2x + 5", e: "aucune" }, { t: "8e−2x + 5", e: "ed.ci-sans-palier" }, { t: "−2e−2x + 10", e: "ed.palier-b" }] },
    "osc-pari": { capacites: [], juste: null, options: [{ t: "oscille de part et d’autre de 0", e: "aucune" }, { t: "tend vers 0 sans jamais le franc", e: "aucune" }, { t: "grandit vers +∞ sans s’arrêter", e: "aucune" }] },
    "osc-omega": { capacites: O2, juste: 0, options: [{ t: "A cos(3x) + B sin(3x)", e: "aucune" }, { t: "A cos(9x) + B sin(9x)", e: "ed.omega-carre" }, { t: "Ae9x + Be−9x", e: "ed.signe-ordre2" }] },
    "osc-ci": { capacites: O2, juste: 0, options: [{ t: "A = 3 et B = 2", e: "aucune" }, { t: "A = 3 et B = 8", e: "ed.osc-b-sans-omega" }, { t: "A = 8 et B = 3", e: "ed.osc-a-b-echanges" }] },
    "carac-eq": { capacites: O2, juste: 0, options: [{ t: "r² − 3r + 2 = 0", e: "aucune" }, { t: "r² + 3r + 2 = 0", e: "inattention" }, { t: "2r − 3 = 0", e: "ed.carac-confondue" }] },
    "delta-pos": { capacites: O2, juste: 0, options: [{ t: "A = 2 et B = −1", e: "aucune" }, { t: "A = 1 et B = 0", e: "aucune" }, { t: "A = −1 et B = 2", e: "ed.osc-a-b-echanges" }] },
    "delta-nul-pari": { capacites: [], juste: null, options: [{ t: "aucune solution dans cette famil", e: "aucune" }, { t: "une unique solution (pour C = 1)", e: "aucune" }, { t: "une infinité de solutions (en éc", e: "aucune" }] },
    "delta-nul-ci": { capacites: O2, juste: 0, options: [{ t: "A = 2", e: "aucune" }, { t: "A = −1", e: "ed.racine-double-sans-x" }, { t: "A = −4", e: "inattention" }] },
    "delta-neg": { capacites: O2, juste: 0, options: [{ t: "e−2x(A cos 3x + B sin 3x)", e: "aucune" }, { t: "e2x(A cos 3x + B sin 3x)", e: "inattention" }, { t: "e3x(A cos 2x + B sin 2x)", e: "ed.alpha-beta-echanges" }] },
    "delta-neg-ci": { capacites: O2, juste: 0, options: [{ t: "B = 5", e: "aucune" }, { t: "B = 3", e: "ed.osc-b-sans-omega" }, { t: "B = 1", e: "inattention" }] },
    "sm-ramener": { capacites: SM, juste: 0, options: [{ t: "Ce2x − 2x − 1", e: "aucune" }, { t: "Ce2x + 2x + 1", e: "inattention" }, { t: "Ce2x − 2x + 1", e: "inattention" }] },
    "sm-changement": { capacites: SM, juste: 0, options: [{ t: "Aex + Be2x + 2", e: "aucune" }, { t: "Aex + Be2x + 4", e: "ed.palier-b" }, { t: "Aex + Be2x", e: "inattention" }] },
    "retour-cafe": { capacites: O1, juste: 0, options: [{ t: "70e−0,1t + 20", e: "aucune" }, { t: "90e−0,1t + 20", e: "ed.ci-sans-palier" }, { t: "110e−0,1t + 20", e: "inattention" }] },
    bac: { capacites: O2, juste: 0, options: [{ t: "écrire l’équation caractéristiqu", e: "aucune" }, { t: "écrire l’équation caractéristiqu", e: "inattention" }, { t: "chercher une solution constante", e: "aucune" }] },
    "bac-calc": { capacites: O2, juste: 0, options: [{ t: "B = 1 et A + B = 2", e: "aucune" }, { t: "B = 1 et A = 2", e: "inattention" }, { t: "B = 2 et A + B = 1", e: "ed.osc-a-b-echanges" }] },
    "bac-2": { capacites: O2, juste: 0, options: [{ t: "e2x(A cos 3x + B sin 3x)", e: "aucune" }, { t: "e−2x(A cos 3x + B sin 3x)", e: "inattention" }, { t: "A cos 3x + B sin 3x", e: "ed.complexe-sans-alpha" }] },
    "bac-2-ci": { capacites: O2, juste: 0, options: [{ t: "A = 3 et B = 1", e: "aucune" }, { t: "A = 3 et B = 3", e: "ed.osc-b-sans-omega" }, { t: "A = 3 et B = 5", e: "inattention" }] },
    q1: { capacites: O1, juste: 0, options: [{ t: "le palier vaut +3 : la solution", e: "aucune" }, { t: "aucune erreur : la solution rest", e: "ed.palier-b" }, { t: "le palier vaut −3 : la solution", e: "ed.palier-signe" }] },
    q2: { capacites: O2, juste: 0, options: [{ t: "il manque le facteur x : (Ax + B", e: "aucune" }, { t: "aucune erreur : la solution rest", e: "ed.racine-double-sans-x" }, { t: "il manque la racine +2 : Ae2x +", e: "inattention" }] },
    q3: { capacites: O2, juste: 0, options: [{ t: "il manque e−x : e−x(A cos 2x + B", e: "aucune" }, { t: "aucune erreur : la solution rest", e: "ed.complexe-sans-alpha" }, { t: "il faut garder e(−1+2i)x sans co", e: "ed.complexe-non-reel" }] },
  },
  gabarits: {
    "ed-ordre1-homogene": {
      capacites: ["maths-sexp 1.2.23", "maths-sm 1.3.18"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "décalage x₀ de signe faux": "ed.ci-exposant-x0",
        "condition initiale traitée en x = 0": "ed.ci-exposant-x0",
        "exposant mal décalé en x₀": "ed.ci-exposant-x0",
        "constante C oubliée": "ed.solution-unique",
        "signe de l’exposant inversé": "ed.signe-exposant",
        "équation traitée comme une primitive": "ed.comme-primitive",
      },
    },
    "ed-ordre1-palier": {
      capacites: ["maths-sexp 1.2.23", "maths-sm 1.3.18"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "palier oublié dans la condition initiale": "ed.ci-sans-palier",
        "signe faux en isolant C": "ed.palier-signe",
        "terme b recopié comme palier": "ed.palier-b",
        "signe du palier inversé (+b/a)": "ed.palier-signe",
      },
    },
    "ed-oscillateur": {
      capacites: ["maths-sexp 1.2.24", "maths-sm 1.3.19"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "signe + et − confondus au second ordre": "ed.signe-ordre2",
        "ω² pris pour ω": "ed.omega-carre",
        "division par ω oubliée pour B": "ed.osc-b-sans-omega",
        "rôles de A et B échangés": "ed.osc-a-b-echanges",
      },
    },
    "ed-ordre2-carac": {
      capacites: ["maths-sexp 1.2.24", "maths-sm 1.3.19"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "facteur x oublié pour une racine double": "ed.racine-double-sans-x",
        "facteur e^{αx} oublié pour Δ < 0": "ed.complexe-sans-alpha",
        "signe de la partie réelle inversé": "inattention",
        "partie réelle et imaginaire inversées": "ed.alpha-beta-echanges",
        "signe des racines inversé": "inattention",
      },
    },
    "ed-physique-modele": {
      capacites: ["maths-sexp 1.2.23", "maths-sm 1.3.18"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "palier oublié dans la condition initiale": "ed.ci-sans-palier",
        "constante C confondue avec le palier": "ed.palier-b",
        "terme b recopié comme palier": "ed.palier-b",
        "constante de temps inversée": "ed.tau-inverse",
      },
    },
    "ed-sm-changement": {
      capacites: ["maths-sm 1.3.20"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "signe perdu en isolant y": "inattention",
        "signe moins mal distribué": "inattention",
        "terme b recopié comme palier": "ed.palier-b",
        "retour de z à y oublié": "inattention",
      },
    },
  },
};
