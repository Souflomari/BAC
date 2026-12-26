/**
 * Catalogue d'apprentissage de la leçon `conditionnelles` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/conditionnelles-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/conditionnelles.js` (les libellés `erreur`,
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
const CON = ["maths-sexp 2.5.3", "maths-sm 2.3.3"];
const IND = ["maths-sexp 2.5.4", "maths-sm 2.3.4"];

export const CONDITIONNELLES: CatalogueLecon = {
  lecon: "conditionnelles",
  matiere: "maths",
  signature:
    "test,savoir,sachant,formule,sens,lire,retour,deux-temps,multiplier,arbre,bouts,totales,rebours,portes,rappel,rien-change,regle,produit,incompatibles,remise,bac-geste,bac-inter,bac-copie,bac-sachant,seul-branche,seul-b,seul-sachant,seul-inter,seul-court,seul-indep,copie,bac-redige,fin",
  questions: {
    test: { capacites: [], juste: null, options: [{ t: "Plus de 90 %", e: "aucune" }, { t: "Environ 50 %", e: "aucune" }, { t: "Environ 10 %", e: "aucune" }] },
    savoir: { capacites: PRO, juste: 0, options: [{ t: "4/10", e: "aucune" }, { t: "3/10", e: "cond.produit-suppose" }, { t: "7/10", e: "den.communs-mal-comptes" }] },
    sachant: { capacites: [], juste: null, options: [{ t: "5/10", e: "aucune" }, { t: "4/6", e: "aucune" }, { t: "4/10", e: "aucune" }] },
    formule: { capacites: CON, juste: 0, options: [{ t: "(4/10) / (6/10)", e: "aucune" }, { t: "(5/10) / (6/10)", e: "cond.barre-division" }, { t: "(4/10) / (5/10)", e: "cond.sens-echange" }] },
    sens: { capacites: CON, juste: 0, options: [{ t: "4/5", e: "aucune" }, { t: "4/6", e: "cond.sens-echange" }, { t: "6/10", e: "cond.univers-garde" }] },
    lire: { capacites: CON, juste: 0, options: [{ t: "p(T/I)", e: "aucune" }, { t: "p(I/T)", e: "cond.sens-echange" }, { t: "p(I ∩ T)", e: "cond.inter-sachant" }] },
    retour: { capacites: CON, juste: 0, options: [{ t: "1/10", e: "aucune" }, { t: "1/100", e: "cond.univers-garde" }, { t: "91/100", e: "aucune" }] },
    "deux-temps": { capacites: CON, juste: 0, options: [{ t: "2/4", e: "aucune" }, { t: "3/5", e: "cond.univers-garde" }, { t: "2/5", e: "inattention" }] },
    multiplier: { capacites: CON, juste: 0, options: [{ t: "3/10", e: "aucune" }, { t: "11/10", e: "cond.arbre-operations" }, { t: "2/4", e: "cond.inter-sachant" }] },
    bouts: { capacites: CON, juste: 0, options: [{ t: "6/10", e: "aucune" }, { t: "3/10", e: "den.cas-separes" }, { t: "5/8", e: "cond.depart-egal" }] },
    totales: { capacites: CON, juste: 0, options: [{ t: "1/3 × 3/4 + 2/3 × 1/4", e: "aucune" }, { t: "1/2 × 3/4 + 1/2 × 1/4", e: "cond.depart-egal" }, { t: "(1/3 + 3/4) × (2/3 + 1/4)", e: "cond.arbre-operations" }] },
    rebours: { capacites: CON, juste: 0, options: [{ t: "3/5", e: "aucune" }, { t: "3/4", e: "cond.sens-echange" }, { t: "1/3", e: "cond.univers-garde" }] },
    portes: { capacites: [], juste: null, options: [{ t: "Garder sa porte", e: "aucune" }, { t: "Changer de porte", e: "aucune" }, { t: "Peu importe, c’est pareil", e: "aucune" }] },
    rappel: { capacites: CON, juste: 0, options: [{ t: "3/5", e: "aucune" }, { t: "3/8", e: "cond.sens-echange" }, { t: "8/20", e: "cond.univers-garde" }] },
    "rien-change": { capacites: [], juste: null, options: [{ t: "Elle a augmenté", e: "aucune" }, { t: "Elle a diminué", e: "aucune" }, { t: "Elle n’a pas changé", e: "aucune" }] },
    regle: { capacites: IND, juste: 0, options: [{ t: "6/12 × 4/12", e: "aucune" }, { t: "6/12 × 2/12", e: "cond.inter-sachant" }, { t: "6/12 × 4/6", e: "aucune" }] },
    produit: { capacites: IND, juste: 0, options: [{ t: "Pas indépendants, car p(R ∩ N) ≠", e: "aucune" }, { t: "Indépendants, car p(R ∩ N) = p(R", e: "cond.produit-suppose" }, { t: "Pas indépendants, car p(R ∩ N) ≠", e: "cond.independants-incompatibles" }] },
    incompatibles: { capacites: [], juste: null, options: [{ t: "Indépendants : ils n’ont rien en", e: "aucune" }, { t: "Pas indépendants : l’un interdit", e: "aucune" }, { t: "Cela dépend du nombre de boules", e: "aucune" }] },
    remise: { capacites: IND, juste: 0, options: [{ t: "9/25", e: "aucune" }, { t: "3/10", e: "den.remise-confondue" }, { t: "9/20", e: "den.remise-confondue" }] },
    "bac-geste": { capacites: PRO, juste: 0, options: [{ t: "Traduire « A∩B » en français", e: "aucune" }, { t: "Multiplier p(A) par p(B)", e: "cond.produit-suppose" }, { t: "Regarder si A et B sont indépend", e: "aucune" }] },
    "bac-inter": { capacites: PRO, juste: 0, options: [{ t: "Une rouge portant 2, et une vert", e: "aucune" }, { t: "Une rouge au choix, et une verte", e: "aucune" }, { t: "Deux boules au choix portant 2", e: "aucune" }] },
    "bac-copie": { capacites: IND, juste: 0, options: [{ t: "39/121 ≠ 33/121 : A et B ne sont", e: "aucune" }, { t: "39/121 ≠ 33/121 : A et B sont in", e: "cond.independants-incompatibles" }, { t: "33/121 ≠ 0 : A et B ne sont pas", e: "cond.independants-incompatibles" }] },
    "bac-sachant": { capacites: CON, juste: 0, options: [{ t: "(3/11) / (6/11)", e: "aucune" }, { t: "(3/11) / (13/22)", e: "cond.sens-echange" }, { t: "(13/22) / (6/11)", e: "cond.barre-division" }] },
    "seul-branche": { capacites: CON, juste: 0, options: [{ t: "2/6", e: "aucune" }, { t: "2/5", e: "cond.univers-garde" }, { t: "3/6", e: "inattention" }] },
    "seul-b": { capacites: CON, juste: 0, options: [{ t: "3/6 × 2/6 + 1/6 × 3/6", e: "aucune" }, { t: "3/6 × 2/6 + 1/6 × 4/6", e: "inattention" }, { t: "3/6 × 2/6 + 1/6 × 3/5", e: "cond.univers-garde" }] },
    "seul-sachant": { capacites: CON, juste: 0, options: [{ t: "2/3", e: "aucune" }, { t: "1/3", e: "cond.sens-echange" }, { t: "1/6", e: "cond.inter-sachant" }] },
    "seul-inter": { capacites: MOD, juste: 0, options: [{ t: "30", e: "aucune" }, { t: "11", e: "den.choix-ajoutes" }, { t: "60", e: "den.ordre-mal-retire" }] },
    "seul-court": { capacites: CON, juste: 0, options: [{ t: "2/7", e: "aucune" }, { t: "5/8", e: "cond.sens-echange" }, { t: "3/22", e: "cond.inter-sachant" }] },
    "seul-indep": { capacites: IND, juste: 0, options: [{ t: "Pas indépendants, car p(A/B) ≠ p", e: "aucune" }, { t: "Pas indépendants, car p(A/B) ≠ p", e: "aucune" }, { t: "Indépendants, car p(A/B) ≠ 0", e: "cond.independants-incompatibles" }] },
    copie: { capacites: IND, juste: 0, options: [{ t: "Fausse : les deux nombres ne son", e: "aucune" }, { t: "Juste : l’écart est trop petit p", e: "cond.egalite-arrondie" }, { t: "Fausse : la probabilité de A∩B n", e: "cond.independants-incompatibles" }] },
  },
  gabarits: {
    "sachant-compter": {
      capacites: ["maths-sexp 2.5.3", "maths-sm 2.3.3", "maths-sexp 2.5.2", "maths-sm 2.3.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "« sachant » et « à la fois » confondus": "cond.inter-sachant",
        "les deux sens de « sachant » échangés": "cond.sens-echange",
        "l’information oubliée": "cond.univers-garde",
        "indépendance supposée": "cond.produit-suppose",
      },
    },
    "traduire": {
      capacites: ["maths-sexp 2.5.3", "maths-sm 2.3.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "les deux sens de « sachant » échangés": "cond.sens-echange",
        "« sachant » et « à la fois » confondus": "cond.inter-sachant",
        "opérations de l’arbre confondues": "cond.arbre-operations",
        "indépendance supposée": "cond.produit-suppose",
        "la barre lue comme une division": "cond.barre-division",
        "l’information oubliée": "cond.univers-garde",
      },
    },
    "arbre-deux-tirages": {
      capacites: ["maths-sexp 2.5.3", "maths-sm 2.3.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "l’information oubliée": "cond.univers-garde",
        "« sachant » et « à la fois » confondus": "cond.inter-sachant",
        "opérations de l’arbre confondues": "cond.arbre-operations",
        "un chemin oublié": "den.cas-separes",
        "départ cru à chances égales": "cond.depart-egal",
      },
    },
    "rebours": {
      capacites: ["maths-sexp 2.5.3", "maths-sm 2.3.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "un chemin oublié": "den.cas-separes",
        "les deux sens de « sachant » échangés": "cond.sens-echange",
        "« sachant » et « à la fois » confondus": "cond.inter-sachant",
        "l’information oubliée": "cond.univers-garde",
        "départ cru à chances égales": "cond.depart-egal",
        "opérations de l’arbre confondues": "cond.arbre-operations",
      },
    },
    "independance": {
      capacites: ["maths-sexp 2.5.4", "maths-sm 2.3.4", "maths-sexp 2.5.3", "maths-sm 2.3.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "opérations de l’arbre confondues": "cond.arbre-operations",
        "indépendance supposée": "cond.produit-suppose",
        "indépendants et incompatibles confondus": "cond.independants-incompatibles",
        "les deux sens de « sachant » échangés": "cond.sens-echange",
        "« sachant » et « à la fois » confondus": "cond.inter-sachant",
        "la barre lue comme une division": "cond.barre-division",
        "égalité jugée sur des arrondis": "cond.egalite-arrondie",
      },
    },
    "type-bac": {
      capacites: ["maths-sexp 2.5.2", "maths-sm 2.3.2", "maths-sexp 2.5.3", "maths-sm 2.3.3", "maths-sexp 2.5.4", "maths-sm 2.3.4"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "indépendance supposée": "cond.produit-suppose",
        "ordre compté à tort": "den.ordre-mal-retire",
        "« sachant » et « à la fois » confondus": "cond.inter-sachant",
        "indépendants et incompatibles confondus": "cond.independants-incompatibles",
        "les deux sens de « sachant » échangés": "cond.sens-echange",
        "la barre lue comme une division": "cond.barre-division",
        "l’information oubliée": "cond.univers-garde",
        "un chemin oublié": "den.cas-separes",
        "égalité jugée sur des arrondis": "cond.egalite-arrondie",
      },
    },
    "type-bac-sm": {
      capacites: ["maths-sm 2.3.3"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "l’information oubliée": "cond.univers-garde",
        "« sachant » et « à la fois » confondus": "cond.inter-sachant",
        "un chemin oublié": "den.cas-separes",
        "opérations de l’arbre confondues": "cond.arbre-operations",
        "les deux sens de « sachant » échangés": "cond.sens-echange",
      },
    },
  },
};
