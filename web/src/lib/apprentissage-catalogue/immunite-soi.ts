/**
 * Catalogue d'apprentissage de la leçon `immunite-soi` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/immunite-soi-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/immunite-soi.js` (les libellés `erreur`,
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

const SOI = ["svt-svt 5.1.1"];
const MAR = ["svt-svt 5.1.2"];
const GEN = ["svt-svt 5.1.3"];
const INF = ["svt-svt 5.2.1"];
const DEF = ["svt-svt 5.2.2"];
const RAI = ["svt-svt 5.2.4"];

export const IMMUNITE_SOI: CatalogueLecon = {
  lecon: "immunite-soi",
  matiere: "svt",
  signature:
    "jumeau-pari,sav-genes,sav-noyau,greffes-lire,greffes-cause,region-pari,cmh-def,cmh-ou,peptides,montre-pari,cmh-genes,fratrie-pari,fratrie-compte,hybrides,abo-lire,abo-don,abo-rein,inconnus,tri,rappel,epine-pari,signes,sortie,avale-pari,phago-ordre,serum-pari,serum-temoin,complement,protocole,bloque-pari,pont,schema,bac24-geste,bac24-copie,seul16,partie-un,bac-redige,retour,fin",
  questions: {
    "jumeau-pari": { capacites: [], juste: null, options: [{ t: "La taille et la forme de l’organ", e: "aucune" }, { t: "Des molécules, à la surface des", e: "aucune" }, { t: "L’ADN, dans le noyau des cellule", e: "aucune" }] },
    "sav-genes": { capacites: [], juste: 0, options: [{ t: "De leurs allèles, qui sont diffé", e: "aucune" }, { t: "De leurs ribosomes, qui sont dif", e: "aucune" }, { t: "De leurs codes génétiques, diffé", e: "aucune" }] },
    "sav-noyau": { capacites: [], juste: 0, options: [{ t: "Copier un gène en ARN", e: "aucune" }, { t: "Transporter du dioxygène", e: "aucune" }, { t: "Circuler dans le sang", e: "aucune" }] },
    "greffes-lire": { capacites: SOI, juste: 0, options: [{ t: "A sur A, et B sur B", e: "aucune" }, { t: "A sur B, et B sur A", e: "ims.operation" }, { t: "A sur A, et A sur B", e: "inattention" }] },
    "greffes-cause": { capacites: SOI, juste: 0, options: [{ t: "Des gènes différents chez les de", e: "aucune" }, { t: "Une souche plus fragile que l’au", e: "aucune" }, { t: "Le passage d’un animal à un autr", e: "ims.operation" }] },
    "region-pari": { capacites: [], juste: null, options: [{ t: "Gardée : presque tous les gènes", e: "aucune" }, { t: "Gardée : une si petite région ch", e: "aucune" }, { t: "Rejetée : toute peau d’un autre", e: "aucune" }, { t: "Rejetée : cette région suffit à", e: "aucune" }] },
    "cmh-ou": { capacites: MAR, juste: 0, options: [{ t: "Celles qui ont un noyau", e: "aucune" }, { t: "Celles qui défendent le corps", e: "ims.abo-cmh" }, { t: "Celles qui circulent dans le san", e: "aucune" }] },
    peptides: { capacites: MAR, juste: 0, options: [{ t: "Des protéines de la cellule elle", e: "aucune" }, { t: "Des protéines du liquide autour", e: "aucune" }, { t: "Des protéines d’une cellule vois", e: "aucune" }] },
    "montre-pari": { capacites: [], juste: null, options: [{ t: "Rien de neuf : le virus reste ca", e: "aucune" }, { t: "Le même CMH, avec des peptides d", e: "aucune" }, { t: "Un autre CMH, avec les mêmes pep", e: "aucune" }] },
    "cmh-genes": { capacites: GEN, juste: 0, options: [{ t: "Les deux allèles s’expriment", e: "aucune" }, { t: "L’allèle dominant s’exprime seul", e: "ims.dominance" }, { t: "Un allèle s’exprime, au hasard", e: "aucune" }] },
    "fratrie-pari": { capacites: [], juste: null, options: [{ t: "C’est sûr : ils ont les mêmes pa", e: "aucune" }, { t: "Une chance sur deux", e: "aucune" }, { t: "Une chance sur quatre", e: "aucune" }] },
    hybrides: { capacites: SOI, juste: 0, options: [{ t: "Quand il porte un CMH absent che", e: "aucune" }, { t: "Quand il lui manque un CMH du re", e: "ims.manque" }, { t: "Quand son CMH diffère de celui d", e: "aucune" }] },
    "abo-lire": { capacites: SOI, juste: 0, options: [{ t: "Du groupe A", e: "aucune" }, { t: "Du groupe B", e: "ims.marqueur-anticorps" }, { t: "Du groupe AB", e: "inattention" }, { t: "Du groupe O", e: "ims.marqueur-anticorps" }] },
    "abo-don": { capacites: [], juste: null, options: [{ t: "Détruits : son plasma vise le ma", e: "aucune" }, { t: "Gardés : le blessé n’a aucun mar", e: "aucune" }, { t: "Détruits : deux groupes ne vont", e: "aucune" }] },
    "abo-rein": { capacites: [], juste: null, options: [{ t: "Gardé : les deux ont le même gro", e: "aucune" }, { t: "Rejeté : un rein n’a pas de marq", e: "aucune" }, { t: "Rejeté : d’autres marqueurs sont", e: "aucune" }] },
    inconnus: { capacites: GEN, juste: 0, options: [{ t: "Chaque gène du CMH a beaucoup d’", e: "aucune" }, { t: "Chaque personne a ses propres gè", e: "aucune" }, { t: "Chaque infection modifie les gèn", e: "ims.support-peptide" }] },
    rappel: { capacites: MAR, juste: 0, options: [{ t: "Chez l’inconnu, le CMH ; chez l’", e: "aucune" }, { t: "Chez l’inconnu, des peptides ; c", e: "ims.support-peptide" }, { t: "Chez l’inconnu, le CMH ; chez l’", e: "ims.support-peptide" }] },
    "epine-pari": { capacites: [], juste: null, options: [{ t: "La larve inchangée : une épine n", e: "aucune" }, { t: "Des cellules mobiles, venues ent", e: "aucune" }, { t: "Un liquide clair, qui a commencé", e: "aucune" }] },
    sortie: { capacites: DEF, juste: 0, options: [{ t: "Des phagocytes passent du sang a", e: "aucune" }, { t: "Des phagocytes naissent dans le", e: "aucune" }, { t: "Des phagocytes meurent dans le s", e: "inattention" }] },
    "avale-pari": { capacites: [], juste: null, options: [{ t: "Il avale les deux, dès la premiè", e: "aucune" }, { t: "Il en avale une, celle qu’il sai", e: "aucune" }, { t: "Il attend : il doit d’abord les", e: "aucune" }] },
    "serum-pari": { capacites: [], juste: null, options: [{ t: "Elles survivent : cet animal n’e", e: "aucune" }, { t: "Elles meurent : ce sérum apporte", e: "aucune" }, { t: "Elles meurent : ce sérum rend ce", e: "aucune" }] },
    "serum-temoin": { capacites: RAI, juste: 0, options: [{ t: "Des bactéries et le sérum frais", e: "aucune" }, { t: "Des bactéries et le sérum chauff", e: "ims.temoin" }, { t: "Du sérum frais seul, sans bactér", e: "ims.temoin" }] },
    protocole: { capacites: RAI, juste: 0, options: [{ t: "Deux lots infectés, dont un seul", e: "aucune" }, { t: "Deux lots avec le produit, dont", e: "ims.temoin" }, { t: "Un lot infecté, observé avant pu", e: "ims.temoin" }] },
    "bloque-pari": { capacites: [], juste: null, options: [{ t: "Moins : l’inflammation les renda", e: "aucune" }, { t: "Plus : les phagocytes arrivent m", e: "aucune" }, { t: "Autant : l’inflammation n’est qu", e: "aucune" }] },
    pont: { capacites: MAR, juste: 0, options: [{ t: "Du non-soi, porté par une molécu", e: "aucune" }, { t: "Du soi, porté par une molécule d", e: "ims.support-peptide" }, { t: "Du non-soi, porté par une molécu", e: "ims.support-peptide" }] },
    "bac24-geste": { capacites: RAI, juste: 0, options: [{ t: "Repérer ce qui change d’un lot à", e: "aucune" }, { t: "Expliquer comment le THC agit su", e: "ims.expliquer-comparer" }, { t: "Comparer la tumeur et la rate du", e: "inattention" }] },
    retour: { capacites: SOI, juste: 0, options: [{ t: "Le rein porte un bloc absent che", e: "aucune" }, { t: "Il manque au rein un bloc présen", e: "ims.manque" }, { t: "Le rein est plus âgé que le corp", e: "aucune" }] },
  },
  gabarits: {
    "soi-greffes": {
      capacites: ["svt-svt 5.1.1"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "ce qui manque au greffon pris pour la cause": "ims.manque",
        "le rejet jugé sur la ressemblance": "ims.dose",
        "le rejet attribué à l’opération ou à l’animal": "ims.operation",
      },
    },
    "soi-membrane": {
      capacites: ["svt-svt 5.1.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "une cellule saine crue modifiée": "aucune",
        "la cellule d’un autre crue du soi": "aucune",
        "une idée sans rapport avec la question": "aucune",
        "le support et le peptide confondus": "ims.support-peptide",
        "ABO, CMH et anticorps confondus": "ims.abo-cmh",
        "un microbe entré cru invisible": "ims.virus-cache",
      },
    },
    "soi-abo": {
      capacites: ["svt-svt 5.1.1"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "goutte mal lue": "inattention",
        "marqueur et anticorps échangés": "ims.marqueur-anticorps",
        "le marqueur du receveur visé au lieu de celui du donneur": "ims.donneur-vise",
      },
    },
    "soi-haplotypes": {
      capacites: ["svt-svt 5.1.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "cases mal comptées": "inattention",
        "la même famille crue identique": "ims.fratrie",
        "un allèle du CMH cru dominant": "ims.dominance",
      },
    },
    "inn-signes": {
      capacites: ["svt-svt 5.2.1", "svt-svt 5.2.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "cause et signe mal associés": "aucune",
        "pas de microbe, donc pas de réaction": "ims.sans-microbe",
        "une idée sans rapport avec la question": "aucune",
        "les cellules oubliées dans l’inflammation": "ims.sans-cellules",
      },
    },
    "inn-phagocytose": {
      capacites: ["svt-svt 5.2.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "étape de la phagocytose mal placée": "aucune",
        "la première défense crue spécifique": "ims.premiere-specifique",
        "une idée sans rapport avec la question": "aucune",
      },
    },
    "inn-tubes": {
      capacites: ["svt-svt 5.2.2", "svt-svt 5.2.4"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "les deux lots échangés": "inattention",
        "valeurs lues sans comparer": "ims.expliquer-comparer",
        "expliquer au lieu de déduire": "ims.expliquer-comparer",
        "témoin mal choisi": "ims.temoin",
        "le complément pris pour un anticorps": "ims.complement-anticorps",
      },
    },
    "soi-partie-un": {
      capacites: ["svt-svt 5.1.1", "svt-svt 5.1.3", "svt-svt 5.2.1", "svt-svt 5.2.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "une idée sans rapport avec la question": "aucune",
        "la première défense crue spécifique": "ims.premiere-specifique",
        "le complément pris pour un anticorps": "ims.complement-anticorps",
        "ABO, CMH et anticorps confondus": "ims.abo-cmh",
        "la même famille crue identique": "ims.fratrie",
        "un allèle du CMH cru dominant": "ims.dominance",
        "une personne confondue avec la population": "aucune",
        "le support et le peptide confondus": "ims.support-peptide",
      },
    },
  },
};
