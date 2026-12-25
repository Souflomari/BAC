import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre de l'auteur : un identifiant de conception (registre dans
// graphe-transversal.ts), « - » pour aucune (et pour l'option juste), « i » pour une inattention.
// Les étapes `calc` (nombre tapé) ne sont pas des questions du catalogue.
const C = (id) => `isf.${id}`;
const q = (caps, ...labs) => [caps, ...labs.map((x) => (x === "-" || x === "i" ? x : C(x)))];
export default {
  nom: "INTEGRALES_SM", matiere: "maths", entete: entete("integrales-sm", 8, false).replace("2026-11-24", "2026-12-25"),
  nouvelles: [],
  caps: { G: ["maths-sm 1.4.7"], U: ["maths-sm 1.4.5"], V: ["maths-sm 1.4.1"] },
  q: {
    "muette": q("G", "-", "lettres-confondues", "lettres-confondues"),
    "pourquoi": q("G", "-", "borne-fixe-derivee", "borne-fixe-derivee"),
    "domaine": q("U", "-", "trou-traverse", "trou-traverse"),
    "retour": q("G", "-", "f-pour-F", "-"),
    "etude": q("G", "-", "-", "f-pour-F"),
    "rappel": q("U", "-", "signe-du-bas", "facteur-borne"),
    "infini-compare": q("G", "-", "croissante-infini", "croissante-infini"),
    "change-bornes": q("V", "-", "bornes-gardees", "bornes-gardees"),
    "change-dt": q("V", "-", "dx-en-dt", "-"),
    "change-moins": q("V", "-", "sens-perdu", "-"),
    "bac-geste": q("G", "-", "hypothese-sur-F", "-"),
    "bac-limite": q("G", "-", "continuite-oubliee", "continuite-oubliee"),
    "bac-deux": q("U", "-", "signe-du-bas", "facteur-borne"),
    "seul-erreur": q("G", "-", "-", "-", "-"),
    "seul-change": q("V", "-", "bornes-gardees", "dx-en-dt"),
    "seul-arctan": q("V", "-", "-", "-"),
    "q1": q("U", "-", "borne-fixe-derivee", "facteur-borne"),
    "q2": q("G", "-", "terme-efface", "terme-efface"),
  },
  g: {
    "isf-borne-seule": {
      "F′ prise pour f′": C("derivee-de-f"),
      "F′(x) = f(x) − f(a)": C("borne-fixe-derivee"),
      "signe de la borne du bas oublié": C("signe-du-bas"),
      "signe moins ajouté sans raison": C("signe-du-bas"),
      "intégrale supposée partir de 0": "i",
    },
    "isf-borne-composee": {
      "un trou du domaine traversé": C("trou-traverse"),
      "domaine arrêté à la borne fixe": C("trou-traverse"),
      "dérivée de la borne oubliée": C("facteur-borne"),
      "hauteur lue en x, pas à la borne": C("hauteur-en-x"),
    },
    "isf-deux-bornes": {
      "dérivée de la borne oubliée": C("facteur-borne"),
      "signe de la borne du bas oublié": C("signe-du-bas"),
      "hauteur lue en x, pas à la borne": C("hauteur-en-x"),
      "largeur vue, hauteur oubliée": "i",
      "F confondue avec f": C("f-pour-F"),
    },
    "isf-etudier": {
      "variations inversées": "i",
      "aire toujours comptée en plus": C("aire-en-plus"),
      "une formule jugée nécessaire": C("formule-necessaire"),
    },
    "isf-au-bout": {
      "terme effacé à la limite": C("terme-efface"),
      "F définie en 0, donc égale à sa limite": C("continuite-oubliee"),
      "monotone, donc égale à sa limite": C("continuite-oubliee"),
      "limite ajoutée au lieu d’être retranchée": "i",
    },
    "isf-infini": {
      "croissante, donc tend vers +∞": C("croissante-infini"),
      "limite de f prise pour celle de F": C("limite-de-f"),
      "plafond supposé pour toute aire": "i",
      "primitive de l’exponentielle mal calculée": "i",
      "bornes échangées": "i",
      "borne du bas oubliée": "i",
    },
    "isf-changer": {
      "bornes non changées": C("bornes-gardees"),
      "dx remplacé par dt tel quel": C("dx-en-dt"),
      "signe de dt ou ordre des bornes": C("sens-perdu"),
      "x remplacé par t tel quel": "i",
    },
    "isf-rediger": {
      "hypothèse posée sur F": C("hypothese-sur-F"),
      "F′ prise pour f′": C("derivee-de-f"),
      "croissante, donc tend vers +∞": C("croissante-infini"),
      "F définie en 0, donc égale à sa limite": C("continuite-oubliee"),
      "monotone, donc égale à sa limite": C("continuite-oubliee"),
      "terme effacé à la limite": C("terme-efface"),
    },
  },
};
