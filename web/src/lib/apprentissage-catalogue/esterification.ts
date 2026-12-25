/**
 * Catalogue d'apprentissage de la leçon `esterification` (format v3)
 * et de ses 9 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/esterification-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/esterification.js` (les libellés `erreur`,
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

const GROUPE = ["pc-pc 2.4.1.1", "pc-sm 2.4.1.1", "pc-svt 2.4.8.1"];
const EQUA = ["pc-pc 2.4.1.2", "pc-sm 2.4.1.2", "pc-svt 2.4.8.2"];
const REMONTE = ["pc-pc 2.4.1.3", "pc-sm 2.4.1.3", "pc-svt 2.4.8.3"];
const NOM = ["pc-pc 2.4.1.4", "pc-sm 2.4.1.4", "pc-svt 2.4.8.4"];
const LIM = ["pc-pc 2.4.1.5", "pc-sm 2.4.1.5", "pc-svt 2.4.8.5"];
const CATA = ["pc-pc 2.4.1.6", "pc-sm 2.4.1.6", "pc-svt 2.4.8.7"];
const DEPL = ["pc-pc 2.4.1.7", "pc-sm 2.4.1.7", "pc-svt 2.4.8.8"];
const COMPO = ["pc-pc 2.4.1.8", "pc-sm 2.4.1.8", "pc-svt 2.4.8.9"];
const K = ["pc-pc 2.2.2.4", "pc-sm 2.2.2.4", "pc-svt 2.4.8.6"];
const RDT = ["pc-pc 2.4.2.6", "pc-sm 2.4.2.6", "pc-svt 2.4.9.6"];

export const ESTERIFICATION: CatalogueLecon = {
  lecon: "esterification",
  matiere: "physique",
  signature:
    "quatre-leviers,sav-acide,sav-critere,groupes,equation,nommer,remonter,hydrolyse,temps,lente-limitee,composition,depart-ester,dynamique,eau-compte,k-quatre,k-hydrolyse,calcul-xeq,rappel,protocole,trace-cata,catalyseur-pari,chauffer,exces-pari,exces-qr,exces-calcul,rendement,curseur,copie-k,eau-pari,plus-vite-plus-loin,bac23-geste,bac23-compo,bac23-ajout,bac13-k,bac13-exces,bac12-rendement,bac12-methodes,bac-redige,retour,fin",
  questions: {
    "quatre-leviers": { capacites: [], juste: null, options: [{ t: "chauffer, ou ajouter un catalyse", e: "aucune" }, { t: "doubler l’alcool, ou enlever l’e", e: "aucune" }, { t: "faire l’un des quatre, au choix", e: "aucune" }] },
    "sav-acide": { capacites: NOM, juste: 0, options: [{ t: "l’acide propanoïque", e: "aucune" }, { t: "l’acide éthanoïque", e: "eh.carbone-co" }, { t: "le propan-1-ol", e: "eh.acide-alcool" }] },
    "sav-critere": { capacites: K, juste: 0, options: [{ t: "dans le sens direct", e: "aucune" }, { t: "dans le sens inverse", e: "aucune" }, { t: "dans aucun sens", e: "aucune" }] },
    groupes: { capacites: GROUPE, juste: 0, options: [{ t: "CH₃–CO–O–CH₂–CH₃", e: "aucune" }, { t: "CH₃–CH₂–CO–OH", e: "eh.iden" }, { t: "CH₃–CO–O–CO–CH₃", e: "eh.iden" }] },
    equation: { capacites: EQUA, juste: 0, options: [{ t: "CH₃–CO–O–CH₂–CH₃ + H₂O", e: "aucune" }, { t: "CH₃–CO–O–CH₂–CH₃ + H₂", e: "eh.eau" }, { t: "CH₃–CH₂–CO–O–CH₃ + H₂O", e: "eh.acide-alcool" }] },
    nommer: { capacites: NOM, juste: 0, options: [{ t: "propanoate de méthyle", e: "aucune" }, { t: "méthanoate de propyle", e: "eh.nom" }, { t: "éthanoate de méthyle", e: "eh.carbone-co" }] },
    remonter: { capacites: REMONTE, juste: 0, options: [{ t: "l’acide méthanoïque et l’éthanol", e: "aucune" }, { t: "l’acide éthanoïque et le méthano", e: "eh.nom" }, { t: "l’acide propanoïque et le méthan", e: "aucune" }] },
    hydrolyse: { capacites: EQUA, juste: 0, options: [{ t: "CH₃–CH₂–CO–OH + CH₃–OH", e: "aucune" }, { t: "CH₃–CO–OH + CH₃–CH₂–OH", e: "eh.carbone-co" }, { t: "CH₃–CH₂–OH + H–CO–OH", e: "eh.acide-alcool" }] },
    "lente-limitee": { capacites: LIM, juste: 0, options: [{ t: "lente et limitée", e: "aucune" }, { t: "lente et totale", e: "eh.tot" }, { t: "rapide et limitée", e: "aucune" }] },
    composition: { capacites: COMPO, juste: 0, options: [{ t: "0,33 mol d’acide", e: "aucune" }, { t: "0,67 mol d’acide", e: "eh.xmax" }, { t: "0 mol d’acide", e: "eh.tot" }] },
    "depart-ester": { capacites: [], juste: null, options: [{ t: "presque plus d’ester : l’eau le", e: "aucune" }, { t: "les mêmes quantités que dans l’a", e: "aucune" }, { t: "presque toujours 1 mol d’ester", e: "aucune" }] },
    dynamique: { capacites: LIM, juste: 0, options: [{ t: "les deux réactions se compensent", e: "aucune" }, { t: "les deux réactions sont arrêtées", e: "eh.arret" }, { t: "les molécules ne se rencontrent", e: "eh.obst" }] },
    "eau-compte": { capacites: K, juste: 0, options: [{ t: "n(ester) × n(eau) / (n(acide) ×", e: "aucune" }, { t: "n(ester) / (n(acide) × n(alcool)", e: "eh.eau" }, { t: "n(acide) × n(alcool) / (n(ester)", e: "eh.khyd" }] },
    "k-quatre": { capacites: K, juste: 0, options: [{ t: "K = 4", e: "aucune" }, { t: "K = 2", e: "eh.alg" }, { t: "K = 0,25", e: "eh.khyd" }] },
    "k-hydrolyse": { capacites: K, juste: 0, options: [{ t: "0,25", e: "aucune" }, { t: "4", e: "eh.khyd" }, { t: "−4", e: "eh.khyd" }] },
    rappel: { capacites: K, juste: 1, options: [{ t: "33 %", e: "inattention" }, { t: "67 %", e: "aucune" }, { t: "80 %", e: "eh.n0" }] },
    protocole: { capacites: CATA, juste: 0, options: [{ t: "quand aucune des deux ne change", e: "aucune" }, { t: "au bout d’un jour, pour les deux", e: "eh.cinth" }, { t: "dès que le ballon catalysé ne ch", e: "eh.cinth" }] },
    "catalyseur-pari": { capacites: [], juste: null, options: [{ t: "monte plus vite, et finit plus h", e: "aucune" }, { t: "monte plus vite, et finit au mêm", e: "aucune" }, { t: "monte aussi vite, et finit plus", e: "aucune" }] },
    chauffer: { capacites: CATA, juste: 0, options: [{ t: "on arrive plus tôt au même palie", e: "aucune" }, { t: "on arrive plus tôt, et plus haut", e: "eh.chauf" }, { t: "on arrive en même temps, mais pl", e: "eh.chauf" }] },
    "exces-pari": { capacites: [], juste: null, options: [{ t: "toujours 0,67 mol d’ester", e: "aucune" }, { t: "entre 0,67 et 1,00 mol d’ester", e: "aucune" }, { t: "1,33 mol d’ester, soit le double", e: "aucune" }] },
    "exces-qr": { capacites: DEPL, juste: 0, options: [{ t: "Qr = 1,0", e: "aucune" }, { t: "Qr = 4,0", e: "eh.kq" }, { t: "Qr = 1,3", e: "eh.reste" }] },
    "exces-calcul": { capacites: COMPO, juste: 0, options: [{ t: "0,85 mol : x ne dépasse pas 1,00", e: "aucune" }, { t: "3,15 mol : la plus grande", e: "eh.racine" }, { t: "les deux : elles vérifient l’équ", e: "eh.racine" }] },
    "copie-k": { capacites: K, juste: 2, options: [{ t: "La ligne 1", e: "aucune" }, { t: "La ligne 2", e: "aucune" }, { t: "La ligne 3", e: "aucune" }] },
    "eau-pari": { capacites: [], juste: null, options: [{ t: "s’arrête encore à 0,67 mol", e: "aucune" }, { t: "dépasse 0,67 mol et monte vers 1", e: "aucune" }, { t: "baisse, puisqu’on retire un prod", e: "aucune" }] },
    "plus-vite-plus-loin": { capacites: DEPL, juste: 0, options: [{ t: "chauffer et ajouter de l’acide s", e: "aucune" }, { t: "doubler la quantité d’alcool au", e: "eh.cinth" }, { t: "retirer l’eau à mesure qu’elle s", e: "eh.cinth" }] },
    "bac23-geste": { capacites: CATA, juste: 0, options: [{ t: "voir quelle courbe atteint son p", e: "aucune" }, { t: "voir quelle courbe a le palier l", e: "eh.cata" }, { t: "comparer les quantités de départ", e: "eh.courbe" }] },
    "bac23-ajout": { capacites: DEPL, juste: 0, options: [{ t: "environ 70 %", e: "aucune" }, { t: "environ 67 %", e: "eh.n0" }, { t: "environ 63 %", e: "eh.rdt" }] },
    "bac13-k": { capacites: K, juste: 0, options: [{ t: "K ≈ 4,1", e: "aucune" }, { t: "K ≈ 2,0", e: "eh.alg" }, { t: "K ≈ 0,24", e: "eh.khyd" }] },
    "bac13-exces": { capacites: K, juste: 0, options: [{ t: "78,5² / (71,5 × 21,5) ≈ 4,0", e: "aucune" }, { t: "78,5² / (21,5 × 21,5) ≈ 13", e: "eh.reste" }, { t: "78,5 / (71,5 × 21,5) ≈ 0,05", e: "eh.alg" }] },
    "bac12-rendement": { capacites: RDT, juste: 0, options: [{ t: "r ≈ 4,1 %", e: "aucune" }, { t: "r ≈ 5,2 %", e: "eh.rdt-masse" }, { t: "r ≈ 67 %", e: "eh.n0" }] },
    "bac12-methodes": { capacites: DEPL, juste: 0, options: [{ t: "un réactif en excès ; l’eau enle", e: "aucune" }, { t: "un catalyseur ; un chauffage plu", e: "eh.cata" }, { t: "un catalyseur ; un réactif en ex", e: "eh.cata" }] },
    retour: { capacites: DEPL, juste: 0, options: [{ t: "4 mol d’éthanol et de l’acide su", e: "aucune" }, { t: "1 mol d’éthanol et de l’acide su", e: "eh.tot" }, { t: "4 mol d’éthanol à froid, sans ca", e: "eh.cinth" }] },
  },
  gabarits: {
    "est-groupes": {
      capacites: ["pc-pc 2.4.1.1", "pc-sm 2.4.1.1", "pc-svt 2.4.8.1"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "acide pris pour un ester": "eh.iden",
        "anhydride pris pour un ester": "eh.iden",
        "alcool pris pour un acide": "eh.iden",
        "ester pris pour un acide": "eh.iden",
      },
    },
    "est-nommer": {
      capacites: ["pc-pc 2.4.1.4", "pc-sm 2.4.1.4", "pc-svt 2.4.8.4"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "les deux parties du nom échangées": "eh.nom",
        "le carbone du CO oublié": "eh.carbone-co",
      },
    },
    "est-equation": {
      capacites: ["pc-pc 2.4.1.2", "pc-sm 2.4.1.2", "pc-svt 2.4.8.2", "pc-pc 2.4.1.3", "pc-sm 2.4.1.3", "pc-svt 2.4.8.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "les deux parties du nom échangées": "eh.nom",
        "acide et alcool mal identifiés": "eh.acide-alcool",
        "l’eau oubliée dans l’équation": "eh.eau",
      },
    },
    "est-k": {
      capacites: ["pc-pc 2.2.2.4", "pc-sm 2.2.2.4", "pc-svt 2.4.8.6", "pc-pc 2.4.1.8", "pc-sm 2.4.1.8", "pc-svt 2.4.8.9"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "racine carrée oubliée": "eh.alg",
        "avancement final pris égal au maximal": "eh.xmax",
        "quotient renversé": "eh.khyd",
        "l’eau absente du quotient": "eh.eau",
      },
    },
    "est-exces": {
      capacites: ["pc-pc 2.4.1.7", "pc-sm 2.4.1.7", "pc-svt 2.4.8.8", "pc-pc 2.4.1.8", "pc-sm 2.4.1.8", "pc-svt 2.4.8.9", "pc-pc 2.2.2.4", "pc-sm 2.2.2.4", "pc-svt 2.4.8.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "excès sans effet": "eh.exces",
        "racine impossible gardée": "eh.racine",
        "quantité restante mal comptée": "eh.reste",
      },
    },
    "est-ajout": {
      capacites: ["pc-pc 2.4.1.7", "pc-sm 2.4.1.7", "pc-svt 2.4.8.8", "pc-pc 2.4.1.8", "pc-sm 2.4.1.8", "pc-svt 2.4.8.9", "pc-pc 2.2.2.4", "pc-sm 2.2.2.4", "pc-svt 2.4.8.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "quotient de réaction confondu avec K": "eh.kq",
        "quantité restante mal comptée": "eh.reste",
        "sens contraire": "aucune",
        "rendement sur le réactif en excès": "eh.rdt",
      },
    },
    "est-rendement": {
      capacites: ["pc-pc 2.4.2.6", "pc-sm 2.4.2.6", "pc-svt 2.4.9.6", "pc-pc 2.4.1.8", "pc-sm 2.4.1.8", "pc-svt 2.4.8.9"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "rendement sur le réactif en excès": "eh.rdt",
        "rendement sur le total": "eh.rdt",
        "rapport de masses": "eh.rdt-masse",
      },
    },
    "est-dosage": {
      capacites: ["pc-pc 2.4.1.8", "pc-sm 2.4.1.8", "pc-svt 2.4.8.9", "pc-pc 2.4.1.7", "pc-sm 2.4.1.7", "pc-svt 2.4.8.8"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "millilitres non convertis": "inattention",
        "acide restant pris pour l’avancement": "eh.xmax",
      },
    },
    "est-leviers": {
      capacites: ["pc-pc 2.4.1.5", "pc-sm 2.4.1.5", "pc-svt 2.4.8.5", "pc-pc 2.4.1.6", "pc-sm 2.4.1.6", "pc-svt 2.4.8.7", "pc-pc 2.4.1.7", "pc-sm 2.4.1.7", "pc-svt 2.4.8.8"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "équilibre vu comme un arrêt": "eh.arret",
        "vitesse et quantité finale confondues": "eh.cinth",
        "catalyseur qui donne plus d’ester": "eh.cata",
        "chaleur qui donne plus d’ester": "eh.chauf",
      },
    },
  },
};
