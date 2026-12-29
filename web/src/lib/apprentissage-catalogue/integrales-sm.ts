/**
 * Catalogue d'apprentissage de la leçon `integrales-sm` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/integrales-sm-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/integrales-sm.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-12-25). Aucun de ces fichiers n'est modifié.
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

const G = ["maths-sm 1.4.7"];
const U = ["maths-sm 1.4.5"];
const V = ["maths-sm 1.4.1"];

export const INTEGRALES_SM: CatalogueLecon = {
  lecon: "integrales-sm",
  matiere: "maths",
  signature:
    "enigme,savoir,savoir-composee,borne,signe,muette,bande,pourquoi,domaine,retour,borne-bas,etude,compose,formule,deux-bornes,rappel,valeur-bout,infini,infini-compare,change-bornes,change-dt,change-moins,bac-geste,bac-limite,bac-aire,bac-deux,seul-erreur,seul-change,seul-arctan,bac-redige,q1,q2,fin",
  questions: {
    enigme: { capacites: [], juste: null, options: [{ t: "la valeur de F en 1", e: "aucune" }, { t: "la pente de F en 1", e: "aucune" }, { t: "ni l’une ni l’autre", e: "aucune" }] },
    borne: { capacites: [], juste: null, options: [{ t: "en x = 0", e: "aucune" }, { t: "en x = 2", e: "aucune" }, { t: "en x = 4", e: "aucune" }] },
    muette: { capacites: G, juste: 0, options: [{ t: "∫₀¹ (2 − t) dt", e: "aucune" }, { t: "∫₀¹ (2 − 1) dt", e: "isf.lettres-confondues" }, { t: "∫₁¹ (2 − t) dt", e: "isf.lettres-confondues" }] },
    bande: { capacites: [], juste: null, options: [{ t: "e", e: "aucune" }, { t: "2e", e: "aucune" }, { t: "e − 1", e: "aucune" }] },
    pourquoi: { capacites: G, juste: 0, options: [{ t: "G(a) est un nombre fixe", e: "aucune" }, { t: "G(a) est toujours nul", e: "isf.borne-fixe-derivee" }, { t: "f(a) est toujours nul", e: "isf.borne-fixe-derivee" }] },
    domaine: { capacites: U, juste: 0, options: [{ t: "x dans ]1 ; +∞[", e: "aucune" }, { t: "x dans ℝ, sauf 1", e: "isf.trou-traverse" }, { t: "x dans [2 ; +∞[", e: "isf.trou-traverse" }] },
    retour: { capacites: G, juste: 0, options: [{ t: "−F(1)", e: "aucune" }, { t: "F(1)", e: "isf.f-pour-F" }, { t: "0", e: "aucune" }] },
    "borne-bas": { capacites: [], juste: null, options: [{ t: "−f(x)", e: "aucune" }, { t: "f(x)", e: "aucune" }, { t: "f(1) − f(x)", e: "aucune" }] },
    etude: { capacites: G, juste: 0, options: [{ t: "F a un minimum", e: "aucune" }, { t: "F a un maximum", e: "aucune" }, { t: "F s’annule", e: "isf.f-pour-F" }] },
    compose: { capacites: [], juste: null, options: [{ t: "2 f(2x)", e: "aucune" }, { t: "f(2x)", e: "aucune" }, { t: "2 f(x)", e: "aucune" }] },
    "deux-bornes": { capacites: [], juste: null, options: [{ t: "elle augmente", e: "aucune" }, { t: "elle diminue", e: "aucune" }, { t: "elle ne change pas", e: "aucune" }] },
    rappel: { capacites: U, juste: 0, options: [{ t: "−15", e: "aucune" }, { t: "15", e: "isf.signe-du-bas" }, { t: "−5", e: "isf.facteur-borne" }] },
    infini: { capacites: [], juste: null, options: [{ t: "vers +∞", e: "aucune" }, { t: "vers 1", e: "aucune" }, { t: "vers 0", e: "aucune" }] },
    "infini-compare": { capacites: G, juste: 0, options: [{ t: "et² ≥ 1, donc F(x) ≥ x", e: "aucune" }, { t: "F′(x) > 0, donc F(x) → +∞", e: "isf.croissante-infini" }, { t: "F(x) > 0, donc F(x) → +∞", e: "isf.croissante-infini" }] },
    "change-bornes": { capacites: V, juste: 0, options: [{ t: "de 1 à 3", e: "aucune" }, { t: "de 0 à ln 3", e: "isf.bornes-gardees" }, { t: "de 0 à 3", e: "isf.bornes-gardees" }] },
    "change-dt": { capacites: V, juste: 0, options: [{ t: "∫₁³ dt/(t + 1)", e: "aucune" }, { t: "∫₁³ t/(t + 1) dt", e: "isf.dx-en-dt" }, { t: "∫₁³ dt/(t(t + 1))", e: "aucune" }] },
    "change-moins": { capacites: V, juste: 0, options: [{ t: "∫₀¹ (1 − t)t⁵ dt", e: "aucune" }, { t: "∫₁⁰ (1 − t)t⁵ dt", e: "isf.sens-perdu" }, { t: "∫₀¹ t × t⁵ dt", e: "aucune" }] },
    "bac-geste": { capacites: G, juste: 0, options: [{ t: "f est continue sur I", e: "aucune" }, { t: "F est continue sur I", e: "isf.hypothese-sur-F" }, { t: "f est positive sur I", e: "aucune" }] },
    "bac-limite": { capacites: G, juste: 0, options: [{ t: "F est continue en 0", e: "aucune" }, { t: "F est définie en 0", e: "isf.continuite-oubliee" }, { t: "F est décroissante sur I", e: "isf.continuite-oubliee" }] },
    "bac-deux": { capacites: U, juste: 0, options: [{ t: "0", e: "aucune" }, { t: "2 ln x/(1 + x²)", e: "isf.signe-du-bas" }, { t: "ln x", e: "isf.facteur-borne" }] },
    "seul-erreur": { capacites: G, juste: 1, options: [{ t: "la ligne 1", e: "aucune" }, { t: "la ligne 2", e: "aucune" }, { t: "la ligne 3", e: "aucune" }, { t: "la ligne 4", e: "aucune" }] },
    "seul-change": { capacites: V, juste: 0, options: [{ t: "∫ de 1 à √e de dt/(t² + e)", e: "aucune" }, { t: "∫ de 0 à 1/2 de dt/(t² + e)", e: "isf.bornes-gardees" }, { t: "∫ de 1 à √e de t dt/(t² + e)", e: "isf.dx-en-dt" }] },
    "seul-arctan": { capacites: V, juste: 0, options: [{ t: "(1/√e) arctan(t/√e)", e: "aucune" }, { t: "√e arctan(t/√e)", e: "aucune" }, { t: "(1/e) arctan(t/√e)", e: "aucune" }] },
    q1: { capacites: U, juste: 0, options: [{ t: "le facteur 2x", e: "aucune" }, { t: "le terme f(3)", e: "isf.borne-fixe-derivee" }, { t: "il ne manque rien", e: "isf.facteur-borne" }] },
    q2: { capacites: G, juste: 0, options: [{ t: "e² − 3", e: "aucune" }, { t: "e² − 1", e: "isf.terme-efface" }, { t: "elle n’existe pas", e: "isf.terme-efface" }] },
  },
  gabarits: {
    "isf-borne-seule": {
      capacites: ["maths-sm 1.4.7"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "F′(x) = f(x) − f(a)": "isf.borne-fixe-derivee",
        "signe de la borne du bas oublié": "isf.signe-du-bas",
        "F′ prise pour f′": "isf.derivee-de-f",
        "intégrale supposée partir de 0": "inattention",
        "signe moins ajouté sans raison": "isf.signe-du-bas",
      },
    },
    "isf-borne-composee": {
      capacites: ["maths-sm 1.4.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "domaine arrêté à la borne fixe": "isf.trou-traverse",
        "un trou du domaine traversé": "isf.trou-traverse",
        "dérivée de la borne oubliée": "isf.facteur-borne",
        "hauteur lue en x, pas à la borne": "isf.hauteur-en-x",
      },
    },
    "isf-deux-bornes": {
      capacites: ["maths-sm 1.4.5"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "signe de la borne du bas oublié": "isf.signe-du-bas",
        "hauteur lue en x, pas à la borne": "isf.hauteur-en-x",
        "dérivée de la borne oubliée": "isf.facteur-borne",
        "largeur vue, hauteur oubliée": "inattention",
        "F confondue avec f": "isf.f-pour-F",
      },
    },
    "isf-etudier": {
      capacites: ["maths-sm 1.4.7"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "variations inversées": "inattention",
        "aire toujours comptée en plus": "isf.aire-en-plus",
        "une formule jugée nécessaire": "isf.formule-necessaire",
      },
    },
    "isf-au-bout": {
      capacites: ["maths-sm 1.4.7"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "monotone, donc égale à sa limite": "isf.continuite-oubliee",
        "F définie en 0, donc égale à sa limite": "isf.continuite-oubliee",
        "terme effacé à la limite": "isf.terme-efface",
        "limite ajoutée au lieu d’être retranchée": "inattention",
      },
    },
    "isf-infini": {
      capacites: ["maths-sm 1.4.7"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "primitive de l’exponentielle mal calculée": "inattention",
        "limite de f prise pour celle de F": "isf.limite-de-f",
        "bornes échangées": "inattention",
        "croissante, donc tend vers +∞": "isf.croissante-infini",
        "borne du bas oubliée": "inattention",
        "plafond supposé pour toute aire": "inattention",
      },
    },
    "isf-changer": {
      capacites: ["maths-sm 1.4.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "dx remplacé par dt tel quel": "isf.dx-en-dt",
        "bornes non changées": "isf.bornes-gardees",
        "x remplacé par t tel quel": "inattention",
        "signe de dt ou ordre des bornes": "isf.sens-perdu",
      },
    },
    "isf-rediger": {
      capacites: ["maths-sm 1.4.7"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "croissante, donc tend vers +∞": "isf.croissante-infini",
        "hypothèse posée sur F": "isf.hypothese-sur-F",
        "F′ prise pour f′": "isf.derivee-de-f",
        "monotone, donc égale à sa limite": "isf.continuite-oubliee",
        "F définie en 0, donc égale à sa limite": "isf.continuite-oubliee",
        "terme effacé à la limite": "isf.terme-efface",
      },
    },
  },
};
