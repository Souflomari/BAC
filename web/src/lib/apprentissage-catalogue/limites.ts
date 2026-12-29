/**
 * Catalogue d'apprentissage de la leçon `limites` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/limites-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/limites.js` (les libellés `erreur`,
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

const LIM = ["maths-sexp 1.2.1", "maths-sm 1.2.1"];
const LIM_ASY = ["maths-sexp 1.2.1", "maths-sm 1.2.1", "maths-sexp 1.2.22", "maths-sm 1.3.16"];

export const LIMITES: CatalogueLecon = {
  lecon: "limites",
  matiere: "maths",
  signature:
    "cuve,cuve-pari,cuve-curseur,sav-test,nom-limite,signe-zero,trois-formes,trois,fi-nom,dominant,quotient,berkeley,trou,factoriser,rappel,zero-zero,conjugue,gendarmes,composee,continu-pari,continu-def,recoller,droite,retour-cuve,bac,bac-calc,bac-2,bac-2-droite,bac-2-fin,bac-redige,q1,q2,q3,fin",
  questions: {
    cuve: { capacites: [], juste: 0, options: [{ t: "24 g/L", e: "aucune" }, { t: "120 g/L", e: "aucune" }, { t: "30 g/L", e: "aucune" }] },
    "cuve-pari": { capacites: [], juste: null, options: [{ t: "grandit sans fin, jour après jou", e: "aucune" }, { t: "approche une valeur sans l’attei", e: "aucune" }, { t: "atteint une valeur, puis s’y arr", e: "aucune" }] },
    "sav-test": { capacites: [], juste: 0, options: [{ t: "+∞", e: "aucune" }, { t: "0", e: "aucune" }, { t: "−∞", e: "limites.cote-ignore" }] },
    "signe-zero": { capacites: LIM_ASY, juste: 0, options: [{ t: "elle vaut −∞", e: "aucune" }, { t: "elle vaut +∞", e: "limites.cote-ignore" }, { t: "elle n’existe pas", e: "limites.determinee-jugee-indeterminee" }] },
    "trois-formes": { capacites: [], juste: null, options: [{ t: "tend vers 0", e: "aucune" }, { t: "tend vers +∞", e: "aucune" }, { t: "n’a pas de limite", e: "aucune" }] },
    "fi-nom": { capacites: [], juste: 0, options: [{ t: "0 × (+∞)", e: "aucune" }, { t: "3/0⁺", e: "limites.determinee-jugee-indeterminee" }, { t: "(+∞) + (+∞)", e: "limites.determinee-jugee-indeterminee" }] },
    dominant: { capacites: LIM_ASY, juste: 0, options: [{ t: "+∞", e: "aucune" }, { t: "−∞", e: "limites.infini-oppose" }, { t: "0", e: "limites.infini-moins-infini-nul" }] },
    quotient: { capacites: LIM_ASY, juste: 0, options: [{ t: "3", e: "aucune" }, { t: "1", e: "limites.forme-prise-pour-valeur" }, { t: "0", e: "limites.constantes-prises" }] },
    berkeley: { capacites: [], juste: null, options: [{ t: "s’approche d’un nombre", e: "aucune" }, { t: "s’approche de 0", e: "aucune" }, { t: "grandit sans fin", e: "aucune" }] },
    trou: { capacites: [], juste: null, options: [{ t: "s’approche d’un nombre non nul", e: "aucune" }, { t: "s’approche de zéro", e: "aucune" }, { t: "n’a pas de limite en 2", e: "aucune" }] },
    factoriser: { capacites: LIM, juste: 0, options: [{ t: "(x − 2)(x + 3)", e: "aucune" }, { t: "(x − 2)(x − 3)", e: "inattention" }, { t: "(x − 2)(x + 1)", e: "inattention" }] },
    rappel: { capacites: LIM_ASY, juste: 0, options: [{ t: "0", e: "aucune" }, { t: "5", e: "limites.degres-ignores" }, { t: "−7/3", e: "limites.constantes-prises" }] },
    "zero-zero": { capacites: LIM, juste: 0, options: [{ t: "−1/4", e: "aucune" }, { t: "−3/2", e: "limites.constantes-prises" }, { t: "1", e: "limites.dominant-en-un-point" }] },
    conjugue: { capacites: LIM, juste: 0, options: [{ t: "1/4", e: "aucune" }, { t: "1", e: "limites.conjugue-en-haut" }, { t: "1/2", e: "limites.conjugue-en-haut" }] },
    gendarmes: { capacites: LIM, juste: 0, options: [{ t: "f a une limite, donnée par celle", e: "aucune" }, { t: "f reste entre les deux bornes, s", e: "limites.encadrer-borner" }, { t: "on ne sait rien de f sans connaî", e: "limites.encadrer-borner" }] },
    composee: { capacites: LIM, juste: 0, options: [{ t: "3", e: "aucune" }, { t: "9", e: "aucune" }, { t: "+∞", e: "aucune" }] },
    "continu-pari": { capacites: LIM, juste: 0, options: [{ t: "elle vaut 4", e: "aucune" }, { t: "elle vaut 1", e: "limites.valeur-limite-confondues" }, { t: "elle n’existe pas", e: "limites.continuite-refusee" }] },
    recoller: { capacites: LIM, juste: 0, options: [{ t: "a = 6", e: "aucune" }, { t: "a = 7", e: "limites.parametre-limite-seule" }, { t: "a = 8", e: "limites.signe-deplace" }] },
    droite: { capacites: LIM, juste: 0, options: [{ t: "3/2", e: "aucune" }, { t: "0", e: "limites.forme-prise-pour-valeur" }, { t: "3", e: "aucune" }] },
    "retour-cuve": { capacites: LIM_ASY, juste: 0, options: [{ t: "30 − C(t) = 3 000/(10t + 100)", e: "aucune" }, { t: "30 − C(t) = 3 000/(10t − 100)", e: "limites.signe-deplace" }, { t: "30 − C(t) = 100/(10t + 100)", e: "inattention" }] },
    bac: { capacites: LIM, juste: 0, options: [{ t: "remplacer x par 0 pour lire la f", e: "aucune" }, { t: "conclure que la limite vaut 0", e: "limites.forme-prise-pour-valeur" }, { t: "mettre e2x en facteur en haut et", e: "limites.dominant-en-un-point" }] },
    "bac-calc": { capacites: LIM, juste: 0, options: [{ t: "e^{2x} − 4e^x + 3 = (e^x − 1)(e^", e: "aucune" }, { t: "e^{2x} − 4e^x + 3 = (e^x + 1)(e^", e: "inattention" }, { t: "e^{2x} − 4e^x + 3 = (e^x − 1)(e^", e: "inattention" }] },
    "bac-2": { capacites: LIM, juste: 0, options: [{ t: "h(0) = 0³ + 3 × 0 = 0", e: "aucune" }, { t: "h(0) = 2 × 0 × ln 0 − 0", e: "aucune" }, { t: "h(0) n’est pas défini", e: "limites.continuite-refusee" }] },
    "bac-2-droite": { capacites: LIM, juste: 0, options: [{ t: "lim h = lim f = 0 quand x → 0⁺,", e: "aucune" }, { t: "lim h = 0 × (−∞) quand x → 0⁺ :", e: "aucune" }, { t: "lim h = lim f = −∞ quand x → 0⁺,", e: "aucune" }] },
    "bac-2-fin": { capacites: LIM, juste: 0, options: [{ t: "h(0) = lim h à gauche = lim h à", e: "aucune" }, { t: "h change de formule en 0 : h n’e", e: "limites.continuite-refusee" }, { t: "h est continue seulement à gauch", e: "limites.laterales-oubliees" }] },
    q1: { capacites: LIM_ASY, juste: 0, options: [{ t: "« ∞ − ∞ » n’est pas 0 : x³ l’emp", e: "aucune" }, { t: "aucune erreur : deux infinis qui", e: "limites.infini-moins-infini-nul" }, { t: "la limite est −∞ : le coefficien", e: "aucune" }] },
    q2: { capacites: LIM, juste: 0, options: [{ t: "la limite vaut 4, pas f(1) : f n", e: "aucune" }, { t: "aucune erreur : la limite en 1 e", e: "limites.valeur-limite-confondues" }, { t: "la limite n’existe pas : en 1, c", e: "limites.forme-prise-pour-valeur" }] },
    q3: { capacites: LIM_ASY, juste: 0, options: [{ t: "l’asymptote est verticale : c’es", e: "aucune" }, { t: "aucune erreur : une limite infin", e: "limites.asymptote-mal-ecrite" }, { t: "il faut aussi la limite en +∞ po", e: "limites.asymptote-mal-ecrite" }] },
  },
  gabarits: {
    "lim-infini": {
      capacites: ["maths-sexp 1.2.1", "maths-sm 1.2.1", "maths-sexp 1.2.22", "maths-sm 1.3.16"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "forme indéterminée prise pour une absence de limite": "limites.indeterminee-sans-limite",
        "« ∞ − ∞ » prise pour 0": "limites.infini-moins-infini-nul",
        "l’infini opposé": "limites.infini-oppose",
        "quotient des coefficients de tête, degrés ignorés": "limites.degres-ignores",
        "quotient des termes constants": "limites.constantes-prises",
        "asymptote refusée : limite jugée inexistante": "limites.indeterminee-sans-limite",
        "asymptote verticale écrite pour une limite finie": "limites.asymptote-mal-ecrite",
        "limite finie sans asymptote horizontale": "limites.asymptote-mal-ecrite",
        "« ∞/∞ » prise pour 1": "limites.forme-prise-pour-valeur",
      },
    },
    "lim-zero-zero": {
      capacites: ["maths-sexp 1.2.1", "maths-sm 1.2.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "conjugué multiplié en haut seulement": "limites.conjugue-en-haut",
        "« 0/0 » prise pour 0": "limites.forme-prise-pour-valeur",
        "terme constant du conjugué perdu": "limites.conjugue-en-haut",
        "terme dominant appliqué en un point fini": "limites.dominant-en-un-point",
        "quotient des termes constants appliqué en un point": "limites.constantes-prises",
      },
    },
    "lim-signe-asymptote": {
      capacites: ["maths-sexp 1.2.1", "maths-sm 1.2.1", "maths-sexp 1.2.22", "maths-sm 1.3.16"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "signe du côté ignoré": "limites.cote-ignore",
        "forme déterminée jugée indéterminée": "limites.determinee-jugee-indeterminee",
        "asymptote verticale écrite y = a": "limites.asymptote-mal-ecrite",
        "asymptote verticale refusée : limite jugée inexistante": "limites.determinee-jugee-indeterminee",
        "asymptote verticale refusée : limites différentes de chaque côté": "limites.asymptote-mal-ecrite",
        "asymptote horizontale écrite x = α": "limites.asymptote-mal-ecrite",
        "asymptote horizontale écrite y = a": "limites.asymptote-mal-ecrite",
      },
    },
    "continuite-morceaux": {
      capacites: ["maths-sexp 1.2.1", "maths-sm 1.2.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "paramètre égalé à la limite d’un seul morceau": "limites.parametre-limite-seule",
        "une seule limite latérale vérifiée": "limites.laterales-oubliees",
        "signe perdu en déplaçant un terme": "limites.signe-deplace",
      },
    },
    "continuite-droite": {
      capacites: ["maths-sexp 1.2.1", "maths-sm 1.2.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "« 0/0 » prise pour 0": "limites.forme-prise-pour-valeur",
        "simplification incomplète": "inattention",
        "formule différente prise pour une rupture": "limites.continuite-refusee",
        "forme indéterminée prise pour une absence de limite": "limites.indeterminee-sans-limite",
        "valeur donnée prise pour la limite": "limites.valeur-limite-confondues",
        "existence de la limite prise pour la continuité": "limites.valeur-limite-confondues",
      },
    },
    "encadrement": {
      capacites: ["maths-sexp 1.2.1", "maths-sm 1.2.1"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "encadrer pris pour borner": "limites.encadrer-borner",
        "la formule de f jugée nécessaire": "limites.encadrer-borner",
        "limite de la borne mal calculée": "inattention",
        "la limite d’une seule borne retenue": "limites.bornes-differentes",
      },
    },
    "probleme-limites": {
      capacites: ["maths-sexp 1.2.1", "maths-sm 1.2.1", "maths-sexp 1.2.22", "maths-sm 1.3.16"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "« ∞/∞ » prise pour 1": "limites.forme-prise-pour-valeur",
        "asymptote verticale écrite pour une limite finie": "limites.asymptote-mal-ecrite",
        "limite finie sans asymptote horizontale": "limites.asymptote-mal-ecrite",
        "« 0/0 » prise pour 0": "limites.forme-prise-pour-valeur",
        "terme dominant appliqué en un point fini": "limites.dominant-en-un-point",
        "valeur et limite confondues": "limites.valeur-limite-confondues",
        "formule différente prise pour une rupture": "limites.continuite-refusee",
        "côtés de la continuité inversés": "limites.laterales-oubliees",
        "quotient des termes constants": "limites.constantes-prises",
        "paramètre égalé à la limite d’un seul morceau": "limites.parametre-limite-seule",
        "signe perdu en déplaçant un terme": "limites.signe-deplace",
        "une seule limite latérale vérifiée": "limites.laterales-oubliees",
      },
    },
    "continuite-encadrement": {
      capacites: ["maths-sexp 1.2.1", "maths-sm 1.2.1"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "signe perdu en déplaçant un terme": "limites.signe-deplace",
        "la formule de f jugée nécessaire": "limites.encadrer-borner",
        "paramètre égalé à la limite d’un seul morceau": "limites.parametre-limite-seule",
        "une seule limite latérale vérifiée": "limites.laterales-oubliees",
      },
    },
  },
};
