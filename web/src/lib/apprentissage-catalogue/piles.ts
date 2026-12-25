/**
 * Catalogue d'apprentissage de la leçon `piles` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/piles-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/piles.js` (les libellés `erreur`,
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

const MONTAGE = ["pc-pc 2.3.2.1", "pc-sm 2.3.2.1", "pc-svt 2.3.7.1"];
const CRITERE = ["pc-pc 2.3.2.2", "pc-sm 2.3.2.2", "pc-svt 2.3.7.2"];
const SENS = ["pc-pc 2.3.2.3", "pc-sm 2.3.2.3", "pc-svt 2.3.7.3"];
const PONT = ["pc-pc 2.3.2.1", "pc-sm 2.3.2.1", "pc-svt 2.3.7.1", "pc-pc 2.3.2.2", "pc-sm 2.3.2.2", "pc-svt 2.3.7.2"];
const EQ = ["pc-pc 2.3.2.4", "pc-sm 2.3.2.4", "pc-svt 2.3.7.4"];
const CHARGE = ["pc-pc 2.3.2.5", "pc-sm 2.3.2.5", "pc-svt 2.3.7.5"];
const LIRE = ["pc-pc 2.3.2.1", "pc-sm 2.3.2.1", "pc-svt 2.3.7.1", "pc-pc 2.3.2.4", "pc-sm 2.3.2.4", "pc-svt 2.3.7.4"];

export const PILES: CatalogueLecon = {
  lecon: "piles",
  matiere: "physique",
  signature:
    "melange,separer-pari,sav-critere,sav-demi,demi-pile,fil-pari,pont,volta-pari,pont-sens,sens,courant-pari,pole,anode-pari,renverser-pari,ampere,fem,conventionnel,demi-eq,bilan-electrons,lire-schema,rappel,charge,matiere,masse,avancement,usee-pari,limitant-pari,duree-max,bac24-geste,bac24-ligne,bac24-num,bac21-bilan,bac21-duree,bac21-conc,bac17-charge,bac-redige,retour,fin",
  questions: {
    melange: { capacites: [], juste: null, options: [{ t: "un courant électrique.", e: "aucune" }, { t: "de la chaleur.", e: "aucune" }, { t: "une réserve dans le cuivre.", e: "aucune" }] },
    "separer-pari": { capacites: [], juste: null, options: [{ t: "remettre le zinc dans la solutio", e: "aucune" }, { t: "relier les deux béchers.", e: "aucune" }, { t: "seulement attendre plus longtemp", e: "aucune" }] },
    "sav-critere": { capacites: CRITERE, juste: 0, options: [{ t: "dans le sens direct (1)", e: "aucune" }, { t: "dans le sens inverse (2)", e: "es.critere-envers" }, { t: "dans aucun des deux sens", e: "es.seuil-un" }] },
    "sav-demi": { capacites: EQ, juste: 0, options: [{ t: "une réduction : il capte 2 e⁻", e: "aucune" }, { t: "une oxydation : il capte 2 e⁻", e: "es.oxyde-reduit" }, { t: "une oxydation : il cède 2 e⁻", e: "es.oxyde-reduit" }] },
    "demi-pile": { capacites: MONTAGE, juste: 0, options: [{ t: "d’ions argent Ag⁺", e: "aucune" }, { t: "d’ions cuivre Cu²⁺", e: "pil.demi-pile" }, { t: "d’ions zinc Zn²⁺", e: "pil.demi-pile" }] },
    "fil-pari": { capacites: [], juste: null, options: [{ t: "un courant qui dure.", e: "aucune" }, { t: "un courant nul.", e: "aucune" }, { t: "un courant qui grandit.", e: "aucune" }] },
    pont: { capacites: PONT, juste: 0, options: [{ t: "des ions", e: "aucune" }, { t: "des électrons", e: "pil.role-pont" }, { t: "des atomes", e: "pil.role-pont" }] },
    "volta-pari": { capacites: [], juste: null, options: [{ t: "bien sec.", e: "aucune" }, { t: "trempé dans l’eau salée.", e: "aucune" }, { t: "trempé dans l’huile.", e: "aucune" }] },
    "pont-sens": { capacites: PONT, juste: 0, options: [{ t: "des ions NO₃⁻", e: "aucune" }, { t: "des ions K⁺", e: "pil.role-pont" }, { t: "des électrons", e: "pil.role-pont" }] },
    sens: { capacites: CRITERE, juste: 0, options: [{ t: "du zinc au cuivre, par le fil", e: "aucune" }, { t: "du cuivre au zinc, par le fil", e: "pil.polarite" }, { t: "du zinc au cuivre, par le pont", e: "pil.role-pont" }] },
    "courant-pari": { capacites: [], juste: null, options: [{ t: "du zinc au cuivre.", e: "aucune" }, { t: "du cuivre au zinc.", e: "aucune" }, { t: "dans les deux sens.", e: "aucune" }] },
    pole: { capacites: SENS, juste: 0, options: [{ t: "la lame de cuivre", e: "aucune" }, { t: "la lame de zinc", e: "pil.polarite" }, { t: "chacune à son tour", e: "pil.polarite" }] },
    "anode-pari": { capacites: SENS, juste: 0, options: [{ t: "la lame de zinc", e: "aucune" }, { t: "la lame de cuivre", e: "pil.anode-cathode" }, { t: "les deux lames", e: "pil.anode-cathode" }] },
    "renverser-pari": { capacites: [], juste: null, options: [{ t: "la borne +, comme avant.", e: "aucune" }, { t: "la borne −, cette fois.", e: "aucune" }, { t: "tantôt la borne +, tantôt la bor", e: "aucune" }] },
    ampere: { capacites: SENS, juste: 0, options: [{ t: "−50 mA", e: "aucune" }, { t: "+50 mA", e: "pil.affichage" }, { t: "0 mA", e: "pil.affichage" }] },
    fem: { capacites: SENS, juste: 0, options: [{ t: "la lame Y", e: "aucune" }, { t: "la lame X", e: "pil.fem" }, { t: "impossible à savoir ainsi", e: "pil.fem" }] },
    conventionnel: { capacites: MONTAGE, juste: 0, options: [{ t: "⊖ Cu / Cu²⁺ // Ag⁺ / Ag ⊕", e: "aucune" }, { t: "⊖ Ag / Ag⁺ // Cu²⁺ / Cu ⊕", e: "pil.polarite" }, { t: "⊖ Cu²⁺ / Cu // Ag / Ag⁺ ⊕", e: "pil.metal-ion" }] },
    "demi-eq": { capacites: EQ, juste: 0, options: [{ t: "Zn ⇄ Zn²⁺ + 2 e⁻", e: "aucune" }, { t: "Zn²⁺ + 2 e⁻ ⇄ Zn", e: "pil.polarite" }, { t: "Cu²⁺ + 2 e⁻ ⇄ Cu", e: "pil.polarite" }] },
    "bilan-electrons": { capacites: EQ, juste: 0, options: [{ t: "Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag", e: "aucune" }, { t: "Cu + Ag⁺ → Cu²⁺ + Ag", e: "pil.charges-bilan" }, { t: "2 Cu + Ag⁺ → 2 Cu²⁺ + Ag", e: "pil.charges-bilan" }] },
    "lire-schema": { capacites: LIRE, juste: 0, options: [{ t: "celle de fer", e: "aucune" }, { t: "celle de cuivre", e: "pil.polarite" }, { t: "l’une comme l’autre", e: "pil.lames-pareilles" }] },
    rappel: { capacites: SENS, juste: 0, options: [{ t: "la lame de cuivre", e: "aucune" }, { t: "la lame de nickel", e: "pil.polarite" }, { t: "impossible à dire sans K", e: "pil.formule-avant-lecture" }] },
    matiere: { capacites: CHARGE, juste: 0, options: [{ t: "n(e⁻) / 2", e: "aucune" }, { t: "n(e⁻)", e: "pil.electrons-par-ion" }, { t: "2 × n(e⁻)", e: "pil.electrons-par-ion" }] },
    avancement: { capacites: CHARGE, juste: 0, options: [{ t: "Q = 6·x·F", e: "aucune" }, { t: "Q = 3·x·F", e: "pil.electrons-par-ion" }, { t: "Q = 2·x·F", e: "pil.electrons-par-ion" }] },
    "usee-pari": { capacites: [], juste: null, options: [{ t: "diminue.", e: "aucune" }, { t: "reste constant.", e: "aucune" }, { t: "augmente.", e: "aucune" }] },
    "limitant-pari": { capacites: [], juste: null, options: [{ t: "la lame de zinc.", e: "aucune" }, { t: "les ions Cu²⁺ de la solution.", e: "aucune" }, { t: "les deux en même temps.", e: "aucune" }] },
    "bac24-geste": { capacites: SENS, juste: 0, options: [{ t: "lire la borne COM et le signe", e: "aucune" }, { t: "comparer Qr,i à K", e: "pil.formule-avant-lecture" }, { t: "écrire l’équation bilan", e: "pil.formule-avant-lecture" }] },
    "bac24-ligne": { capacites: CHARGE, juste: 0, options: [{ t: "chaque ion Fe²⁺ capte 2 électron", e: "aucune" }, { t: "la pile contient 2 électrodes", e: "pil.electrons-par-ion" }, { t: "le bilan contient 2 métaux", e: "pil.electrons-par-ion" }] },
    "bac21-bilan": { capacites: EQ, juste: 0, options: [{ t: "Ni + 2 Ag⁺ → Ni²⁺ + 2 Ag", e: "aucune" }, { t: "Ni²⁺ + 2 Ag → Ni + 2 Ag⁺", e: "pil.polarite" }, { t: "Ni + Ag⁺ → Ni²⁺ + Ag", e: "pil.charges-bilan" }] },
    retour: { capacites: CRITERE, juste: 0, options: [{ t: "le chemin des électrons", e: "aucune" }, { t: "la réaction chimique", e: "pil.nature" }, { t: "l’énergie de départ", e: "pil.nature" }] },
  },
  gabarits: {
    "pil-sens": {
      capacites: ["pc-pc 2.3.2.2", "pc-sm 2.3.2.2", "pc-svt 2.3.7.2", "pc-pc 2.3.2.3", "pc-sm 2.3.2.3", "pc-svt 2.3.7.3"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "critère d’évolution lu à l’envers": "es.critere-envers",
        "borne + et borne − échangées": "pil.polarite",
        "courant dans le sens des électrons": "pil.courant-electrons",
      },
    },
    "pil-schema": {
      capacites: ["pc-pc 2.3.2.1", "pc-sm 2.3.2.1", "pc-svt 2.3.7.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "borne + et borne − échangées": "pil.polarite",
        "métal et ions échangés dans le schéma": "pil.metal-ion",
        "les deux lames supposées évoluer pareil": "pil.lames-pareilles",
      },
    },
    "pil-information": {
      capacites: ["pc-pc 2.3.2.3", "pc-sm 2.3.2.3", "pc-svt 2.3.7.3"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "signe du voltmètre mal lu": "pil.fem",
        "borne + et borne − échangées": "pil.polarite",
        "anode et cathode échangées": "pil.anode-cathode",
        "courant dans le sens des électrons": "pil.courant-electrons",
        "signe de l’ampèremètre mal lu": "pil.affichage",
      },
    },
    "pil-equations": {
      capacites: ["pc-pc 2.3.2.4", "pc-sm 2.3.2.4", "pc-svt 2.3.7.4"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "borne + et borne − échangées": "pil.polarite",
        "coefficients échangés": "pil.charges-bilan",
        "nombre d’électrons oublié": "pil.electrons-par-ion",
        "charges non équilibrées": "pil.charges-bilan",
      },
    },
    "pil-masse": {
      capacites: ["pc-pc 2.3.2.5", "pc-sm 2.3.2.5", "pc-svt 2.3.7.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "durée laissée en minutes ou en heures": "pil.unites-charge",
        "signe de la variation de masse oublié": "pil.lames-pareilles",
        "nombre d’électrons oublié": "pil.electrons-par-ion",
      },
    },
    "pil-duree-max": {
      capacites: ["pc-pc 2.3.2.5", "pc-sm 2.3.2.5", "pc-svt 2.3.7.5"], niveau: 3, optionsQcm: 2,
      erreurs: {
        "réactif limitant mal choisi": "pil.limitant",
        "durée laissée en minutes ou en heures": "pil.unites-charge",
        "nombre d’électrons oublié": "pil.electrons-par-ion",
      },
    },
    "pil-concentration": {
      capacites: ["pc-pc 2.3.2.5", "pc-sm 2.3.2.5", "pc-svt 2.3.7.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "nombre d’électrons oublié": "pil.electrons-par-ion",
        "concentration et variation confondues": "pil.formee-totale",
        "variation de concentration comptée à l’envers": "pil.formee-totale",
        "durée laissée en minutes ou en heures": "pil.unites-charge",
      },
    },
    "pil-idees": {
      capacites: ["pc-pc 2.3.2.2", "pc-sm 2.3.2.2", "pc-svt 2.3.7.2", "pc-pc 2.3.2.3", "pc-sm 2.3.2.3", "pc-svt 2.3.7.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "rôle du pont salin mal compris": "pil.role-pont",
        "état d’équilibre de la pile mal compris": "pil.usee",
        "borne + et borne − échangées": "pil.polarite",
        "f.é.m. confondue avec une tension quelconque": "pil.fem",
        "pile vue comme une réserve d’électricité": "pil.nature",
      },
    },
  },
};
