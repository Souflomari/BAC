/**
 * Catalogue d'apprentissage de la leçon `primitives` (format v3)
 * et de ses 9 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/primitives-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/primitives.js` (les libellés `erreur`,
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

const DER = ["maths-sexp 1.2.16", "maths-sm 1.3.9"];
const USU = ["maths-sexp 1.2.14", "maths-sm 1.3.8"];
const COMP = ["maths-sexp 1.2.15", "maths-sm 1.3.8"];
const COND = ["maths-sexp 1.2.14", "maths-sexp 1.2.15", "maths-sm 1.3.8"];
const INT = ["maths-sexp 1.3.1", "maths-sm 1.4.1"];
const PRO = ["maths-sexp 1.3.2", "maths-sm 1.4.1"];
const AIRE = ["maths-sexp 1.3.3", "maths-sm 1.4.2", "maths-sexp 1.3.2", "maths-sm 1.4.1"];
const SM = ["maths-sm 1.3.8", "maths-sm 1.3.15", "maths-sm 1.3.7", "maths-sm 1.4.1"];

export const PRIMITIVES: CatalogueLecon = {
  lecon: "primitives",
  matiere: "maths",
  signature:
    "archimede-pari,archimede-curseur,sav-test,aire-borne,bande,primitive-nom,verifier,constante,famille-nom,condition,usuelles,inverse-carre,table-nom,uprime-un,formules-nom,uprime-u,uprime-eu,rappel,integrale-nom,constante-bornes,calcul,signe-integrale,linearite,produit,chasles,positivite,ordre,aire-ua,aire-signe,entre-courbes,moyenne,retour-segment,retour-large,bac,bac-calc,bac-2,bac-2-calc,bac-2-fin,bac-redige,sm-puissance,sm-arctan,q1,q2,q3,fin",
  questions: {
    "archimede-pari": { capacites: [], juste: null, options: [{ t: "un tiers de plus que le triangle", e: "aucune" }, { t: "la moitié de plus que le triangl", e: "aucune" }, { t: "le double du triangle", e: "aucune" }] },
    "sav-test": { capacites: DER, juste: 0, options: [{ t: "6x(x² + 1)²", e: "aucune" }, { t: "3(x² + 1)²", e: "inattention" }, { t: "6x(x² + 1)³", e: "inattention" }] },
    "aire-borne": { capacites: [], juste: null, options: [{ t: "est multipliée par 2", e: "aucune" }, { t: "est multipliée par 4", e: "aucune" }, { t: "est multipliée par 8", e: "aucune" }] },
    bande: { capacites: [], juste: 0, options: [{ t: "h × x²", e: "aucune" }, { t: "h × 2x", e: "prim.primitive-derivee" }, { t: "x²", e: "prim.bande-largeur" }] },
    verifier: { capacites: COMP, juste: 0, options: [{ t: "dériver H et retrouver h", e: "aucune" }, { t: "dériver h et retrouver H", e: "prim.primitive-derivee" }, { t: "comparer H et h en un point", e: "prim.verifier-point" }] },
    constante: { capacites: [], juste: null, options: [{ t: "une seule : x³/3", e: "aucune" }, { t: "une infinité : x³/3 + C", e: "aucune" }, { t: "une infinité : k · x³/3", e: "aucune" }] },
    condition: { capacites: COND, juste: 0, options: [{ t: "x² + x + 3", e: "aucune" }, { t: "x² + x + 5", e: "prim.condition-valeur-constante" }, { t: "x² + x + 2", e: "prim.f-pour-F" }] },
    usuelles: { capacites: USU, juste: 0, options: [{ t: "x⁵/5", e: "aucune" }, { t: "4x³", e: "prim.primitive-derivee" }, { t: "x⁵", e: "prim.exposant-seul" }] },
    "inverse-carre": { capacites: USU, juste: 0, options: [{ t: "−1/x", e: "aucune" }, { t: "ln(x²)", e: "prim.inverse-carre-ln" }, { t: "−2/x³", e: "prim.primitive-derivee" }] },
    "uprime-un": { capacites: COMP, juste: 0, options: [{ t: "(x² + 1)⁴/4", e: "aucune" }, { t: "x²(x² + 1)⁴/4", e: "prim.linearite-produit" }, { t: "6x(x² + 1)²", e: "prim.primitive-derivee" }] },
    "uprime-u": { capacites: COMP, juste: 0, options: [{ t: "ln(3 − x)", e: "aucune" }, { t: "ln(x − 3)", e: "prim.ln-valeur-absolue" }, { t: "−1/(x − 3)", e: "prim.u-sur-u-confondu" }] },
    "uprime-eu": { capacites: COMP, juste: 0, options: [{ t: "e^{x²}/2", e: "aucune" }, { t: "e^{x²}", e: "prim.facteur-non-ajuste" }, { t: "(x²/2) e^{x²}", e: "prim.linearite-produit" }] },
    rappel: { capacites: USU, juste: 0, options: [{ t: "x³ − x + 7", e: "aucune" }, { t: "3x² − 1", e: "prim.primitive-derivee" }, { t: "7x³ − 7x", e: "prim.facteur-primitive" }] },
    "integrale-nom": { capacites: INT, juste: 0, options: [{ t: "A(2) − A(1) = 7/3", e: "aucune" }, { t: "A(2) = 8/3", e: "prim.borne-oubliee" }, { t: "A(2 − 1) = A(1) = 1/3", e: "prim.aire-raccourci" }] },
    "constante-bornes": { capacites: INT, juste: 0, options: [{ t: "7/3", e: "aucune" }, { t: "13/3", e: "prim.constante-dans-integrale" }, { t: "19/3", e: "inattention" }] },
    calcul: { capacites: INT, juste: 0, options: [{ t: "4", e: "aucune" }, { t: "−4", e: "prim.bornes-inversees" }, { t: "2", e: "prim.f-pour-F" }] },
    "signe-integrale": { capacites: [], juste: null, options: [{ t: "positive", e: "aucune" }, { t: "négative", e: "aucune" }, { t: "nulle", e: "aucune" }] },
    linearite: { capacites: PRO, juste: 0, options: [{ t: "1", e: "aucune" }, { t: "−1", e: "prim.linearite-coefficient" }, { t: "−2", e: "prim.linearite-coefficient" }] },
    produit: { capacites: PRO, juste: 0, options: [{ t: "1/3", e: "aucune" }, { t: "1/4", e: "prim.linearite-produit" }, { t: "1", e: "inattention" }] },
    chasles: { capacites: PRO, juste: 0, options: [{ t: "7", e: "aucune" }, { t: "17", e: "prim.chasles-addition" }, { t: "−7", e: "prim.chasles-addition" }] },
    positivite: { capacites: PRO, juste: 0, options: [{ t: "négatif ou nul", e: "aucune" }, { t: "positif ou nul", e: "prim.ordre-bornes-oublie" }, { t: "nul", e: "prim.chasles-addition" }] },
    ordre: { capacites: PRO, juste: 0, options: [{ t: "∫₀¹ x³ dx ≤ 1/3, car x³ ≤ x² sur", e: "aucune" }, { t: "∫₀¹ x³ dx ≥ 1/3, car x³ ≥ x² sur", e: "prim.ordre-puissances-envers" }, { t: "∫₀¹ x³ dx = 1/6, car x³ = x² × x", e: "prim.linearite-produit" }] },
    "aire-ua": { capacites: AIRE, juste: 0, options: [{ t: "30 cm²", e: "aucune" }, { t: "10 cm²", e: "prim.unite-aire" }, { t: "25 cm²", e: "prim.unite-aire" }] },
    "aire-signe": { capacites: AIRE, juste: 0, options: [{ t: "2 unités d’aire", e: "aucune" }, { t: "2/3 unité d’aire", e: "prim.integrale-aire-signee" }, { t: "4/3 unité d’aire", e: "prim.aire-morceaux" }] },
    "entre-courbes": { capacites: AIRE, juste: 0, options: [{ t: "1/4 unité d’aire", e: "aucune" }, { t: "1/2 unité d’aire", e: "prim.aire-ordre-courbes" }, { t: "3/4 unité d’aire", e: "prim.aire-somme" }] },
    moyenne: { capacites: INT, juste: 0, options: [{ t: "3", e: "aucune" }, { t: "9", e: "prim.moyenne-sans-diviser" }, { t: "9/2", e: "prim.moyenne-bornes" }] },
    "retour-segment": { capacites: AIRE, juste: 0, options: [{ t: "aire du segment = ∫₀¹ (x − x²) d", e: "aucune" }, { t: "aire du segment = ∫₀¹ (x² − x) d", e: "prim.aire-ordre-courbes" }, { t: "aire du segment = ∫₀¹ (x + x²) d", e: "prim.aire-somme" }] },
    "retour-large": { capacites: [], juste: null, options: [{ t: "4/3 du triangle", e: "aucune" }, { t: "8/3 du triangle", e: "aucune" }, { t: "16/3 du triangle", e: "aucune" }] },
    bac: { capacites: AIRE, juste: 0, options: [{ t: "écrire l’aire ∫₀¹ (eˣ − x) dx, c", e: "aucune" }, { t: "écrire l’aire ∫₀¹ (x − eˣ) dx, c", e: "prim.aire-ordre-courbes" }, { t: "écrire l’aire ∫₀¹ eˣ dx, car la", e: "prim.aire-dessus-seul" }] },
    "bac-calc": { capacites: INT, juste: 0, options: [{ t: "A = (e¹ − 1/2) − (e⁰ − 0) = e −", e: "aucune" }, { t: "A = (e¹ − 1/2) − (0 − 0) = e − 1", e: "prim.valeur-mal-calculee" }, { t: "A = (e⁰ − 0) − (e¹ − 1/2) = 3/2", e: "prim.bornes-inversees" }] },
    "bac-2": { capacites: COMP, juste: 0, options: [{ t: "G′(x) = 1 × (−1 + (4/3)√x − ln x", e: "aucune" }, { t: "G′(x) = 1 × (2/(3√x) − 1/x) + x", e: "prim.produit-mal-derive" }, { t: "G′(x) = 1 × (−1 + (4/3)√x − ln x", e: "prim.produit-mal-derive" }] },
    "bac-2-calc": { capacites: INT, juste: 0, options: [{ t: "G(4) = 4(−1 + 8/3 − ln 4) = 20/3", e: "aucune" }, { t: "G(4) = 4(−1 + 16/3 − ln 4) = 52/", e: "prim.valeur-mal-calculee" }, { t: "G(4) = −1 + 8/3 − ln 4 = 5/3 − l", e: "prim.valeur-mal-calculee" }] },
    "bac-2-fin": { capacites: INT, juste: 0, options: [{ t: "∫₁⁴ g(x) dx = G(4) − G(1)", e: "aucune" }, { t: "∫₁⁴ g(x) dx = G(1) − G(4)", e: "prim.bornes-inversees" }, { t: "∫₁⁴ g(x) dx = G(4)", e: "prim.borne-oubliee" }] },
    "sm-puissance": { capacites: SM, juste: 0, options: [{ t: "(3/4) x^{4/3}", e: "aucune" }, { t: "(1/3) x^{−2/3}", e: "prim.primitive-derivee" }, { t: "3 x^{4/3}", e: "prim.puissance-reelle-division" }] },
    "sm-arctan": { capacites: SM, juste: 0, options: [{ t: "π/4", e: "aucune" }, { t: "ln 2", e: "prim.u-sur-u-force" }, { t: "1", e: "prim.arctan-lu-tangente" }] },
    q1: { capacites: AIRE, juste: 0, options: [{ t: "fausse : f ≤ 0 sur [0 ; 2], et l", e: "aucune" }, { t: "juste : l’aire du domaine est ég", e: "prim.integrale-aire-signee" }, { t: "fausse : l’intégrale vaut 2, c’e", e: "prim.bornes-inversees" }] },
    q2: { capacites: PRO, juste: 0, options: [{ t: "fausse : la linéarité ne s’appli", e: "aucune" }, { t: "juste : la copie applique la lin", e: "prim.linearite-produit" }, { t: "fausse : ∫₀¹ (x2 + 1) dx est mal", e: "inattention" }] },
    q3: { capacites: AIRE, juste: 0, options: [{ t: "fausse : 1 u.a. vaut 2 × 1 = 2 c", e: "aucune" }, { t: "juste : une intégrale donne dire", e: "prim.unite-aire" }, { t: "fausse : 1 u.a. vaut 2 + 1 = 3 c", e: "prim.unite-aire" }] },
  },
  gabarits: {
    "primitive-usuelle": {
      capacites: ["maths-sexp 1.2.14", "maths-sm 1.3.8"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "formule de xⁿ appliquée à eˣ": "prim.exposant-seul",
        "signe − ajouté à la primitive de eˣ": "aucune",
        "la dérivée de f écrite à la place d’une primitive": "prim.primitive-derivee",
        "facteur constant mal ajusté": "prim.facteur-non-ajuste",
        "la fonction recopiée comme primitive": "prim.fonction-recopiee",
        "primitive de cos ou de sin : facteur ou signe oublié": "prim.trigo-signe-facteur",
        "exposant monté sans diviser par n + 1": "prim.exposant-seul",
        "primitive de 1/x² prise pour un logarithme": "prim.inverse-carre-ln",
      },
    },
    "primitive-composee": {
      capacites: ["maths-sexp 1.2.15", "maths-sm 1.3.8"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "la fonction recopiée comme primitive": "prim.fonction-recopiee",
        "primitive calculée facteur par facteur": "prim.linearite-produit",
        "facteur constant mal ajusté": "prim.facteur-non-ajuste",
        "exposant monté sans diviser par n + 1": "prim.exposant-seul",
        "dérivée de la puissance écrite à la place de la primitive": "prim.primitive-derivee",
        "primitive de u′/u prise pour −1/u, ou de u′/u² pour un logarithme": "prim.u-sur-u-confondu",
        "ln(u′) écrit à la place de ln(u)": "prim.ln-de-u-prime",
        "primitive de cos ou de sin : facteur ou signe oublié": "prim.trigo-signe-facteur",
        "ln u écrit quand u est négatif sur l’intervalle": "prim.ln-valeur-absolue",
        "la dérivée de f écrite à la place d’une primitive": "prim.primitive-derivee",
      },
    },
    "verifier-primitive": {
      capacites: ["maths-sexp 1.2.15", "maths-sm 1.3.8"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "dérivée d’un produit mal écrite : signe − entre les deux termes": "prim.produit-mal-derive",
        "dérivée d’un produit mal écrite : u′ à la place de u dans le second terme": "prim.produit-mal-derive",
        "primitive vérifiée par des valeurs en un point": "prim.verifier-point",
        "primitive vérifiée en dérivant f au lieu de F": "prim.primitive-derivee",
      },
    },
    "primitive-condition": {
      capacites: ["maths-sexp 1.2.14", "maths-sexp 1.2.15", "maths-sm 1.3.8"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "constante prise égale à la valeur voulue : C = y₀": "prim.condition-valeur-constante",
        "constante oubliée : la primitive sans C": "prim.constante-oubliee",
        "f évaluée là où il faut F : C = y₀ − f(x₀)": "prim.f-pour-F",
      },
    },
    "integrale-calcul": {
      capacites: ["maths-sexp 1.3.1", "maths-sm 1.4.1"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "facteur constant mal ajusté": "prim.facteur-non-ajuste",
        "bornes inversées : F(a) − F(b)": "prim.bornes-inversees",
        "F(b) seul : F(a) oublié": "prim.borne-oubliee",
        "f évaluée aux bornes au lieu de F : f(b) − f(a)": "prim.f-pour-F",
        "F(b) + F(a) au lieu de F(b) − F(a)": "prim.bornes-inversees",
      },
    },
    "proprietes": {
      capacites: ["maths-sexp 1.3.2", "maths-sm 1.4.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "ordre appliqué sans vérifier a ≤ b": "prim.ordre-bornes-oublie",
        "ordre jugé inutilisable quand les bornes sont inversées": "prim.ordre-bornes-oublie",
        "coefficient de f oublié en déduisant ∫ g": "prim.linearite-coefficient",
        "signe de la soustraction inversé": "prim.linearite-coefficient",
        "intégrale d’un produit prise pour la somme des intégrales": "prim.linearite-produit",
        "intégrale d’un produit prise pour le produit des intégrales": "prim.linearite-produit",
        "Chasles : orientation des bornes inversée": "prim.chasles-addition",
        "Chasles lue comme une addition": "prim.chasles-addition",
        "coefficient mis sur toute la combinaison": "prim.linearite-coefficient",
        "coefficient ignoré dans une combinaison linéaire": "prim.linearite-coefficient",
        "positivité appliquée sans vérifier a ≤ b": "prim.ordre-bornes-oublie",
        "bornes inversées prises pour une intégrale nulle": "prim.chasles-addition",
        "positivité lue à l’envers": "aucune",
        "intégrale d’une fonction positive prise pour nulle": "prim.chasles-addition",
      },
    },
    "aire": {
      capacites: ["maths-sexp 1.3.3", "maths-sm 1.4.2", "maths-sexp 1.3.2", "maths-sm 1.4.1"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "somme des unités à la place du produit": "prim.unite-aire",
        "aire laissée en unités d’aire": "prim.unite-aire",
        "périmètre du rectangle unité pris pour son aire": "prim.unite-aire",
        "une seule unité de longueur utilisée": "prim.unite-aire",
        "morceau du domaine oublié": "prim.aire-morceaux",
        "valeur absolue de l’intégrale globale, sans découper": "prim.aire-morceaux",
        "Chasles lue comme une addition": "prim.chasles-addition",
        "intégrale signée prise pour l’aire": "prim.integrale-aire-signee",
        "aire entre deux courbes prise pour la somme des aires": "prim.aire-somme",
        "courbe du dessous oubliée": "prim.aire-dessus-seul",
        "borne inférieure remplacée par 0": "prim.borne-oubliee",
      },
    },
    "valeur-moyenne": {
      capacites: ["maths-sexp 1.3.1", "maths-sm 1.4.1"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "intégrale donnée sans diviser par b − a": "prim.moyenne-sans-diviser",
        "division par b + a au lieu de b − a": "prim.moyenne-sans-diviser",
        "moyenne de f(a) et f(b) prise pour la valeur moyenne": "prim.moyenne-bornes",
      },
    },
    "primitive-sm": {
      capacites: ["maths-sm 1.3.8", "maths-sm 1.3.15", "maths-sm 1.3.7", "maths-sm 1.4.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "division par r au lieu de r + 1": "prim.puissance-reelle-division",
        "exposant monté sans diviser par r + 1": "prim.exposant-seul",
        "arctan c lu comme c": "prim.arctan-lu-tangente",
        "logarithme forcé : ln(1 + x²) pour 1/(1 + x²)": "prim.u-sur-u-force",
        "autre angle usuel pris pour arctan c": "prim.arctan-lu-tangente",
      },
    },
  },
};
