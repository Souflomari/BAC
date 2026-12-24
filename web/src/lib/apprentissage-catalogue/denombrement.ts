/**
 * Catalogue d'apprentissage de la leçon `denombrement` (format v3)
 * et de ses 6 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/denombrement-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/denombrement.js` (les libellés `erreur`,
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

const MOD = ["maths-sexp 2.5.1", "maths-sm 2.3.1"];
const PRO = ["maths-sexp 2.5.2", "maths-sm 2.3.2"];

export const DENOMBREMENT: CatalogueLecon = {
  lecon: "denombrement",
  matiere: "maths",
  signature:
    "savoir,pompons,remise,sans-remise,ordre,simultane,puissance,trois-fils,paquets,diviser,retour,symetrie,tous,proba,deux-comptes,et,ou,rappel,traduire,contraire,au-moins,inter,reunion,places,somme,bac-geste,bac-copie,bac-b,bac-c,seul-total,seul-a,seul-b,seul-c,double,fin",
  questions: {
    savoir: { capacites: PRO, juste: 0, options: [{ t: "2/5", e: "aucune" }, { t: "1/2", e: "den.couleurs-egales" }, { t: "2/3", e: "aucune" }] },
    pompons: { capacites: [], juste: null, options: [{ t: "30", e: "aucune" }, { t: "120", e: "aucune" }, { t: "720", e: "aucune" }] },
    remise: { capacites: MOD, juste: 0, options: [{ t: "25", e: "aucune" }, { t: "10", e: "den.choix-ajoutes" }, { t: "9", e: "den.choix-ajoutes" }] },
    "sans-remise": { capacites: MOD, juste: 0, options: [{ t: "20", e: "aucune" }, { t: "25", e: "den.remise-confondue" }, { t: "24", e: "inattention" }] },
    ordre: { capacites: [], juste: null, options: [{ t: "20", e: "aucune" }, { t: "10", e: "aucune" }, { t: "15", e: "aucune" }] },
    simultane: { capacites: MOD, juste: 0, options: [{ t: "La grille repliée", e: "aucune" }, { t: "La grille sans diagonale", e: "den.ordre-mal-retire" }, { t: "La grille pleine", e: "den.remise-confondue" }] },
    puissance: { capacites: MOD, juste: 0, options: [{ t: "125", e: "aucune" }, { t: "243", e: "inattention" }, { t: "15", e: "den.choix-ajoutes" }] },
    "trois-fils": { capacites: MOD, juste: 0, options: [{ t: "60", e: "aucune" }, { t: "23", e: "den.choix-ajoutes" }, { t: "100", e: "den.remise-confondue" }] },
    paquets: { capacites: [], juste: null, options: [{ t: "2 listes", e: "aucune" }, { t: "3 listes", e: "aucune" }, { t: "6 listes", e: "aucune" }] },
    diviser: { capacites: MOD, juste: 0, options: [{ t: "60/6", e: "aucune" }, { t: "60/2", e: "den.ordre-mal-retire" }, { t: "60/3", e: "den.ordre-mal-retire" }] },
    retour: { capacites: MOD, juste: 0, options: [{ t: "(10 × 9 × 8)/6", e: "aucune" }, { t: "10 × 9 × 8", e: "den.ordre-mal-retire" }, { t: "(10 × 9 × 8)/3", e: "den.ordre-mal-retire" }] },
    symetrie: { capacites: MOD, juste: 0, options: [{ t: "45", e: "aucune" }, { t: "90", e: "den.ordre-mal-retire" }, { t: "80", e: "inattention" }] },
    tous: { capacites: MOD, juste: 0, options: [{ t: "1", e: "aucune" }, { t: "7", e: "aucune" }, { t: "5 040", e: "den.ordre-mal-retire" }] },
    proba: { capacites: PRO, juste: 0, options: [{ t: "3/10", e: "aucune" }, { t: "1/3", e: "den.couleurs-egales" }, { t: "3/5", e: "aucune" }] },
    "deux-comptes": { capacites: PRO, juste: 0, options: [{ t: "Celle de Yassine", e: "aucune" }, { t: "Celle de Salma", e: "den.haut-bas-differents" }, { t: "Celle d’Amine", e: "den.haut-bas-differents" }] },
    et: { capacites: MOD, juste: 0, options: [{ t: "6", e: "aucune" }, { t: "5", e: "den.choix-ajoutes" }, { t: "1", e: "den.couleurs-egales" }] },
    ou: { capacites: PRO, juste: 0, options: [{ t: "(3 + 1)/10", e: "aucune" }, { t: "(3 × 1)/10", e: "den.cas-separes" }, { t: "(3 + 2)/10", e: "den.cas-separes" }] },
    rappel: { capacites: MOD, juste: 0, options: [{ t: "210", e: "aucune" }, { t: "35", e: "den.ordre-mal-retire" }, { t: "343", e: "den.remise-confondue" }] },
    contraire: { capacites: PRO, juste: 0, options: [{ t: "Aucune rouge", e: "aucune" }, { t: "Une seule rouge", e: "den.contraire-mal-pris" }, { t: "Trois rouges", e: "den.contraire-mal-pris" }] },
    "au-moins": { capacites: PRO, juste: 0, options: [{ t: "1 − 1/10", e: "aucune" }, { t: "1 − 3/10", e: "den.contraire-mal-pris" }, { t: "1 − 6/10", e: "den.contraire-mal-pris" }] },
    inter: { capacites: PRO, juste: 0, options: [{ t: "2", e: "aucune" }, { t: "35", e: "den.communs-mal-comptes" }, { t: "1", e: "inattention" }] },
    reunion: { capacites: PRO, juste: 0, options: [{ t: "33", e: "aucune" }, { t: "35", e: "den.communs-mal-comptes" }, { t: "31", e: "den.communs-mal-comptes" }] },
    places: { capacites: MOD, juste: 0, options: [{ t: "48", e: "aucune" }, { t: "16", e: "den.places-oubliees" }, { t: "96", e: "den.places-oubliees" }] },
    somme: { capacites: MOD, juste: 0, options: [{ t: "5", e: "aucune" }, { t: "4", e: "inattention" }, { t: "2", e: "den.couleurs-egales" }] },
    "bac-geste": { capacites: PRO, juste: 0, options: [{ t: "Compter tous les tirages de troi", e: "aucune" }, { t: "Calculer directement la première", e: "aucune" }, { t: "Donner une chance sur trois à ch", e: "den.couleurs-egales" }] },
    "bac-copie": { capacites: PRO, juste: 0, options: [{ t: "Card A = C(3,3)", e: "aucune" }, { t: "Card A = C(3,1)", e: "aucune" }, { t: "Card A = A(3,3)", e: "den.haut-bas-differents" }] },
    "bac-b": { capacites: PRO, juste: 0, options: [{ t: "C(3,3) + C(6,3)", e: "aucune" }, { t: "C(3,3) × C(6,3)", e: "den.cas-separes" }, { t: "C(3,3) + C(6,3) + C(1,1)", e: "aucune" }] },
    "bac-c": { capacites: PRO, juste: 0, options: [{ t: "Compter les tirages de trois cou", e: "aucune" }, { t: "Compter les tirages d’exactement", e: "aucune" }, { t: "Compter les tirages de trois bou", e: "den.contraire-mal-pris" }] },
    "seul-total": { capacites: MOD, juste: 0, options: [{ t: "L’ordre compte, et une boule tir", e: "aucune" }, { t: "L’ordre compte, et une boule tir", e: "den.remise-confondue" }, { t: "L’ordre ne compte pas, et aucune", e: "den.ordre-mal-retire" }] },
    "seul-a": { capacites: PRO, juste: 0, options: [{ t: "1/14", e: "aucune" }, { t: "1/84", e: "den.haut-bas-differents" }, { t: "4/21", e: "den.remise-confondue" }] },
    "seul-b": { capacites: PRO, juste: 0, options: [{ t: "(A(4,3) + A(3,3))/336", e: "aucune" }, { t: "(C(4,3) + C(3,3))/336", e: "den.haut-bas-differents" }, { t: "(A(4,3) × A(3,3))/336", e: "den.cas-separes" }] },
    "seul-c": { capacites: PRO, juste: 0, options: [{ t: "51/56", e: "aucune" }, { t: "5/56", e: "den.contraire-mal-pris" }, { t: "13/14", e: "den.contraire-mal-pris" }] },
    double: { capacites: PRO, juste: 0, options: [{ t: "Fausse : les trios de rouges y s", e: "aucune" }, { t: "Fausse : les trios de rouges n’y", e: "aucune" }, { t: "Juste : chaque tirage voulu y es", e: "den.compte-double" }] },
  },
  gabarits: {
    "quel-modele": {
      capacites: ["maths-sexp 2.5.1", "maths-sm 2.3.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "avec et sans remise confondus": "den.remise-confondue",
        "ordre oublié": "den.ordre-mal-retire",
        "choix qui se suivent ajoutés": "den.choix-ajoutes",
        "base et exposant échangés": "inattention",
        "ordre compté à tort": "den.ordre-mal-retire",
        "division par p au lieu de p!": "den.ordre-mal-retire",
      },
    },
    "combinaison": {
      capacites: ["maths-sexp 2.5.1", "maths-sm 2.3.1"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "ordre compté à tort": "den.ordre-mal-retire",
        "division par p au lieu de p!": "den.ordre-mal-retire",
        "p et n échangés ou décalés": "inattention",
        "zéro façon de ne rien prendre": "aucune",
      },
    },
    "deux-couleurs": {
      capacites: ["maths-sexp 2.5.1", "maths-sm 2.3.1", "maths-sexp 2.5.2", "maths-sm 2.3.2"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "un seul tirage au lieu de plusieurs": "aucune",
        "haut et bas comptés différemment": "den.haut-bas-differents",
        "cas séparés multipliés ou oubliés": "den.cas-separes",
        "couleurs prises pour des cas égaux": "den.couleurs-egales",
        "avec et sans remise confondus": "den.remise-confondue",
        "contraire mal pris": "den.contraire-mal-pris",
        "choix qui se suivent ajoutés": "den.choix-ajoutes",
        "places oubliées": "den.places-oubliees",
      },
    },
    "au-moins": {
      capacites: ["maths-sexp 2.5.1", "maths-sm 2.3.1", "maths-sexp 2.5.2", "maths-sm 2.3.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "contraire mal pris": "den.contraire-mal-pris",
        "places oubliées": "den.places-oubliees",
        "avec et sans remise confondus": "den.remise-confondue",
      },
    },
    "couleur-et-nombre": {
      capacites: ["maths-sexp 2.5.2", "maths-sm 2.3.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "cas séparés multipliés ou oubliés": "den.cas-separes",
        "ordre compté à tort": "den.ordre-mal-retire",
        "intersection mal lue": "den.communs-mal-comptes",
        "couleurs prises pour des cas égaux": "den.couleurs-egales",
        "tirages communs comptés deux fois": "den.communs-mal-comptes",
        "choix qui se suivent ajoutés": "den.choix-ajoutes",
      },
    },
    "type-bac": {
      capacites: ["maths-sexp 2.5.1", "maths-sm 2.3.1", "maths-sexp 2.5.2", "maths-sm 2.3.2"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "ordre compté à tort": "den.ordre-mal-retire",
        "division par p au lieu de p!": "den.ordre-mal-retire",
        "cas impossible gardé": "aucune",
        "cas séparés multipliés ou oubliés": "den.cas-separes",
        "haut et bas comptés différemment": "den.haut-bas-differents",
        "même tirage compté plusieurs fois": "den.compte-double",
        "choix qui se suivent ajoutés": "den.choix-ajoutes",
        "contraire mal pris": "den.contraire-mal-pris",
      },
    },
  },
};
