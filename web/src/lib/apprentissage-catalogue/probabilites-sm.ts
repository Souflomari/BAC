/**
 * Catalogue d'apprentissage de la leçon `probabilites-sm` (format v3)
 * et de ses 5 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/probabilites-sm-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/probabilites-sm.js` (les libellés `erreur`,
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

const CPT = ["maths-sm 2.3.1"];
const LOI = ["maths-sm 2.3.5"];
const REP = ["maths-sm 2.3.6"];
const BIN = ["maths-sm 2.3.7"];

export const PROBABILITES_SM: CatalogueLecon = {
  lecon: "probabilites-sm",
  matiere: "maths",
  signature:
    "enigme,savoir,au-plus,glisser,saut,cote,crochets,crochets-2,representer,lire,difference,rappel,n-boules,bloc,ordre,rang,bac-carres,bac-variance,bac-f,freq-valeurs,freq-moitie,freq-neuf,seul-suite,seul-ordre,seul-valeurs,seul-traduire,seul-rang,bac-redige,enigme-fin,fin",
  questions: {
    enigme: { capacites: [], juste: null, options: [{ t: "5 tirages", e: "aucune" }, { t: "7 tirages", e: "aucune" }, { t: "9 tirages", e: "aucune" }] },
    savoir: { capacites: LOI, juste: 0, options: [{ t: "4/10", e: "aucune" }, { t: "3/10", e: "ps.repartition-egalite" }, { t: "9/10", e: "va.evenement-mal-traduit" }] },
    "au-plus": { capacites: [], juste: null, options: [{ t: "Il monte peu à peu", e: "aucune" }, { t: "Il reste égal, puis saute", e: "aucune" }, { t: "Il retombe à 0, puis saute", e: "aucune" }] },
    cote: { capacites: REP, juste: 0, options: [{ t: "Le point du haut", e: "aucune" }, { t: "Le point du bas", e: "ps.saut-mauvais-cote" }, { t: "Les deux points", e: "aucune" }] },
    crochets: { capacites: REP, juste: 0, options: [{ t: "0 ≤ x", e: "aucune" }, { t: "0", e: "ps.saut-mauvais-cote" }, { t: "0 ≤ x ≤ 1", e: "ps.saut-mauvais-cote" }] },
    "crochets-2": { capacites: REP, juste: 0, options: [{ t: "F(x) = 7/10 si 1 ≤ x", e: "aucune" }, { t: "F(x) = 6/10 si 1 ≤ x", e: "ps.marche-hauteur" }, { t: "F(x) = 7/10 si 1 ≤ x ≤ 2", e: "ps.saut-mauvais-cote" }] },
    difference: { capacites: REP, juste: 0, options: [{ t: "F(4) − F(1)", e: "aucune" }, { t: "F(4) − F(3)", e: "ps.borne-mal-traduite" }, { t: "F(3) − F(1)", e: "ps.borne-mal-traduite" }] },
    rappel: { capacites: REP, juste: 0, options: [{ t: "0,8", e: "aucune" }, { t: "0,3", e: "ps.saut-mauvais-cote" }, { t: "0,5", e: "ps.marche-hauteur" }] },
    "n-boules": { capacites: CPT, juste: 0, options: [{ t: "n(n−1) / ((n+2)(n+1))", e: "aucune" }, { t: "n(n−1) / ((n+2)(n+2))", e: "cond.univers-garde" }, { t: "n × n / ((n+2)(n+2))", e: "cond.univers-garde" }] },
    "bac-variance": { capacites: LOI, juste: 0, options: [{ t: "52/33 − (13/11)²", e: "aucune" }, { t: "52/33 − 13/11", e: "va.carre-mal-place" }, { t: "(13/11)² − 52/33", e: "va.carre-mal-place" }] },
    "freq-valeurs": { capacites: BIN, juste: 0, options: [{ t: "0 ; 1/10 ; 2/10 ; … ; 9/10 ; 1", e: "aucune" }, { t: "0 ; 1 ; 2 ; … ; 9 ; 10", e: "ps.frequence-nombre" }, { t: "1/10 ; 2/10 ; … ; 9/10 ; 1", e: "va.valeurs-mal-listees" }] },
    "seul-suite": { capacites: CPT, juste: 0, options: [{ t: "(n−2)!", e: "aucune" }, { t: "(n−3)!", e: "ps.bloc-ordre" }, { t: "3! (n−2)!", e: "ps.bloc-ordre" }] },
    "seul-valeurs": { capacites: LOI, juste: 0, options: [{ t: "Les entiers de 3 à n", e: "aucune" }, { t: "Les entiers de 1 à n", e: "va.valeurs-mal-listees" }, { t: "Les entiers de 0 à 3", e: "va.valeurs-mal-listees" }] },
    "seul-traduire": { capacites: LOI, juste: 0, options: [{ t: "La dernière des trois sort au ti", e: "aucune" }, { t: "La dernière des trois sort au ti", e: "ps.repartition-egalite" }, { t: "La dernière des trois sort avant", e: "aucune" }] },
    "seul-rang": { capacites: LOI, juste: 0, options: [{ t: "C(k−1,2)", e: "aucune" }, { t: "C(k,3)", e: "ps.repartition-egalite" }, { t: "C(k−1,3)", e: "aucune" }] },
  },
  gabarits: {
    "repartition": {
      capacites: ["maths-sm 2.3.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "F(x) prise pour p(X = x)": "ps.repartition-egalite",
        "le saut compté du mauvais côté": "ps.saut-mauvais-cote",
        "F tracée en pente": "ps.repartition-continue",
        "la marche et la hauteur confondues": "ps.marche-hauteur",
      },
    },
    "escalier-loi": {
      capacites: ["maths-sm 2.3.6", "maths-sm 2.3.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "la marche et la hauteur confondues": "ps.marche-hauteur",
        "une borne mal traduite": "ps.borne-mal-traduite",
      },
    },
    "avec-n": {
      capacites: ["maths-sm 2.3.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "un bloc mal compté": "ps.bloc-ordre",
        "l’ordre des boules mal compté": "ps.bloc-ordre",
        "la boule sortie, oubliée": "cond.univers-garde",
      },
    },
    "derniere-boule": {
      capacites: ["maths-sm 2.3.1", "maths-sm 2.3.5", "maths-sm 2.3.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "une valeur oubliée, ou de trop": "va.valeurs-mal-listees",
        "le rang de la dernière boule mal traduit": "ps.repartition-egalite",
        "des valeurs crues également probables": "va.valeurs-egales",
        "F(x) prise pour p(X = x)": "ps.repartition-egalite",
        "le saut compté du mauvais côté": "ps.saut-mauvais-cote",
      },
    },
    "frequence": {
      capacites: ["maths-sm 2.3.7", "maths-sm 2.3.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "la fréquence prise pour le nombre de succès": "ps.frequence-nombre",
        "une valeur oubliée, ou de trop": "va.valeurs-mal-listees",
        "le nombre de chemins oublié": "va.chemins-oublies",
        "des valeurs crues également probables": "va.valeurs-egales",
        "une borne mal traduite": "ps.borne-mal-traduite",
      },
    },
  },
};
