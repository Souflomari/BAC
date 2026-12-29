/**
 * Catalogue d'apprentissage de la leçon `electrolyse` (format v3)
 * et de ses 10 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/electrolyse-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/electrolyse.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-12-26). Aucun de ces fichiers n'est modifié.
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

const SENS = ["pc-pc 2.3.3.1", "pc-pc 2.3.3.2", "pc-sm 2.3.3.1"];
const ELECTRODES = ["pc-pc 2.3.3.2", "pc-sm 2.3.3.1"];
const MONTAGE = ["pc-pc 2.3.3.3", "pc-sm 2.3.3.2"];
const EQ = ["pc-pc 2.3.3.4", "pc-sm 2.3.3.3"];
const MATIERE = ["pc-pc 2.3.3.5", "pc-sm 2.3.3.4"];

export const ELECTROLYSE: CatalogueLecon = {
  lecon: "electrolyse",
  matiere: "physique",
  signature:
    "retourner-pari,sav-anode,sav-faraday,force,energie,anode-pari,electrons-sens,ions-sens,observation,montage,chlorure,eau-pari,couples,bilan,rappel,compter,relation,masse,tension-exp,tension-pari,trois-cuves-pari,duree,erreur,volume-gaz,ions-suffisants,mesure-f,purifier-pari,recharger,bac22n-geste,bac22n-ligne,bac22n-num,bac22r-schema,bac22r-bilan,bac22r-duree,bac11-solution,bac15-volume,bac-redige,retour,fin",
  questions: {
    "retourner-pari": { capacites: [], juste: null, options: [{ t: "maigrit encore plus vite", e: "aucune" }, { t: "s’épaissit de nouveau", e: "aucune" }, { t: "ne change plus du tout", e: "aucune" }] },
    "sav-anode": { capacites: MONTAGE, juste: 0, options: [{ t: "l’anode, borne −", e: "aucune" }, { t: "l’anode, borne +", e: "pil.polarite" }, { t: "la cathode, borne −", e: "pil.anode-cathode" }] },
    "sav-faraday": { capacites: MATIERE, juste: 0, options: [{ t: "4,0 × 10−3 mol", e: "aucune" }, { t: "2,5 × 102 mol", e: "inattention" }, { t: "3,7 × 107 mol", e: "inattention" }] },
    force: { capacites: SENS, juste: 0, options: [{ t: "s’éloigne de K", e: "aucune" }, { t: "atteint K plus vite", e: "ely.force" }, { t: "reste égal à K", e: "aucune" }] },
    energie: { capacites: SENS, juste: 0, options: [{ t: "reçue par la cellule", e: "aucune" }, { t: "fournie par la cellule", e: "ely.source" }, { t: "absente de la cellule", e: "aucune" }] },
    "anode-pari": { capacites: [], juste: null, options: [{ t: "la cathode, comme dans la pile", e: "aucune" }, { t: "l’anode, car on y perd des e⁻", e: "aucune" }, { t: "l’une ou l’autre, au hasard", e: "aucune" }] },
    "electrons-sens": { capacites: [], juste: 0, options: [{ t: "de l’anode à la cathode", e: "aucune" }, { t: "de la cathode à l’anode", e: "ely.polarite" }, { t: "dans les deux sens à la fois", e: "aucune" }] },
    "ions-sens": { capacites: ELECTRODES, juste: 0, options: [{ t: "la cathode", e: "aucune" }, { t: "l’anode", e: "ely.ions-sens" }, { t: "nulle part", e: "aucune" }] },
    observation: { capacites: ELECTRODES, juste: 0, options: [{ t: "à la borne −", e: "aucune" }, { t: "à la borne +", e: "ely.polarite" }, { t: "à aucune des deux", e: "aucune" }] },
    montage: { capacites: MONTAGE, juste: 0, options: [{ t: "le schéma A", e: "aucune" }, { t: "le schéma B", e: "ely.courant" }, { t: "le schéma C", e: "ely.electrons-solution" }] },
    chlorure: { capacites: EQ, juste: 0, options: [{ t: "2 Cl⁻ ⇄ Cl₂ + 2 e⁻", e: "aucune" }, { t: "Cl₂ + 2 e⁻ ⇄ 2 Cl⁻", e: "ely.oxred" }, { t: "Sn²⁺ + 2 e⁻ ⇄ Sn", e: "aucune" }] },
    "eau-pari": { capacites: [], juste: null, options: [{ t: "du sodium métallique", e: "aucune" }, { t: "du dihydrogène gazeux", e: "aucune" }, { t: "du dioxygène gazeux", e: "aucune" }] },
    couples: { capacites: EQ, juste: 0, options: [{ t: "2 H₂O ⇄ O₂ + 4 H⁺ + 4 e⁻", e: "aucune" }, { t: "O₂ + 4 H⁺ + 4 e⁻ ⇄ 2 H₂O", e: "ely.oxred" }, { t: "2 H₂O + 2 e⁻ ⇄ H₂ + 2 HO⁻", e: "aucune" }] },
    bilan: { capacites: EQ, juste: 0, options: [{ t: "2 Cu²⁺ + 2 H₂O → 2 Cu + O₂ + 4 H", e: "aucune" }, { t: "Cu²⁺ + 2 H₂O → Cu + O₂ + 4 H⁺", e: "ely.charges" }, { t: "4 Cu²⁺ + 2 H₂O → 4 Cu + O₂ + 4 H", e: "ely.charges" }] },
    rappel: { capacites: ELECTRODES, juste: 0, options: [{ t: "à la borne − : c’est la cathode", e: "aucune" }, { t: "à la borne + : c’est l’anode", e: "ely.polarite" }, { t: "à la borne + : c’est la cathode", e: "ely.polarite" }] },
    relation: { capacites: MATIERE, juste: 0, options: [{ t: "I·Δt·M / (2F)", e: "aucune" }, { t: "I·Δt·M / F", e: "ely.electrons-par-ion" }, { t: "2·I·Δt·M / F", e: "ely.relation" }] },
    "tension-exp": { capacites: MATIERE, juste: 0, options: [{ t: "6 V puis 12 V, même I, même Δt", e: "aucune" }, { t: "6 V 20 min, puis 12 V 40 min", e: "aucune" }, { t: "6 V et 12 V, deux intensités", e: "aucune" }] },
    "tension-pari": { capacites: [], juste: null, options: [{ t: "est deux fois plus grande", e: "aucune" }, { t: "reste exactement la même", e: "aucune" }, { t: "est deux fois plus petite", e: "aucune" }] },
    "trois-cuves-pari": { capacites: [], juste: null, options: [{ t: "le chrome, ion le plus chargé", e: "aucune" }, { t: "l’argent, ion le moins chargé", e: "aucune" }, { t: "autant dans les trois cuves", e: "aucune" }] },
    duree: { capacites: MATIERE, juste: 0, options: [{ t: "z·m·F / (M·I)", e: "aucune" }, { t: "m·F / (z·M·I)", e: "ely.electrons-par-ion" }, { t: "z·m·F·I / M", e: "ely.relation" }] },
    erreur: { capacites: MATIERE, juste: 2, options: [{ t: "la ligne (1)", e: "aucune" }, { t: "la ligne (2)", e: "aucune" }, { t: "la ligne (3)", e: "aucune" }, { t: "la ligne (4)", e: "aucune" }] },
    "ions-suffisants": { capacites: MATIERE, juste: 0, options: [{ t: "les ions Sn²⁺ ont manqué", e: "aucune" }, { t: "0,74 g d’étain est déposé", e: "ely.generateur-matiere" }, { t: "le générateur a fourni des ions", e: "ely.generateur-matiere" }] },
    "mesure-f": { capacites: MATIERE, juste: 0, options: [{ t: "la même valeur", e: "aucune" }, { t: "la moitié de la valeur", e: "ely.constante" }, { t: "le double de la valeur", e: "ely.constante" }] },
    "purifier-pari": { capacites: [], juste: null, options: [{ t: "diminue peu à peu", e: "aucune" }, { t: "reste la même", e: "aucune" }, { t: "augmente peu à peu", e: "aucune" }] },
    recharger: { capacites: SENS, juste: 0, options: [{ t: "une réduction a lieu", e: "aucune" }, { t: "l’oxydation va plus vite", e: "ely.force" }, { t: "l’oxydation continue", e: "aucune" }] },
    "bac22n-geste": { capacites: ELECTRODES, juste: 0, options: [{ t: "lire ce qui se forme sur la plaq", e: "aucune" }, { t: "dire anode, car la plaque est en", e: "ely.nature-electrode" }, { t: "calculer la charge Q = I·Δt", e: "aucune" }] },
    "bac22n-ligne": { capacites: MATIERE, juste: 0, options: [{ t: "I·Δt / (3F)", e: "aucune" }, { t: "I·Δt / F", e: "ely.electrons-par-ion" }, { t: "3·I·Δt / F", e: "ely.relation" }] },
    "bac22r-schema": { capacites: MONTAGE, juste: 0, options: [{ t: "la plaque à −, le graphite à +", e: "aucune" }, { t: "la plaque à +, le graphite à −", e: "ely.polarite" }, { t: "peu importe le branchement", e: "aucune" }] },
    "bac22r-bilan": { capacites: EQ, juste: 0, options: [{ t: "2 Au³⁺ + 6 Cl⁻ → 2 Au + 3 Cl₂", e: "aucune" }, { t: "Au³⁺ + 2 Cl⁻ → Au + Cl₂", e: "ely.charges" }, { t: "Au³⁺ + 6 Cl⁻ → Au + 3 Cl₂", e: "ely.charges" }] },
    "bac11-solution": { capacites: MATIERE, juste: 0, options: [{ t: "la solution (S₂)", e: "aucune" }, { t: "la solution (S₁)", e: "aucune" }, { t: "les deux solutions", e: "aucune" }] },
    retour: { capacites: SENS, juste: 0, options: [{ t: "maigrit de nouveau", e: "aucune" }, { t: "continue de s’épaissir", e: "aucune" }, { t: "ne change plus du tout", e: "aucune" }] },
  },
  gabarits: {
    "ely-electrodes": {
      capacites: ["pc-pc 2.3.3.2", "pc-sm 2.3.3.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "oxydation et réduction échangées": "ely.oxred",
        "électrodes jugées impossibles à nommer": "ely.innommable",
        "sens du courant ou des électrons à revoir": "ely.courant",
        "borne + et borne − échangées": "ely.polarite",
      },
    },
    "ely-schema": {
      capacites: ["pc-pc 2.3.3.3", "pc-sm 2.3.3.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "borne + et borne − échangées": "ely.polarite",
        "sens du courant ou des électrons à revoir": "ely.courant",
        "électrons dessinés dans la solution": "ely.electrons-solution",
      },
    },
    "ely-equations": {
      capacites: ["pc-pc 2.3.3.4", "pc-sm 2.3.3.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "le métal supposé réagir à la place de l’eau": "ely.eau",
        "oxydation et réduction échangées": "ely.oxred",
        "mauvais nombre d’électrons": "ely.electrons-par-ion",
      },
    },
    "ely-masse": {
      capacites: ["pc-pc 2.3.3.5", "pc-sm 2.3.3.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "durée dans la mauvaise unité": "ely.duree",
        "relation mal inversée ou mal calculée": "ely.relation",
        "mauvais nombre d’électrons": "ely.electrons-par-ion",
      },
    },
    "ely-duree-intensite": {
      capacites: ["pc-pc 2.3.3.5", "pc-sm 2.3.3.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "mauvais nombre d’électrons": "ely.electrons-par-ion",
        "durée dans la mauvaise unité": "ely.duree",
        "relation mal inversée ou mal calculée": "ely.relation",
      },
    },
    "ely-volume": {
      capacites: ["pc-pc 2.3.3.5", "pc-sm 2.3.3.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "mauvais nombre d’électrons": "ely.electrons-par-ion",
        "volume molaire oublié ou à l’envers": "ely.volume-molaire",
        "durée dans la mauvaise unité": "ely.duree",
      },
    },
    "ely-solution": {
      capacites: ["pc-pc 2.3.3.5", "pc-sm 2.3.3.4"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "le générateur supposé apporter la matière": "ely.generateur-matiere",
        "relation mal inversée ou mal calculée": "ely.relation",
        "mauvais nombre d’électrons": "ely.electrons-par-ion",
      },
    },
    "ely-faraday": {
      capacites: ["pc-pc 2.3.3.5", "pc-sm 2.3.3.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "relation mal inversée ou mal calculée": "ely.relation",
        "mauvais nombre d’électrons": "ely.electrons-par-ion",
        "F supposée dépendre du métal ou du réglage": "ely.constante",
      },
    },
    "ely-demo": {
      capacites: ["pc-pc 2.3.3.5", "pc-sm 2.3.3.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "relation mal inversée ou mal calculée": "ely.relation",
        "mauvais nombre d’électrons": "ely.electrons-par-ion",
        "durée dans la mauvaise unité": "ely.duree",
      },
    },
    "ely-idees": {
      capacites: ["pc-pc 2.3.3.1", "pc-pc 2.3.3.2", "pc-sm 2.3.3.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "forcer confondu avec accélérer": "ely.force",
        "borne + et borne − échangées": "ely.polarite",
        "bilan mal fait entre les deux électrodes": "ely.charges",
        "la quantité lue sur la tension": "ely.tension",
        "l’électrolyseur vu comme une source d’énergie": "ely.source",
      },
    },
  },
};
