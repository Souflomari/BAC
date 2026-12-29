/**
 * Catalogue d'apprentissage de la leçon `arithmetique-bezout` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/arithmetique-bezout-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/arithmetique-bezout.js` (les libellés `erreur`,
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

const DIV = ["maths-sm 2.1.8"];
const CON = ["maths-sm 2.1.7"];
const CHI = ["maths-sm 2.1.6"];
const EUC = ["maths-sm 2.1.3"];
const INV = ["maths-sm 2.1.3", "maths-sm 2.1.7"];
const GAU = ["maths-sm 2.1.8"];
const EQU = ["maths-sm 2.1.9"];
const PRV = ["maths-sm 2.1.6", "maths-sm 2.1.8"];

export const ARITHMETIQUE_BEZOUT: CatalogueLecon = {
  lecon: "arithmetique-bezout",
  matiere: "maths",
  signature:
    "tour,savoir,combi,reste-negatif,congru,operations,proprietes,puissance,simplifier,base,base-retour,base-calcul,base-produit,base-critere,pas,euclide-pourquoi,euclide,remonter,remonter-long,coefficient,bezout-un,portee,inverse,existe,resoudre,rappel,gauss-cas,gauss-preuve,raison,copie-fausse,pourquoi-deux,preuve-19,preuve-retour,existence,particuliere,soustraire,avant-gauss,generale,parametre,copie-echoue,reciproque,bac-geste,bac-u,bac-congruence,bac-equivalence,bac-systeme,bac-petit,bac-solutions,seul-soustraire,seul-gauss,seul-solutions,bac-redige,fin",
  questions: {
    tour: { capacites: [], juste: null, options: [{ t: "Deux fois, comme pour 19", e: "aucune" }, { t: "Un autre nombre de fois, toujour", e: "aucune" }, { t: "Un nombre de fois qui change à c", e: "aucune" }] },
    savoir: { capacites: DIV, juste: 0, options: [{ t: "3", e: "aucune" }, { t: "5", e: "ari.reste-mal-pris" }, { t: "11", e: "ari.reste-mal-pris" }] },
    combi: { capacites: DIV, juste: 0, options: [{ t: "3a − 5b", e: "aucune" }, { t: "3a − 5", e: "inattention" }, { t: "ab + 5", e: "inattention" }] },
    congru: { capacites: CON, juste: 0, options: [{ t: "C’est un multiple de 5", e: "aucune" }, { t: "C’est un nombre inférieur à 5", e: "aucune" }, { t: "C’est 0, comme pour les restes", e: "aucune" }] },
    operations: { capacites: CON, juste: 0, options: [{ t: "0", e: "aucune" }, { t: "4", e: "ari.terme-non-reduit" }, { t: "1", e: "ari.terme-non-reduit" }] },
    proprietes: { capacites: CON, juste: 0, options: [{ t: "Ajouter et retirer ad", e: "aucune" }, { t: "Mettre a en facteur", e: "aucune" }, { t: "Mettre c au carré", e: "aucune" }] },
    puissance: { capacites: CON, juste: 0, options: [{ t: "−1", e: "aucune" }, { t: "1", e: "ari.puissance-mal-reduite" }, { t: "−37", e: "ari.puissance-mal-reduite" }] },
    simplifier: { capacites: CON, juste: 0, options: [{ t: "Deux", e: "aucune" }, { t: "Un seul", e: "ari.congruence-divisee" }, { t: "Trois", e: "inattention" }] },
    "base-critere": { capacites: CHI, juste: 0, options: [{ t: "2", e: "aucune" }, { t: "3", e: "ari.critere-autre-base" }, { t: "0", e: "ari.critere-autre-base" }] },
    pas: { capacites: [], juste: null, options: [{ t: "La case 1", e: "aucune" }, { t: "La case 2", e: "aucune" }, { t: "La case 4", e: "aucune" }] },
    "euclide-pourquoi": { capacites: EUC, juste: 0, options: [{ t: "24", e: "aucune" }, { t: "28", e: "aucune" }, { t: "2", e: "aucune" }] },
    remonter: { capacites: EUC, juste: 0, options: [{ t: "6 = 3 × 30 − 1 × 84", e: "aucune" }, { t: "6 = 3 × 84 − 1 × 30", e: "ari.euclide-mal-remonte" }, { t: "6 = −1 × 30 − 1 × 84", e: "ari.euclide-mal-remonte" }] },
    "remonter-long": { capacites: EUC, juste: 0, options: [{ t: "2 = 4 × 14 − 3 × 18", e: "aucune" }, { t: "2 = 1 × 14 − 3 × 18", e: "ari.euclide-mal-remonte" }, { t: "2 = −2 × 14 − 3 × 18", e: "ari.euclide-mal-remonte" }] },
    "bezout-un": { capacites: EUC, juste: 0, options: [{ t: "Leur seul diviseur positif commu", e: "aucune" }, { t: "Ce sont tous les deux des nombre", e: "ari.premier-pour-premiers-entre-eux" }, { t: "Ils ont 2 ou 3 pour diviseur com", e: "aucune" }] },
    portee: { capacites: EUC, juste: 0, options: [{ t: "1 ou 2", e: "aucune" }, { t: "2, forcément", e: "ari.bezout-portee" }, { t: "2 ou plus", e: "ari.bezout-portee" }] },
    existe: { capacites: INV, juste: 0, options: [{ t: "10", e: "aucune" }, { t: "7", e: "ari.premier-pour-premiers-entre-eux" }, { t: "9", e: "ari.inverse-mauvais-coefficient" }] },
    resoudre: { capacites: INV, juste: 0, options: [{ t: "5 × 7x ≡ 5 × 4 [17]", e: "aucune" }, { t: "5 × 7x ≡ 5 + 4 [17]", e: "inattention" }, { t: "7x ≡ 5 × 4 [17]", e: "inattention" }] },
    rappel: { capacites: INV, juste: 0, options: [{ t: "x ≡ 10 [18]", e: "aucune" }, { t: "x ≡ 5 [18]", e: "ari.inverse-mauvais-coefficient" }, { t: "x ≡ 12 [18]", e: "ari.inverse-mauvais-coefficient" }] },
    "gauss-cas": { capacites: GAU, juste: 0, options: [{ t: "12 divise 35c", e: "aucune" }, { t: "12 divise 8c", e: "ari.gauss-sans-hypothese" }, { t: "12 divise 9c", e: "ari.gauss-sans-hypothese" }] },
    "gauss-preuve": { capacites: GAU, juste: 0, options: [{ t: "acu + bcv = c", e: "aucune" }, { t: "acu + bcv = 1", e: "inattention" }, { t: "acu + bv = c", e: "inattention" }] },
    raison: { capacites: GAU, juste: 0, options: [{ t: "a divise bc, par hypothèse", e: "aucune" }, { t: "a divise b, d’après Bézout", e: "aucune" }, { t: "a divise v, par construction", e: "aucune" }] },
    "copie-fausse": { capacites: GAU, juste: 1, options: [{ t: "La ligne 2", e: "ari.gauss-sans-hypothese" }, { t: "La ligne 3", e: "aucune" }, { t: "La ligne 4", e: "aucune" }] },
    "preuve-19": { capacites: PRV, juste: 0, options: [{ t: "19 et 10 sont premiers entre eux", e: "aucune" }, { t: "19 est un nombre plus grand que", e: "ari.gauss-sans-hypothese" }, { t: "10 et q + 2r sont premiers entre", e: "ari.gauss-sans-hypothese" }] },
    "preuve-retour": { capacites: PRV, juste: 0, options: [{ t: "Que 19 divise q + 2r", e: "aucune" }, { t: "Que 19 divise 10q + r", e: "ari.conclusion-supposee" }, { t: "Que 19 divise q − 2r", e: "inattention" }] },
    existence: { capacites: EQU, juste: 0, options: [{ t: "Aucun", e: "aucune" }, { t: "Un seul", e: "ari.nombre-de-solutions" }, { t: "Une infinité", e: "ari.nombre-de-solutions" }] },
    particuliere: { capacites: EQU, juste: 0, options: [{ t: "(−2, 6)", e: "aucune" }, { t: "(−1, 3)", e: "ari.solution-generale-fausse" }, { t: "(−12, 36)", e: "ari.solution-generale-fausse" }] },
    soustraire: { capacites: EQU, juste: 0, options: [{ t: "Je les soustrais", e: "aucune" }, { t: "Je les additionne", e: "aucune" }, { t: "Je les multiplie", e: "aucune" }] },
    "avant-gauss": { capacites: EQU, juste: 0, options: [{ t: "J’utilise Gauss, après avoir tou", e: "aucune" }, { t: "J’utilise Gauss, et 30 divise x", e: "ari.gauss-sans-hypothese" }, { t: "J’utilise Gauss, et 84 divise 6", e: "ari.gauss-sans-hypothese" }] },
    generale: { capacites: EQU, juste: 0, options: [{ t: "5 divise x + 2", e: "aucune" }, { t: "14 divise x + 2", e: "ari.gauss-sans-hypothese" }, { t: "5 est égal à x + 2", e: "ari.nombre-de-solutions" }] },
    parametre: { capacites: EQU, juste: 0, options: [{ t: "y = 6 − 14k", e: "aucune" }, { t: "y = 6 + 14k", e: "ari.solution-generale-fausse" }, { t: "y = 6 − 5k", e: "ari.solution-generale-fausse" }] },
    reciproque: { capacites: EQU, juste: 0, options: [{ t: "84(−2 + 5k) + 30(6 − 14k) = 12", e: "aucune" }, { t: "84(−2 + 5k) + 30(6 − 14j) = 12", e: "ari.solution-generale-fausse" }, { t: "84 × (−2) + 30 × 6 + 0 × k = 12", e: "ari.nombre-de-solutions" }] },
    "bac-geste": { capacites: EUC, juste: 0, options: [{ t: "23 = 10 × 2 + 3", e: "aucune" }, { t: "23 = 10 × 3 − 7", e: "ari.reste-mal-pris" }, { t: "23 = 10 × 1 + 13", e: "ari.reste-mal-pris" }] },
    "bac-congruence": { capacites: CON, juste: 0, options: [{ t: "70 ≡ 1 [23]", e: "aucune" }, { t: "70 ≡ 0 [23]", e: "inattention" }, { t: "70 ≡ 7 [23]", e: "inattention" }] },
    "bac-equivalence": { capacites: PRV, juste: 0, options: [{ t: "La conclusion du premier sens", e: "aucune" }, { t: "L’hypothèse du premier sens", e: "ari.conclusion-supposee" }, { t: "Les deux phrases à la fois", e: "aucune" }] },
    "bac-systeme": { capacites: INV, juste: 0, options: [{ t: "Je multiplie les deux côtés par", e: "aucune" }, { t: "Je divise les deux côtés par 10", e: "ari.congruence-divisee" }, { t: "Je soustrais 10 des deux côtés", e: "aucune" }] },
    "bac-solutions": { capacites: CON, juste: 0, options: [{ t: "{162 + 230t / t ∈ ℕ}", e: "aucune" }, { t: "{162 + 23t / t ∈ ℕ}", e: "ari.solution-generale-fausse" }, { t: "{162 + 230t / t ∈ ℤ}", e: "inattention" }] },
    "seul-soustraire": { capacites: EQU, juste: 0, options: [{ t: "47(x − 11) = 43(y − 12)", e: "aucune" }, { t: "47(x − 11) = 43(12 − y)", e: "ari.solution-generale-fausse" }, { t: "47(x − 12) = 43(y − 11)", e: "inattention" }] },
    "seul-gauss": { capacites: EQU, juste: 0, options: [{ t: "43 ∧ 47 = 1", e: "aucune" }, { t: "43 < 47", e: "ari.gauss-sans-hypothese" }, { t: "47 − 43 = 4", e: "aucune" }] },
    "seul-solutions": { capacites: EQU, juste: 0, options: [{ t: "{(11 + 43k, 12 + 47k) / k ∈ ℤ}", e: "aucune" }, { t: "{(11 + 47k, 12 + 43k) / k ∈ ℤ}", e: "ari.solution-generale-fausse" }, { t: "{(11 + 43k, 12 − 47k) / k ∈ ℤ}", e: "ari.solution-generale-fausse" }] },
  },
  gabarits: {
    "reste": {
      capacites: ["maths-sm 2.1.7", "maths-sm 2.1.8"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "reste négatif": "ari.reste-mal-pris",
        "reste du nombre opposé": "ari.reste-mal-pris",
        "quotient pris pour le reste": "ari.reste-mal-pris",
        "un terme du calcul oublié": "ari.terme-non-reduit",
        "résultat non réduit": "inattention",
        "exposant pris pour un facteur ou parité oubliée": "ari.puissance-mal-reduite",
      },
    },
    "base": {
      capacites: ["maths-sm 2.1.4", "maths-sm 2.1.5"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "restes lus dans le mauvais ordre": "ari.ecriture-pour-nombre",
        "chiffres lus comme en base 10": "ari.ecriture-pour-nombre",
        "retenue faite à 10, comme en base 10": "ari.retenue-en-base",
        "retenue oubliée": "ari.retenue-en-base",
      },
    },
    "chiffres": {
      capacites: ["maths-sm 2.1.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "dernier chiffre pris pour le reste": "ari.critere-autre-base",
        "somme alternée au lieu de la somme": "ari.critere-autre-base",
        "chiffres lus comme en base 10": "ari.ecriture-pour-nombre",
        "résultat non réduit": "inattention",
        "critère d’une autre base": "ari.critere-autre-base",
      },
    },
    "euclide": {
      capacites: ["maths-sm 2.1.3"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "reste nul pris pour le PGCD": "ari.euclide-mal-remonte",
        "arrêt trop tôt dans Euclide": "ari.euclide-mal-remonte",
        "un diviseur commun pris pour le plus grand": "inattention",
        "signe perdu en remontant": "ari.euclide-mal-remonte",
        "coefficient de l’autre nombre donné": "ari.euclide-mal-remonte",
        "premier et premiers entre eux confondus": "ari.premier-pour-premiers-entre-eux",
        "portée de Bézout mal lue": "ari.bezout-portee",
      },
    },
    "inverse": {
      capacites: ["maths-sm 2.1.3", "maths-sm 2.1.7"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "reste du nombre opposé": "ari.reste-mal-pris",
        "coefficient de l’autre nombre pris pour inverse": "ari.inverse-mauvais-coefficient",
        "résultat non réduit": "inattention",
        "inverse donné à la place de la solution": "ari.inverse-mauvais-coefficient",
        "congruence divisée comme une égalité": "ari.congruence-divisee",
        "premier et premiers entre eux confondus": "ari.premier-pour-premiers-entre-eux",
        "inverse cherché sans vérifier le PGCD": "ari.inverse-mauvais-coefficient",
      },
    },
    "gauss": {
      capacites: ["maths-sm 2.1.8"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "Gauss sans son hypothèse": "ari.gauss-sans-hypothese",
        "taille prise pour une raison": "ari.gauss-sans-hypothese",
        "mauvaise paire de nombres premiers entre eux": "ari.gauss-sans-hypothese",
        "contre-exemple qui n’en est pas un": "aucune",
      },
    },
    "equation": {
      capacites: ["maths-sm 2.1.9"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "existence mal jugée": "ari.nombre-de-solutions",
        "une seule solution annoncée": "ari.nombre-de-solutions",
        "signe de l’équation oublié": "ari.solution-generale-fausse",
        "coefficients échangés": "ari.solution-generale-fausse",
        "solution négative gardée dans ℕ": "inattention",
        "PGCD oublié dans le pas": "ari.solution-generale-fausse",
        "pas la plus petite solution": "inattention",
      },
    },
    "type-bac": {
      capacites: ["maths-sm 2.1.3", "maths-sm 2.1.6", "maths-sm 2.1.7", "maths-sm 2.1.8"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "coefficient de l’autre nombre pris pour inverse": "ari.inverse-mauvais-coefficient",
        "reste du nombre opposé": "ari.reste-mal-pris",
        "résultat non réduit": "inattention",
        "mauvaise paire de nombres premiers entre eux": "ari.gauss-sans-hypothese",
        "taille prise pour une raison": "ari.gauss-sans-hypothese",
        "q donné à la place de x": "inattention",
        "reste oublié dans x": "inattention",
        "solution négative gardée dans ℕ": "inattention",
        "pas la plus petite solution": "inattention",
        "une seule des deux congruences respectée": "aucune",
      },
    },
  },
};
