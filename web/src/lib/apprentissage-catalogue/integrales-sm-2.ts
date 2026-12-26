/**
 * Catalogue d'apprentissage de la leçon `integrales-sm-2` (format v3)
 * et de ses 9 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/integrales-sm-2-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/integrales-sm-2.js` (les libellés `erreur`,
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

const R = ["maths-sm 1.4.6"];
const S = ["maths-sm 1.4.7"];
const A = ["maths-sm 1.4.4"];

export const INTEGRALES_SM_2: CatalogueLecon = {
  lecon: "integrales-sm-2",
  matiere: "maths",
  signature:
    "enigme,savoir-somme,savoir-gendarmes,savoir-arctan,rectangles,terme,gauche,ecart,ecart-nombre,gendarmes,theoreme,hauteur,lire-u,lire-autre,sans-facteur,indices,intervalle,pas,rappel,suite,suite-sens,suite-borne,tranche,simplifie,approcher,volume-oy,volume-calcul,bac-geste,bac-copie,bac-tranche,bac-majorer,pas-beta,seul-somme,seul-justifier,seul-telescope,seul-limite-l,bac-redige,q1,q2,fin",
  questions: {
    enigme: { capacites: [], juste: null, options: [{ t: "elle tend vers 0", e: "aucune" }, { t: "elle tend vers +∞", e: "aucune" }, { t: "elle tend vers un nombre non nul", e: "aucune" }] },
    rectangles: { capacites: [], juste: null, options: [{ t: "elle est plus petite", e: "aucune" }, { t: "elle est égale", e: "aucune" }, { t: "elle est plus grande", e: "aucune" }] },
    gauche: { capacites: R, juste: 0, options: [{ t: "de 0 à 3", e: "aucune" }, { t: "de 0 à 4", e: "rs2.terme-en-trop" }, { t: "de 1 à 4", e: "rs2.terme-en-trop" }] },
    ecart: { capacites: [], juste: null, options: [{ t: "ne change pas", e: "aucune" }, { t: "est divisée par 25", e: "aucune" }, { t: "est divisée par 625", e: "aucune" }] },
    gendarmes: { capacites: R, juste: 0, options: [{ t: "0 ≤ rₙ − I ≤ (f(1) − f(0))/n", e: "aucune" }, { t: "0 ≤ rₙ − I ≤ f(1) − f(0)", e: "rs2.majorant-inutile" }, { t: "0 ≤ rₙ − I ≤ n(f(1) − f(0))", e: "rs2.majorant-inutile" }] },
    "lire-u": { capacites: R, juste: 0, options: [{ t: "1/(1 + (k/n)²)", e: "aucune" }, { t: "1/(1 + k²)", e: "rs2.f-mal-lue" }, { t: "1/(1 + k²/n)", e: "rs2.f-mal-lue" }] },
    "sans-facteur": { capacites: [], juste: null, options: [{ t: "elle tend vers π/4", e: "aucune" }, { t: "elle tend vers +∞", e: "aucune" }, { t: "elle tend vers 0", e: "aucune" }] },
    indices: { capacites: R, juste: 0, options: [{ t: "le même nombre, 2", e: "aucune" }, { t: "un nombre plus petit que 2", e: "rs2.facteur-change-limite" }, { t: "le nombre 0", e: "rs2.terme-a-terme" }] },
    intervalle: { capacites: R, juste: 0, options: [{ t: "[1 ; 3]", e: "aucune" }, { t: "[0 ; 2]", e: "rs2.segment-mal-lu" }, { t: "[1 ; 2]", e: "rs2.segment-mal-lu" }] },
    rappel: { capacites: R, juste: 0, options: [{ t: "ln 2", e: "aucune" }, { t: "1 − ln 2", e: "rs2.f-mal-lue" }, { t: "π/4", e: "rs2.f-mal-lue" }] },
    suite: { capacites: [], juste: null, options: [{ t: "vers 0", e: "aucune" }, { t: "vers 1/2", e: "aucune" }, { t: "vers un nombre entre les deux", e: "aucune" }] },
    "suite-sens": { capacites: S, juste: 0, options: [{ t: "xn+1 ≤ xn, donc In+1 ≤ In", e: "aucune" }, { t: "xn+1 ≥ xn, donc In+1 ≥ In", e: "rs2.exposants-compares" }, { t: "xn+1 ≤ xn, donc In+1 ≥ In", e: "aucune" }] },
    "suite-borne": { capacites: S, juste: 0, options: [{ t: "par xn, plus grand", e: "aucune" }, { t: "par x, plus grand", e: "rs2.majorant-inutile" }, { t: "par xn/2, plus petit", e: "aucune" }] },
    tranche: { capacites: S, juste: 0, options: [{ t: "f(k + 1) ≤ Jk ≤ f(k)", e: "aucune" }, { t: "f(k) ≤ Jk ≤ f(k + 1)", e: "rs2.bords-inverses" }, { t: "0 ≤ Jk ≤ f(k + 1)", e: "rs2.bords-inverses" }] },
    "volume-oy": { capacites: [], juste: null, options: [{ t: "y", e: "aucune" }, { t: "y²", e: "aucune" }, { t: "√y", e: "aucune" }] },
    "bac-geste": { capacites: R, juste: 0, options: [{ t: "comparer wn à un", e: "aucune" }, { t: "sortir 1/n de wn", e: "aucune" }, { t: "calculer la limite des termes", e: "rs2.terme-a-terme" }] },
    "bac-copie": { capacites: A, juste: 0, options: [{ t: "0 ≤ n/(n² + k²) ≤ 1", e: "aucune" }, { t: "n/(n² + k²) tend vers 0", e: "aucune" }, { t: "n/(n² + k²) ≥ 0", e: "aucune" }] },
    "bac-tranche": { capacites: A, juste: 0, options: [{ t: "φ(x) ≥ φ(k/n)", e: "aucune" }, { t: "φ(x) ≤ φ(k/n)", e: "rs2.bords-inverses" }, { t: "φ(x) ≥ φ((k − 1)/n)", e: "rs2.bords-inverses" }] },
    "bac-majorer": { capacites: A, juste: 0, options: [{ t: "par 1/n", e: "aucune" }, { t: "par 1", e: "aucune" }, { t: "par 1/n²", e: "aucune" }] },
    "pas-beta": { capacites: R, juste: 0, options: [{ t: "(1/β) ∫ de 0 à β de F⁻¹(t) dt", e: "aucune" }, { t: "∫ de 0 à β de F⁻¹(t) dt", e: "rs2.segment-mal-lu" }, { t: "β ∫ de 0 à β de F⁻¹(t) dt", e: "rs2.segment-mal-lu" }] },
    "seul-somme": { capacites: R, juste: 0, options: [{ t: "f(x) = √(1 + e2x)", e: "aucune" }, { t: "f(x) = √(1 + eˣ)", e: "rs2.f-mal-lue" }, { t: "f(x) = √(1 + e2x/n)", e: "rs2.f-mal-lue" }] },
    "seul-justifier": { capacites: R, juste: 0, options: [{ t: "f est continue sur [0 ; 1]", e: "aucune" }, { t: "f est positive sur [0 ; 1]", e: "rs2.continuite-absente" }, { t: "Sn est une somme de Riemann", e: "aucune" }] },
    "seul-telescope": { capacites: S, juste: 0, options: [{ t: "f(0) − f(n)", e: "aucune" }, { t: "f(0) − f(n − 1)", e: "rs2.terme-en-trop" }, { t: "f(1) − f(n)", e: "rs2.terme-en-trop" }] },
    "seul-limite-l": { capacites: S, juste: 0, options: [{ t: "le premier terme, S1", e: "aucune" }, { t: "le deuxième écart, Δ1", e: "aucune" }, { t: "la limite de f en +∞", e: "aucune" }] },
    q1: { capacites: R, juste: 0, options: [{ t: "elle tend vers +∞", e: "aucune" }, { t: "elle tend vers 1", e: "rs2.hauteur-pour-aire" }, { t: "elle n’a pas de limite", e: "aucune" }] },
    q2: { capacites: R, juste: 0, options: [{ t: "1/2", e: "aucune" }, { t: "1", e: "rs2.hauteur-pour-aire" }, { t: "1/3", e: "rs2.f-mal-lue" }] },
  },
  gabarits: {
    "rs-rectangles": {
      capacites: ["maths-sm 1.4.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "largeur 1/n oubliée": "rs2.largeur-oubliee",
        "hauteur lue à l’autre bord": "rs2.bords-inverses",
        "hauteur lue en k, pas en k/n": "rs2.f-mal-lue",
        "bord haut et bord bas inversés": "rs2.bords-inverses",
        "rectangles jugés égaux à l’aire": "inattention",
      },
    },
    "rs-directe": {
      capacites: ["maths-sm 1.4.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "fonction mal reconnue": "rs2.f-mal-lue",
        "hauteur au bout prise pour l’aire": "rs2.hauteur-pour-aire",
        "limite des termes prise pour celle de la somme": "rs2.terme-a-terme",
      },
    },
    "rs-cachee": {
      capacites: ["maths-sm 1.4.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "hauteur au bout prise pour l’aire": "rs2.hauteur-pour-aire",
        "fonction mal reconnue": "rs2.f-mal-lue",
        "limite des termes prise pour celle de la somme": "rs2.terme-a-terme",
        "largeur 1/n oubliée": "rs2.largeur-oubliee",
      },
    },
    "rs-segment": {
      capacites: ["maths-sm 1.4.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "départ du segment oublié": "rs2.segment-mal-lu",
        "pas du segment mal lu": "rs2.segment-mal-lu",
        "facteur non accordé au pas": "rs2.segment-mal-lu",
      },
    },
    "rs-suite": {
      capacites: ["maths-sm 1.4.7"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "exposants comparés au lieu des fonctions": "rs2.exposants-compares",
        "ordre des intégrales inversé": "inattention",
        "minorant pris pour majorant": "inattention",
        "majorant qui ne tend pas vers 0": "rs2.majorant-inutile",
        "un rang d’écart": "inattention",
      },
    },
    "rs-tranche": {
      capacites: ["maths-sm 1.4.7"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "bord haut et bord bas inversés": "rs2.bords-inverses",
        "largeur de la tranche oubliée": "rs2.largeur-oubliee",
        "tranche qui s’éloigne, donc limite 0": "inattention",
      },
    },
    "rs-approcher": {
      capacites: ["maths-sm 1.4.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "t remplacé sans intégrer": "rs2.remplace-sans-integrer",
        "primitive mal calculée": "inattention",
        "signe perdu en intégrant": "inattention",
      },
    },
    "rs-volume": {
      capacites: ["maths-sm 1.4.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "rotation autour de l’autre axe": "rs2.rayon-mal-lu",
        "carré du rayon oublié": "rs2.rayon-mal-lu",
        "bornes de x gardées pour y": "rs2.rayon-mal-lu",
      },
    },
    "rs-rediger": {
      capacites: ["maths-sm 1.4.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "écart pris pour la suite": "rs2.majorant-inutile",
        "limite des termes prise pour celle de la somme": "rs2.terme-a-terme",
        "hauteur au bout prise pour l’aire": "rs2.hauteur-pour-aire",
        "fonction mal reconnue": "rs2.f-mal-lue",
        "hypothèse de continuité absente": "rs2.continuite-absente",
      },
    },
  },
};
