/**
 * Catalogue d'apprentissage de la leçon `derivation` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/derivation-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/derivation.js` (les libellés `erreur`,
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

const PT = ["maths-sexp 1.2.5", "maths-sm 1.3.1"];
const PT_ET = ["maths-sexp 1.2.5", "maths-sexp 1.2.22", "maths-sm 1.3.1", "maths-sm 1.3.16"];
const DER = ["maths-sexp 1.2.6", "maths-sm 1.3.2"];
const DOM = ["maths-sexp 1.2.5", "maths-sexp 1.2.6", "maths-sm 1.3.2"];
const VAR = ["maths-sexp 1.2.7", "maths-sm 1.3.3"];
const SIG = ["maths-sexp 1.2.8", "maths-sexp 1.2.13", "maths-sm 1.3.4", "maths-sm 1.3.6"];
const GR = ["maths-sexp 1.2.9", "maths-sexp 1.2.10", "maths-sm 1.3.5"];
const INF = ["maths-sexp 1.2.13", "maths-sexp 1.2.22", "maths-sm 1.3.6", "maths-sm 1.3.16"];
const OPT = ["maths-sexp 1.2.12"];
const BR = ["maths-sexp 1.2.22", "maths-sm 1.3.16"];

export const DERIVATION: CatalogueLecon = {
  lecon: "derivation",
  matiere: "maths",
  signature:
    "sav-test,bille,bille-pari,bille-curseur,taux-def,tangente-eq,anguleux,verticale,produit,quotient,composee-puiss,composee-racine,domaine-deriv,signe-monotonie,extremum-pari,rappel,reunion,signe-tableau,graphique-ineq,concavite,inflexion-piege,optimisation,branche-axes,oblique-pari,oblique-calc,fermat,retour-bille,bac,bac-calc,bac-2,bac-2-inflexion,q1,q2,q3,fin",
  questions: {
    "sav-test": { capacites: DER, juste: 0, options: [{ t: "3x²", e: "aucune" }, { t: "x²", e: "der.puissance-mal-derivee" }, { t: "3x³", e: "der.puissance-mal-derivee" }] },
    bille: { capacites: PT, juste: 0, options: [{ t: "5 m/s", e: "aucune" }, { t: "4 m/s", e: "der.valeur-et-derivee" }, { t: "9 m/s", e: "der.valeur-et-derivee" }] },
    "bille-pari": { capacites: [], juste: null, options: [{ t: "tend vers un nombre non nul", e: "aucune" }, { t: "tend vers zéro", e: "aucune" }, { t: "n’a plus de sens à un instant", e: "aucune" }] },
    "tangente-eq": { capacites: PT_ET, juste: 0, options: [{ t: "y = 4x − 6", e: "aucune" }, { t: "y = 6x − 14", e: "der.valeur-et-derivee" }, { t: "y = 4x + 6", e: "der.tangente-sans-a" }] },
    anguleux: { capacites: [], juste: null, options: [{ t: "deux demi-tangentes de pentes di", e: "aucune" }, { t: "une tangente horizontale en ce p", e: "aucune" }, { t: "une tangente de pente 1 en ce po", e: "aucune" }] },
    verticale: { capacites: PT_ET, juste: 0, options: [{ t: "une demi-tangente verticale en 0", e: "aucune" }, { t: "une asymptote verticale x = 0", e: "der.verticale-asymptote" }, { t: "une demi-tangente horizontale en", e: "der.verticale-asymptote" }] },
    produit: { capacites: DER, juste: 0, options: [{ t: "22", e: "aucune" }, { t: "8", e: "der.produit-uv" }, { t: "−18", e: "der.produit-uv" }] },
    quotient: { capacites: DER, juste: 0, options: [{ t: "−3 / (x − 2)²", e: "aucune" }, { t: "(2x − 1) / (x − 2)²", e: "der.quotient-signe" }, { t: "3 / (x − 2)²", e: "der.quotient-ordre" }] },
    "composee-puiss": { capacites: DER, juste: 0, options: [{ t: "12(3x − 1)³", e: "aucune" }, { t: "4(3x − 1)³", e: "der.composee-sans-u" }, { t: "12(3x − 1)⁴", e: "der.puissance-mal-derivee" }] },
    "composee-racine": { capacites: DER, juste: 0, options: [{ t: "1/2", e: "aucune" }, { t: "1/4", e: "der.composee-sans-u" }, { t: "1", e: "der.racine-sans-2" }] },
    "domaine-deriv": { capacites: DOM, juste: 0, options: [{ t: "]1, +∞[", e: "aucune" }, { t: "[1, +∞[", e: "der.domaine-confondu" }, { t: "]0, +∞[", e: "der.domaine-confondu" }] },
    "signe-monotonie": { capacites: VAR, juste: 0, options: [{ t: "[−1, 1]", e: "aucune" }, { t: "]⁠−∞, −1]", e: "der.trinome-inverse" }, { t: "[1, +∞[", e: "der.trinome-inverse" }] },
    "extremum-pari": { capacites: [], juste: null, options: [{ t: "aucun extremum, elle continue de", e: "aucune" }, { t: "un minimum local, car la dérivée", e: "aucune" }, { t: "un maximum local, car la pente s", e: "aucune" }] },
    rappel: { capacites: DER, juste: 0, options: [{ t: "6(2x + 5)²", e: "aucune" }, { t: "3(2x + 5)²", e: "der.composee-sans-u" }, { t: "6(2x + 5)³", e: "der.puissance-mal-derivee" }] },
    reunion: { capacites: VAR, juste: 0, options: [{ t: "croissante sur chaque intervalle", e: "aucune" }, { t: "croissante sur ℝ* tout entier, c", e: "der.reunion-intervalles" }, { t: "croissante sur ]⁠−∞, 0[ et sur ]", e: "der.reunion-intervalles" }] },
    "signe-tableau": { capacites: SIG, juste: 0, options: [{ t: "f(x) reste supérieur ou égal à 1", e: "aucune" }, { t: "f(x) change de signe au point x", e: "der.decroissance-negative" }, { t: "f(x) reste négatif sur l’interva", e: "der.decroissance-negative" }] },
    "graphique-ineq": { capacites: GR, juste: 0, options: [{ t: "[0, 3]", e: "aucune" }, { t: "[0, 2]", e: "der.ineq-confondue" }, { t: "]⁠−∞, 0] ∪ [3, +∞[", e: "der.ineq-inversee" }] },
    concavite: { capacites: INF, juste: 0, options: [{ t: "]0, +∞[", e: "aucune" }, { t: "]⁠−∞, 0[", e: "der.concavite-inversee" }, { t: "]⁠−1, 1[", e: "der.inflexion-critere" }] },
    "inflexion-piege": { capacites: INF, juste: 0, options: [{ t: "convexe des deux côtés : pas d’i", e: "aucune" }, { t: "la concavité bascule : point d’i", e: "der.inflexion-critere" }, { t: "concave des deux côtés : pas d’i", e: "der.concavite-inversee" }] },
    optimisation: { capacites: OPT, juste: 0, options: [{ t: "2 cm", e: "aucune" }, { t: "6 cm", e: "der.extremum-sans-signe" }, { t: "3 cm", e: "der.optim-milieu" }] },
    "branche-axes": { capacites: BR, juste: 0, options: [{ t: "branche parabolique de direction", e: "aucune" }, { t: "branche parabolique de direction", e: "der.branches-ox-oy" }, { t: "asymptote horizontale d’équation", e: "der.fxs-et-f" }] },
    "oblique-pari": { capacites: [], juste: null, options: [{ t: "garde la pente 1 mais s’en écart", e: "aucune" }, { t: "se rapproche de y = x qui est as", e: "aucune" }, { t: "finit par couper y = x puis pass", e: "aucune" }] },
    "oblique-calc": { capacites: BR, juste: 0, options: [{ t: "]1, +∞[", e: "aucune" }, { t: "]⁠−∞, 1[", e: "der.ineq-inversee" }, { t: "]0, +∞[", e: "der.domaine-confondu" }] },
    fermat: { capacites: [], juste: null, options: [{ t: "en x = 5, là où la tangente est", e: "aucune" }, { t: "en x = 20, là où la tangente est", e: "aucune" }, { t: "en aucun x : poser e = 0 donne 0", e: "aucune" }] },
    "retour-bille": { capacites: PT, juste: 0, options: [{ t: "2t", e: "aucune" }, { t: "t²", e: "der.valeur-et-derivee" }, { t: "4", e: "aucune" }] },
    bac: { capacites: PT, juste: 0, options: [{ t: "calculer la limite à gauche de (", e: "aucune" }, { t: "calculer la dérivée 3x² + 3 sans", e: "aucune" }, { t: "calculer la limite à gauche de (", e: "aucune" }] },
    "bac-calc": { capacites: PT, juste: 0, options: [{ t: "demi-tangente à gauche de pente", e: "aucune" }, { t: "tangente complète de pente 3 ; d", e: "aucune" }, { t: "demi-tangente à gauche de pente", e: "aucune" }] },
    "bac-2": { capacites: VAR, juste: 0, options: [{ t: "f′(x) ≤ 0 et s’annule seulement", e: "aucune" }, { t: "f′(2) = 0 et change de sens en 2", e: "der.extremum-sans-signe" }, { t: "f′(x) ≥ 0 car un carré est posit", e: "inattention" }] },
    "bac-2-inflexion": { capacites: INF, juste: 0, options: [{ t: "f″(x) = −2ex−2(ex−2 − 1), qui ch", e: "aucune" }, { t: "f″(x) = −2(ex−2 − 1), qui change", e: "der.composee-sans-u" }, { t: "f″(x) = 2ex−2(ex−2 − 1), qui cha", e: "inattention" }] },
    q1: { capacites: DER, juste: 0, options: [{ t: "il manque u′(x) = 2x : la dérivé", e: "aucune" }, { t: "aucune erreur : la formule donne", e: "der.composee-sans-u" }, { t: "l’exposant reste 3 : la dérivée", e: "der.puissance-mal-derivee" }] },
    q2: { capacites: VAR, juste: 0, options: [{ t: "f′(1) = 0 ne suffit pas : f′ doi", e: "aucune" }, { t: "aucune erreur : une pente nulle", e: "der.extremum-sans-signe" }, { t: "il faut aussi vérifier que f″(1)", e: "der.inflexion-critere" }] },
    q3: { capacites: BR, juste: 0, options: [{ t: "second calcul requis : lim (f(x)", e: "aucune" }, { t: "aucune erreur : une limite finie", e: "der.oblique-sans-second" }, { t: "la limite vaut 2 : c’est une asy", e: "der.fxs-et-f" }] },
  },
  gabarits: {
    "der-point-tangente": {
      capacites: ["maths-sexp 1.2.5", "maths-sexp 1.2.22", "maths-sm 1.3.1", "maths-sm 1.3.16"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "valeur f(a) et nombre dérivé f′(a) confondus": "der.valeur-et-derivee",
        "terme du premier degré oublié en dérivant": "inattention",
        "demi-tangente verticale confondue avec une asymptote": "der.verticale-asymptote",
        "continuité prise pour une preuve de dérivabilité": "der.continue-donc-derivable",
        "facteur (x − a) oublié dans l’équation de la tangente": "der.tangente-sans-a",
        "pente infinie confondue avec une pente nulle": "der.pente-infinie-nulle",
      },
    },
    "der-produit-quotient": {
      capacites: ["maths-sexp 1.2.6", "maths-sm 1.3.2"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "signe plus au numérateur d’un quotient": "der.quotient-signe",
        "ordre uv′ − u′v inversé au quotient": "der.quotient-ordre",
        "signe faux sur le terme constant du numérateur": "inattention",
        "dérivée d’un produit prise pour u′v′": "der.produit-uv",
        "signe moins dans la dérivée d’un produit": "der.produit-uv",
      },
    },
    "der-composee": {
      capacites: ["maths-sexp 1.2.5", "maths-sexp 1.2.6", "maths-sm 1.3.2"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "facteur 2 oublié dans (√u)′": "der.racine-sans-2",
        "facteur intérieur u′ oublié": "der.composee-sans-u",
        "racine oubliée au dénominateur de (√u)′": "der.racine-sans-racine",
        "exposant non abaissé dans (uⁿ)′": "der.puissance-mal-derivee",
      },
    },
    "der-variations-signe": {
      capacites: ["maths-sexp 1.2.7", "maths-sexp 1.2.8", "maths-sexp 1.2.13", "maths-sm 1.3.3", "maths-sm 1.3.4", "maths-sm 1.3.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "décroissance confondue avec un signe négatif": "der.decroissance-negative",
        "signe de f confondu avec signe de f′": "der.signe-f-signe-fp",
        "monotonie conclue sur une réunion d’intervalles": "der.reunion-intervalles",
        "f′(a) = 0 pris pour un extremum sans changement de signe": "der.extremum-sans-signe",
        "signe du trinôme inversé": "der.trinome-inverse",
        "racines lues avec le signe opposé": "inattention",
      },
    },
    "der-graphique": {
      capacites: ["maths-sexp 1.2.9", "maths-sexp 1.2.10", "maths-sm 1.3.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "sens de l’inéquation graphique inversé": "der.ineq-inversee",
        "f(x) ≤ g(x) confondue avec f(x) ≤ 0": "der.ineq-confondue",
      },
    },
    "der-concavite-inflexion": {
      capacites: ["maths-sexp 1.2.13", "maths-sexp 1.2.22", "maths-sm 1.3.6", "maths-sm 1.3.16"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "convexe et concave inversés": "der.concavite-inversee",
        "f″(a) = 0 pris pour un point d’inflexion sans changement de signe": "der.inflexion-critere",
        "point hors du domaine pris pour un point d’inflexion": "der.inflexion-hors-domaine",
        "changement de signe de f″ non vu (inflexion manquée)": "der.inflexion-manquee",
      },
    },
    "der-branches-optim": {
      capacites: ["maths-sexp 1.2.12", "maths-sexp 1.2.22", "maths-sm 1.3.16"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "directions asymptotiques (Ox) et (Oy) inversées": "der.branches-ox-oy",
        "lim f(x)/x confondue avec lim f(x)": "der.fxs-et-f",
        "maximum placé au milieu sans dériver": "der.optim-milieu",
        "point critique pris pour un maximum sans étudier le signe de V′": "der.optim-milieu",
        "asymptote oblique conclue sans le second calcul": "der.oblique-sans-second",
        "lim f(x)/x infinie lue comme une pente": "der.oblique-pente-infinie",
      },
    },
  },
};
