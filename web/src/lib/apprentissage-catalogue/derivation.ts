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

const AVANT = [];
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
    "course,vite-pari,trace,moyenne,zoom-pari,zoom,taux-def,experience,taux-calc,tangente-eq,coin-pari,coin,anguleux,verticale,glisse,trace-lue,pente-lue,sav-test,aire,produit,quotient,composee-puiss,composee-racine,domaine-deriv,tableau,signe-monotonie,extremum-pari,rappel,reunion,signe-tableau,graphique-ineq,concavite,inflexion-piege,boite,optimisation,loin,branche-axes,oblique-pari,oblique-calc,berlin,berlin-calc,berlin-inflexion,berlin-reponse,bac,bac-calc,bac-2,bac-2-inflexion,bac-redige,q1,q2,q3,metier,fin",
  questions: {
    "vite-pari": { capacites: [], juste: null, options: [{ t: "avant les 40 mètres", e: "aucune" }, { t: "entre 40 et 80 mètres", e: "aucune" }, { t: "dans les 20 derniers mètres", e: "aucune" }] },
    moyenne: { capacites: AVANT, juste: 0, options: [{ t: "11,8 m/s", e: "aucune" }, { t: "9,1 m/s", e: "inattention" }, { t: "20,0 m/s", e: "inattention" }] },
    "zoom-pari": { capacites: [], juste: null, options: [{ t: "tombe vers zéro", e: "aucune" }, { t: "se fixe autour d’un nombre", e: "aucune" }, { t: "grandit de plus en plus", e: "aucune" }] },
    experience: { capacites: AVANT, juste: 0, options: [{ t: "de 4,9 s à 5,1 s", e: "aucune" }, { t: "de 0 s à 5 s", e: "aucune" }, { t: "à 5 s, sans durée", e: "aucune" }] },
    "taux-calc": { capacites: PT, juste: 0, options: [{ t: "7", e: "aucune" }, { t: "6", e: "der.valeur-et-derivee" }, { t: "7 + h", e: "inattention" }] },
    "tangente-eq": { capacites: PT_ET, juste: 0, options: [{ t: "y = 4x − 6", e: "aucune" }, { t: "y = 6x − 14", e: "der.valeur-et-derivee" }, { t: "y = 4x + 6", e: "der.tangente-sans-a" }] },
    "coin-pari": { capacites: [], juste: null, options: [{ t: "une droite, comme pour la course", e: "aucune" }, { t: "la même pointe, inchangée", e: "aucune" }, { t: "une pointe devenue arrondie", e: "aucune" }] },
    anguleux: { capacites: PT, juste: 0, options: [{ t: "deux demi-tangentes, de pentes −", e: "aucune" }, { t: "une seule tangente, horizontale", e: "der.continue-donc-derivable" }, { t: "une seule tangente, de pente 2 e", e: "der.continue-donc-derivable" }] },
    verticale: { capacites: PT_ET, juste: 0, options: [{ t: "une demi-tangente verticale en 0", e: "aucune" }, { t: "une asymptote verticale x = 0", e: "der.verticale-asymptote" }, { t: "une demi-tangente horizontale en", e: "der.pente-infinie-nulle" }] },
    "pente-lue": { capacites: PT_ET, juste: 0, options: [{ t: "−2", e: "aucune" }, { t: "5", e: "der.valeur-et-derivee" }, { t: "2", e: "inattention" }] },
    "sav-test": { capacites: DER, juste: 0, options: [{ t: "3x²", e: "aucune" }, { t: "x²", e: "der.puissance-mal-derivee" }, { t: "3x³", e: "der.puissance-mal-derivee" }] },
    produit: { capacites: DER, juste: 0, options: [{ t: "22", e: "aucune" }, { t: "8", e: "der.produit-uv" }, { t: "−18", e: "der.produit-uv" }] },
    quotient: { capacites: DER, juste: 0, options: [{ t: "−3 / (x − 2)²", e: "aucune" }, { t: "(2x − 1) / (x − 2)²", e: "der.quotient-signe" }, { t: "3 / (x − 2)²", e: "der.quotient-ordre" }] },
    "composee-puiss": { capacites: DER, juste: 0, options: [{ t: "12(3x − 1)³", e: "aucune" }, { t: "4(3x − 1)³", e: "der.composee-sans-u" }, { t: "12(3x − 1)⁴", e: "der.puissance-mal-derivee" }] },
    "composee-racine": { capacites: DER, juste: 0, options: [{ t: "1/2", e: "aucune" }, { t: "1/4", e: "der.composee-sans-u" }, { t: "1", e: "der.racine-sans-2" }] },
    "domaine-deriv": { capacites: DOM, juste: 0, options: [{ t: "]⁠−∞, 3[", e: "aucune" }, { t: "]⁠−∞, 3]", e: "der.domaine-confondu" }, { t: "]3, +∞[", e: "inattention" }] },
    "signe-monotonie": { capacites: VAR, juste: 0, options: [{ t: "[0, 2]", e: "aucune" }, { t: "]⁠−∞, 0]", e: "der.trinome-inverse" }, { t: "[2, +∞[", e: "der.trinome-inverse" }] },
    "extremum-pari": { capacites: [], juste: null, options: [{ t: "aucun extremum, elle continue de", e: "aucune" }, { t: "un minimum local, car la dérivée", e: "aucune" }, { t: "un maximum local, car la pente s", e: "aucune" }] },
    rappel: { capacites: DER, juste: 0, options: [{ t: "6(2x + 5)²", e: "aucune" }, { t: "3(2x + 5)²", e: "der.composee-sans-u" }, { t: "6(2x + 5)³", e: "der.puissance-mal-derivee" }] },
    reunion: { capacites: VAR, juste: 0, options: [{ t: "sur ]⁠−∞, 0[ et sur ]0, +∞[, cha", e: "aucune" }, { t: "sur ℝ* tout entier, puisque h′ y", e: "der.reunion-intervalles" }, { t: "seulement sur ]0, +∞[, là où x e", e: "inattention" }] },
    "signe-tableau": { capacites: SIG, juste: 0, options: [{ t: "f(x) reste supérieur ou égal à 1", e: "aucune" }, { t: "f(x) change de signe au point x", e: "der.signe-f-signe-fp" }, { t: "f(x) reste négatif sur l’interva", e: "der.decroissance-negative" }] },
    "graphique-ineq": { capacites: GR, juste: 0, options: [{ t: "[0, 3]", e: "aucune" }, { t: "[0, 2]", e: "der.ineq-confondue" }, { t: "]⁠−∞, 0] ∪ [3, +∞[", e: "der.ineq-inversee" }] },
    concavite: { capacites: INF, juste: 0, options: [{ t: "sur ]2, +∞[", e: "aucune" }, { t: "sur ]⁠−∞, 2[", e: "der.concavite-inversee" }, { t: "sur ]0, 4[", e: "der.inflexion-critere" }] },
    "inflexion-piege": { capacites: INF, juste: 0, options: [{ t: "convexe des deux côtés : pas d’i", e: "aucune" }, { t: "la concavité bascule : point d’i", e: "der.inflexion-critere" }, { t: "concave des deux côtés : pas d’i", e: "der.concavite-inversee" }] },
    optimisation: { capacites: OPT, juste: 0, options: [{ t: "3 cm", e: "aucune" }, { t: "9 cm", e: "der.extremum-sans-signe" }, { t: "4,5 cm", e: "der.optim-milieu" }] },
    "branche-axes": { capacites: BR, juste: 0, options: [{ t: "branche parabolique de direction", e: "aucune" }, { t: "branche parabolique de direction", e: "der.branches-ox-oy" }, { t: "asymptote horizontale d’équation", e: "der.fxs-et-f" }] },
    "oblique-pari": { capacites: [], juste: null, options: [{ t: "garde la pente 1 mais s’en écart", e: "aucune" }, { t: "se rapproche de y = x qui est as", e: "aucune" }, { t: "finit par couper y = x puis pass", e: "aucune" }] },
    "oblique-calc": { capacites: BR, juste: 0, options: [{ t: "]1, +∞[", e: "aucune" }, { t: "]⁠−∞, 1[", e: "der.ineq-inversee" }, { t: "]0, +∞[", e: "der.domaine-confondu" }] },
    "berlin-calc": { capacites: VAR, juste: 0, options: [{ t: "5 s", e: "aucune" }, { t: "6 s", e: "inattention" }, { t: "35 s", e: "inattention" }] },
    "berlin-inflexion": { capacites: INF, juste: 0, options: [{ t: "un point d’inflexion", e: "aucune" }, { t: "un maximum, elle aussi", e: "der.inflexion-critere" }, { t: "un point anguleux", e: "aucune" }] },
    bac: { capacites: PT, juste: 0, options: [{ t: "calculer la limite à gauche de (", e: "aucune" }, { t: "montrer que h est continue en 0,", e: "der.continue-donc-derivable" }, { t: "calculer la limite à gauche de (", e: "aucune" }] },
    "bac-calc": { capacites: PT, juste: 0, options: [{ t: "demi-tangente à gauche de pente", e: "aucune" }, { t: "tangente complète de pente 3 ; d", e: "aucune" }, { t: "demi-tangente à gauche de pente", e: "aucune" }] },
    "bac-2": { capacites: VAR, juste: 0, options: [{ t: "f′(x) ≤ 0 et s’annule seulement", e: "aucune" }, { t: "f′(2) = 0 et change de signe en", e: "der.extremum-sans-signe" }, { t: "f′(x) ≥ 0 car un carré est posit", e: "inattention" }] },
    "bac-2-inflexion": { capacites: INF, juste: 0, options: [{ t: "f″(x) = −2ex−2(ex−2 − 1), qui ch", e: "aucune" }, { t: "f″(x) = −2(ex−2 − 1), qui change", e: "der.composee-sans-u" }, { t: "f″(x) = 2ex−2(ex−2 − 1), qui cha", e: "inattention" }] },
    q1: { capacites: DER, juste: 0, options: [{ t: "il manque u′(x) = 2x : la dérivé", e: "aucune" }, { t: "aucune erreur : la formule donne", e: "der.composee-sans-u" }, { t: "l’exposant reste 3 : la dérivée", e: "der.puissance-mal-derivee" }] },
    q2: { capacites: VAR, juste: 0, options: [{ t: "faux : (x − 1)² ne change pas de", e: "aucune" }, { t: "juste : une pente nulle en 1 don", e: "der.extremum-sans-signe" }, { t: "incomplet : il fallait aussi vér", e: "der.inflexion-critere" }] },
    q3: { capacites: BR, juste: 0, options: [{ t: "second calcul requis : lim (f(x)", e: "aucune" }, { t: "aucune erreur : une limite finie", e: "der.oblique-sans-second" }, { t: "la limite vaut 2 : c’est une asy", e: "der.fxs-et-f" }] },
  },
  gabarits: {
    "der-point-tangente": {
      capacites: ["maths-sexp 1.2.5", "maths-sexp 1.2.22", "maths-sm 1.3.1", "maths-sm 1.3.16"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "valeur f(a) et nombre dérivé f′(a) confondus": "der.valeur-et-derivee",
        "terme du premier degré oublié en dérivant": "inattention",
        "asymptote verticale annoncée là où la fonction est définie": "aucune",
        "continuité prise pour une preuve de dérivabilité": "der.continue-donc-derivable",
        "facteur (x − a) oublié dans l’équation de la tangente": "der.tangente-sans-a",
        "demi-tangente verticale confondue avec une asymptote": "der.verticale-asymptote",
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
        "facteur intérieur u′ oublié": "der.composee-sans-u",
        "racine oubliée au dénominateur de (√u)′": "der.racine-sans-racine",
        "facteur 2 oublié dans (√u)′": "der.racine-sans-2",
        "exposant non abaissé dans (uⁿ)′": "der.puissance-mal-derivee",
      },
    },
    "der-variations-signe": {
      capacites: ["maths-sexp 1.2.7", "maths-sexp 1.2.8", "maths-sexp 1.2.13", "maths-sm 1.3.3", "maths-sm 1.3.4", "maths-sm 1.3.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "décroissance confondue avec un signe négatif": "der.decroissance-negative",
        "signe de f confondu avec signe de f′": "der.signe-f-signe-fp",
        "monotonie refusée là où f′ s’annule": "der.monotonie-refusee",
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
        "changement de signe de f″ non vu (inflexion manquée)": "der.inflexion-manquee",
        "point hors du domaine pris pour un point d’inflexion": "der.inflexion-hors-domaine",
      },
    },
    "der-branches-optim": {
      capacites: ["maths-sexp 1.2.12", "maths-sexp 1.2.22", "maths-sm 1.3.16"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "directions asymptotiques (Ox) et (Oy) inversées": "der.branches-ox-oy",
        "lim f(x)/x confondue avec lim f(x)": "der.fxs-et-f",
        "maximum placé au milieu sans dériver": "der.optim-milieu",
        "point critique pris pour un maximum sans étudier le signe de V′": "der.extremum-sans-signe",
        "asymptote oblique prise pour une branche parabolique": "aucune",
        "asymptote oblique conclue sans le second calcul": "der.oblique-sans-second",
        "lim f(x)/x infinie lue comme une pente": "der.oblique-pente-infinie",
      },
    },
  },
};
