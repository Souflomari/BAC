/**
 * Catalogue d'apprentissage de la leçon `energie-ressort` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/energie-ressort-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/energie-ressort.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-12-24). Aucun de ces fichiers n'est modifié.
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

const TRAVAIL = ["pc-sm 1.4.5.1", "pc-pc 1.4.5.1", "pc-svt 1.4.4.1"];
const EPE = ["pc-sm 1.4.5.2", "pc-pc 1.4.5.2", "pc-svt 1.4.4.2"];
const LIEN = ["pc-sm 1.4.5.1", "pc-pc 1.4.5.1", "pc-svt 1.4.4.1", "pc-sm 1.4.5.3", "pc-pc 1.4.5.3", "pc-svt 1.4.4.3"];
const EM = ["pc-sm 1.4.5.4", "pc-pc 1.4.5.4", "pc-svt 1.4.4.4"];
const CONSERVE = ["pc-sm 1.4.5.4", "pc-pc 1.4.5.4", "pc-svt 1.4.4.4", "pc-sm 1.4.5.5", "pc-pc 1.4.5.5", "pc-svt 1.4.4.5"];
const POINT = ["pc-sm 1.4.5.4", "pc-pc 1.4.5.4", "pc-svt 1.4.4.4", "pc-sm 1.4.5.5", "pc-pc 1.4.5.5", "pc-svt 1.4.4.5"];
const DIAG = ["pc-sm 1.4.5.6", "pc-pc 1.4.5.6", "pc-svt 1.4.4.6"];
const DIAGK = ["pc-sm 1.4.5.2", "pc-pc 1.4.5.2", "pc-svt 1.4.4.2", "pc-sm 1.4.5.6", "pc-pc 1.4.5.6", "pc-svt 1.4.4.6"];
const DIAGEC = ["pc-sm 1.4.5.5", "pc-pc 1.4.5.5", "pc-svt 1.4.4.5", "pc-sm 1.4.5.6", "pc-pc 1.4.5.6", "pc-svt 1.4.4.6"];
const PERTE = ["pc-sm 1.4.5.3", "pc-pc 1.4.5.3", "pc-svt 1.4.4.3", "pc-sm 1.4.5.5", "pc-pc 1.4.5.5", "pc-svt 1.4.4.5"];
const REGIME = ["pc-sm 1.4.4.3", "pc-pc 1.4.4.3", "pc-svt 1.4.3.3"];
const EQ = ["pc-sm 1.4.5.5", "pc-pc 1.4.5.5", "pc-svt 1.4.4.5"];

export const ENERGIE_RESSORT: CatalogueLecon = {
  lecon: "energie-ressort",
  matiere: "physique",
  signature:
    "mi-chemin-pari,sav-ec,aire-pari,aire-calc,signe-retour,travail,epe,double-ecart,epe-masse,em-constante,deux-bouts,ec-lue,mi-chemin,vitesse-point,trois-reglages,droite-x2,qui-est-qui,deux-fois,rappel,ed-energie,ed-fin,frottement-pari,bilan-f,delta-em,svt25-a,svt25-b,svt25-c,pc17-ec,pc17-w,pc15-a,pc15-b,pc15-c,sm23-a,sm23-b,sm23-v,bac-redige,retour,fin",
  questions: {
    "mi-chemin-pari": { capacites: [], juste: null, options: [{ t: "la moitié du maximum", e: "aucune" }, { t: "plus de la moitié", e: "aucune" }, { t: "moins de la moitié", e: "aucune" }] },
    "sav-ec": { capacites: EM, juste: 0, options: [{ t: "90 mJ", e: "aucune" }, { t: "180 mJ", e: "er.demi" }, { t: "150 mJ", e: "er.carre" }] },
    "aire-pari": { capacites: [], juste: null, options: [{ t: "égal", e: "aucune" }, { t: "la moitié", e: "aucune" }, { t: "le double", e: "aucune" }] },
    "aire-calc": { capacites: TRAVAIL, juste: 0, options: [{ t: "0,020 J", e: "aucune" }, { t: "0,040 J", e: "er.force-constante" }, { t: "0,50 J", e: "er.carre" }] },
    "signe-retour": { capacites: TRAVAIL, juste: 0, options: [{ t: "positif", e: "aucune" }, { t: "négatif", e: "er.signe-travail" }, { t: "nul", e: "er.travail-nul" }] },
    travail: { capacites: TRAVAIL, juste: 0, options: [{ t: "½·K·(x1² − x2²)", e: "aucune" }, { t: "½·K·(x2² − x1²)", e: "er.signe-travail" }, { t: "½·K·(x1 − x2)²", e: "er.carre-difference" }] },
    epe: { capacites: LIEN, juste: 0, options: [{ t: "−ΔEpe", e: "aucune" }, { t: "ΔEpe", e: "er.signe-travail" }, { t: "−ΔEc", e: "er.mauvaise-energie" }] },
    "double-ecart": { capacites: [], juste: null, options: [{ t: "40 mJ", e: "aucune" }, { t: "80 mJ", e: "aucune" }, { t: "160 mJ", e: "aucune" }] },
    "epe-masse": { capacites: EPE, juste: 0, options: [{ t: "la même", e: "aucune" }, { t: "deux fois plus grande", e: "er.epe-masse" }, { t: "deux fois plus petite", e: "er.epe-masse" }] },
    "em-constante": { capacites: CONSERVE, juste: 0, options: [{ t: "leur somme est constante", e: "aucune" }, { t: "chacune est constante", e: "er.mauvaise-energie" }, { t: "elles sont toujours égales", e: "er.egales" }] },
    "deux-bouts": { capacites: EM, juste: 0, options: [{ t: "tout entière en Epe", e: "aucune" }, { t: "tout entière en Ec", e: "er.echangees" }, { t: "nulle à cet instant", e: "er.ec-em" }] },
    "ec-lue": { capacites: DIAG, juste: 0, options: [{ t: "de la parabole à la ligne", e: "aucune" }, { t: "de l’axe à la parabole", e: "er.echangees" }, { t: "de l’axe à la ligne", e: "er.ec-em" }] },
    "mi-chemin": { capacites: CONSERVE, juste: 0, options: [{ t: "¼·Em", e: "aucune" }, { t: "½·Em", e: "er.moitie" }, { t: "¾·Em", e: "er.echangees" }] },
    "vitesse-point": { capacites: POINT, juste: 0, options: [{ t: "0,24 m·s⁻¹", e: "aucune" }, { t: "0,32 m·s⁻¹", e: "er.echangees" }, { t: "0,40 m·s⁻¹", e: "er.ec-em" }] },
    "droite-x2": { capacites: DIAGK, juste: 0, options: [{ t: "40 N·m⁻¹", e: "aucune" }, { t: "20 N·m⁻¹", e: "er.demi" }, { t: "10 N·m⁻¹", e: "er.demi" }] },
    "qui-est-qui": { capacites: DIAG, juste: 0, options: [{ t: "0 mJ", e: "aucune" }, { t: "10 mJ", e: "er.egales" }, { t: "20 mJ", e: "er.ec-em" }] },
    "deux-fois": { capacites: DIAG, juste: 0, options: [{ t: "0,63 s", e: "aucune" }, { t: "0,31 s", e: "er.periode-energie" }, { t: "1,26 s", e: "er.periode-energie" }] },
    rappel: { capacites: LIEN, juste: 0, options: [{ t: "−30 mJ", e: "aucune" }, { t: "30 mJ", e: "er.signe-travail" }, { t: "−10 mJ", e: "er.carre-difference" }] },
    "ed-energie": { capacites: EQ, juste: 0, options: [{ t: "m·ẋ·ẍ + K·x·ẋ = 0", e: "aucune" }, { t: "m·ẍ + K·x·ẋ = 0", e: "er.derivee-carre" }, { t: "m·ẋ·ẍ + K·x = 0", e: "er.derivee-carre" }] },
    "ed-fin": { capacites: EQ, juste: 0, options: [{ t: "ẍ + (K/m)·x = 0", e: "aucune" }, { t: "ẋ + (K/m)·x = 0", e: "er.derivee-carre" }, { t: "ẍ + (m/K)·x = 0", e: "osc.t0-inverse" }] },
    "frottement-pari": { capacites: [], juste: null, options: [{ t: "la même", e: "aucune" }, { t: "plus petite", e: "aucune" }, { t: "plus grande", e: "aucune" }] },
    "bilan-f": { capacites: PERTE, juste: 0, options: [{ t: "ΔEm", e: "aucune" }, { t: "ΔEc", e: "er.mauvaise-energie" }, { t: "ΔEpe", e: "er.mauvaise-energie" }] },
    "delta-em": { capacites: PERTE, juste: 0, options: [{ t: "−15 mJ", e: "aucune" }, { t: "−10 mJ", e: "er.moitie" }, { t: "15 mJ", e: "er.signe-travail" }] },
    "svt25-a": { capacites: DIAG, juste: 0, options: [{ t: "au bord, à l’écart maximal", e: "aucune" }, { t: "au centre, au point O", e: "er.echangees" }, { t: "en face du nombre 10", e: "er.graduation" }] },
    "svt25-b": { capacites: DIAGK, juste: 0, options: [{ t: "50 N·m⁻¹", e: "aucune" }, { t: "25 N·m⁻¹", e: "er.demi" }, { t: "12,5 N·m⁻¹", e: "er.largeur" }] },
    "svt25-c": { capacites: DIAGEC, juste: 0, options: [{ t: "30 mJ", e: "aucune" }, { t: "20 mJ", e: "er.egales" }, { t: "10 mJ", e: "er.echangees" }] },
    "pc17-ec": { capacites: CONSERVE, juste: 0, options: [{ t: "36 mJ", e: "aucune" }, { t: "0 mJ", e: "er.echangees" }, { t: "27 mJ", e: "inattention" }] },
    "pc17-w": { capacites: LIEN, juste: 0, options: [{ t: "−9,0 mJ", e: "aucune" }, { t: "9,0 mJ", e: "er.signe-travail" }, { t: "−18,0 mJ", e: "er.force-constante" }] },
    "pc15-a": { capacites: REGIME, juste: 0, options: [{ t: "pseudo-périodique", e: "aucune" }, { t: "périodique", e: "er.em-frottement" }, { t: "apériodique", e: "osc.regimes-confondus" }] },
    "pc15-b": { capacites: LIEN, juste: 0, options: [{ t: "5,25 mJ", e: "aucune" }, { t: "−5,25 mJ", e: "er.signe-travail" }, { t: "2,25 mJ", e: "er.carre-difference" }] },
    "pc15-c": { capacites: PERTE, juste: 0, options: [{ t: "−5,25 mJ", e: "aucune" }, { t: "0,00 mJ", e: "er.em-frottement" }, { t: "5,25 mJ", e: "er.frottement-rend" }] },
    "sm23-a": { capacites: EM, juste: 0, options: [{ t: "½·m·g·a", e: "aucune" }, { t: "m·g·a", e: "er.epp" }, { t: "m·g·x", e: "er.epp" }] },
    "sm23-b": { capacites: DIAGK, juste: 0, options: [{ t: "20 g", e: "aucune" }, { t: "10 g", e: "er.epp" }, { t: "80 g", e: "er.epp" }] },
    "sm23-v": { capacites: DIAGEC, juste: 0, options: [{ t: "0,55 m·s⁻¹", e: "aucune" }, { t: "0,89 m·s⁻¹", e: "er.ec-em" }, { t: "0,71 m·s⁻¹", e: "er.echangees" }] },
    retour: { capacites: CONSERVE, juste: 0, options: [{ t: "71 % de Xm", e: "aucune" }, { t: "50 % de Xm", e: "er.moitie" }, { t: "87 % de Xm", e: "inattention" }] },
  },
  gabarits: {
    "er-epe": {
      capacites: ["pc-sm 1.4.5.2", "pc-pc 1.4.5.2", "pc-svt 1.4.4.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "½ oublié": "er.demi",
        "cm non convertis": "inattention",
        "carré oublié": "er.carre",
        "énergie de pesanteur calculée": "er.epe-masse",
        "écart double, énergie double": "er.ecart-double",
        "carré mal calculé": "inattention",
        "Eₚₑ dépend de la masse": "er.epe-masse",
        "racine oubliée": "inattention",
        "sens inversé": "inattention",
        "K mis au carré": "inattention",
      },
    },
    "er-travail": {
      capacites: ["pc-sm 1.4.5.1", "pc-pc 1.4.5.1", "pc-svt 1.4.4.1", "pc-sm 1.4.5.3", "pc-pc 1.4.5.3", "pc-svt 1.4.4.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "la moitié du trajet comptée": "inattention",
        "signe du travail": "er.signe-travail",
        "½ oublié": "er.force-constante",
        "cm non convertis": "inattention",
        "carré de la différence": "er.carre-difference",
      },
    },
    "er-vitesse": {
      capacites: ["pc-sm 1.4.5.4", "pc-pc 1.4.5.4", "pc-svt 1.4.4.4", "pc-sm 1.4.5.5", "pc-pc 1.4.5.5", "pc-svt 1.4.4.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "½ oublié": "er.demi",
        "grammes non convertis": "inattention",
        "Eₘ prise pour E_c": "er.ec-em",
        "vitesse proportionnelle à la distance": "er.moitie",
        "E_c et Eₚₑ échangées": "er.echangees",
        "partage mal posé": "inattention",
        "différence mise au carré": "er.carre-difference",
        "soustraction mal posée": "inattention",
      },
    },
    "er-diagramme-x": {
      capacites: ["pc-sm 1.4.5.2", "pc-pc 1.4.5.2", "pc-svt 1.4.4.2", "pc-sm 1.4.5.4", "pc-pc 1.4.5.4", "pc-svt 1.4.4.4", "pc-sm 1.4.5.5", "pc-pc 1.4.5.5", "pc-svt 1.4.4.5", "pc-sm 1.4.5.6", "pc-pc 1.4.5.6", "pc-svt 1.4.4.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "nombre imprimé pris pour la valeur lue": "er.graduation",
        "largeur totale prise pour Xₘ": "er.largeur",
        "½ oublié": "er.demi",
        "unités non converties": "inattention",
        "E_c et Eₚₑ échangées": "er.echangees",
        "moitié du chemin, moitié de l’énergie": "er.moitie",
        "Eₘ supposée variable": "er.mauvaise-energie",
        "chaque énergie supposée constante": "er.mauvaise-energie",
      },
    },
    "er-diagramme-x2": {
      capacites: ["pc-sm 1.4.5.2", "pc-pc 1.4.5.2", "pc-svt 1.4.4.2", "pc-sm 1.4.5.4", "pc-pc 1.4.5.4", "pc-svt 1.4.4.4", "pc-sm 1.4.5.6", "pc-pc 1.4.5.6", "pc-svt 1.4.4.6", "pc-sm 1.4.4.11", "pc-pc 1.4.4.11", "pc-svt 1.4.3.11"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "unités de la pente": "inattention",
        "½ oublié": "er.demi",
        "pente divisée au lieu de doublée": "er.demi",
        "carré oublié": "er.carre",
        "2π oublié": "osc.deux-pi",
        "cm non convertis": "inattention",
      },
    },
    "er-diagramme-t": {
      capacites: ["pc-sm 1.4.5.3", "pc-pc 1.4.5.3", "pc-svt 1.4.4.3", "pc-sm 1.4.5.4", "pc-pc 1.4.5.4", "pc-svt 1.4.4.4", "pc-sm 1.4.5.6", "pc-pc 1.4.5.6", "pc-svt 1.4.4.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "Eₘ prise pour E_c": "er.ec-em",
        "E_c et Eₚₑ échangées": "er.echangees",
        "croisement pris pour Eₘ": "inattention",
        "période de l’énergie prise pour T₀": "er.periode-energie",
        "½ oublié": "er.demi",
        "signe du travail": "er.signe-travail",
      },
    },
    "er-amorti": {
      capacites: ["pc-sm 1.4.5.3", "pc-pc 1.4.5.3", "pc-svt 1.4.4.3", "pc-sm 1.4.5.5", "pc-pc 1.4.5.5", "pc-svt 1.4.4.5", "pc-sm 1.4.4.3", "pc-pc 1.4.4.3", "pc-svt 1.4.3.3"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "régime apériodique mal reconnu": "osc.regimes-confondus",
        "le frottement oublié": "er.em-frottement",
        "signe du travail": "er.signe-travail",
        "carré de la différence": "er.carre-difference",
        "½ oublié": "er.demi",
        "cm non convertis": "inattention",
        "le frottement rend de l’énergie": "er.frottement-rend",
        "le travail mal attribué": "er.mauvaise-energie",
      },
    },
  },
};
