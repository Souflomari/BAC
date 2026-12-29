/**
 * Catalogue d'apprentissage de la leçon `radioactivite` (format v3)
 * et de ses 12 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/radioactivite-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/radioactivite.js` (les libellés `erreur`,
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

const COMPO = ["pc-pc 1.2.1.1", "pc-sm 1.2.1.1", "pc-svt 1.2.1.1"];
const NZ = ["pc-pc 1.2.1.4", "pc-sm 1.2.1.4", "pc-svt 1.2.1.4"];
const DESINT = ["pc-pc 1.2.1.8", "pc-sm 1.2.1.8", "pc-svt 1.2.1.8"];
const LOI = ["pc-pc 1.2.1.10", "pc-sm 1.2.1.10", "pc-svt 1.2.1.10"];
const DEMI = ["pc-pc 1.2.1.12", "pc-sm 1.2.1.12", "pc-svt 1.2.1.12"];
const REL = ["pc-pc 1.2.1.13", "pc-sm 1.2.1.13", "pc-svt 1.2.1.13"];
const UNITES = ["pc-pc 1.2.1.11", "pc-sm 1.2.1.11", "pc-svt 1.2.1.11", "pc-pc 1.2.1.14", "pc-sm 1.2.1.14", "pc-svt 1.2.1.14"];
const DATER = ["pc-pc 1.2.1.15", "pc-sm 1.2.1.15", "pc-svt 1.2.1.15"];
const ACTIVITE = ["pc-pc 1.2.1.10", "pc-sm 1.2.1.10", "pc-svt 1.2.1.10", "pc-pc 1.2.1.11", "pc-sm 1.2.1.11", "pc-svt 1.2.1.11"];

export const RADIOACTIVITE: CatalogueLecon = {
  lecon: "radioactivite",
  matiere: "physique",
  signature:
    "crane,horloge-cachee,ton-atome,dessine,compare,foules,v-part,marche2,duel,demivie,demi-n,erreur,ruther,v-demivie,sav-test,sav-atome,sav-notation,c14,spontanee,chauffe,soddy,alpha,betaplus,gamma,nz,v-isotopes,v-ecrire,rappel,deltaN,dNdt,x-test,expo,verif,ln,ln2,activite,a-lambda,a-n0,masse,tau,v-tau,horloge,pari30,lecture,litteral,an,irhoud,v-datation,sol,silex,bac-ecrire,bac-lire,bac-n0,bac-geste,bac-copie,bac-redige,metier,fin",
  questions: {
    crane: { capacites: [], juste: null, options: [{ t: "Quelques milliers d’années", e: "aucune" }, { t: "Quelques dizaines de milliers d’", e: "aucune" }, { t: "Quelques centaines de milliers d", e: "aucune" }] },
    foules: { capacites: [], juste: null, options: [{ t: "encore plus écartées : plus d’at", e: "aucune" }, { t: "écartées comme ici", e: "aucune" }, { t: "confondues : une seule courbe", e: "aucune" }] },
    "v-part": { capacites: LOI, juste: 0, options: [{ t: "Environ 50", e: "aucune" }, { t: "Environ 100", e: "rad.part-du-depart" }, { t: "Environ 200", e: "aucune" }] },
    marche2: { capacites: [], juste: null, options: [{ t: "moins longtemps : il y en a moin", e: "aucune" }, { t: "exactement autant : c’est encore", e: "aucune" }, { t: "plus longtemps : les derniers ré", e: "aucune" }] },
    duel: { capacites: [], juste: 0, options: [{ t: "plus étroite que la première", e: "aucune" }, { t: "plus large que la première", e: "aucune" }, { t: "de la même largeur", e: "aucune" }] },
    erreur: { capacites: DEMI, juste: 2, options: [{ t: "La ligne 1", e: "aucune" }, { t: "La ligne 2", e: "aucune" }, { t: "La ligne 3", e: "aucune" }] },
    ruther: { capacites: [], juste: null, options: [{ t: "Vers 1 min 30 s", e: "aucune" }, { t: "Vers 2 min", e: "aucune" }, { t: "Vers 4 min", e: "aucune" }] },
    "v-demivie": { capacites: DEMI, juste: 0, options: [{ t: "N0/16", e: "aucune" }, { t: "N0/4", e: "rad.puissance-demivies" }, { t: "15N0/16", e: "rad.restants-desintegres" }, { t: "0", e: "aucune" }] },
    "sav-test": { capacites: COMPO, juste: 0, options: [{ t: "6 protons et 8 neutrons", e: "aucune" }, { t: "6 protons et 14 neutrons", e: "noy.composition" }, { t: "14 protons et 6 neutrons", e: "noy.composition" }, { t: "8 protons et 6 neutrons", e: "aucune" }] },
    c14: { capacites: [], juste: null, options: [{ t: "Toujours du carbone 14", e: "aucune" }, { t: "De l’azote 14 : 7 protons, 7 neu", e: "aucune" }, { t: "Du carbone 13 : il a perdu un nu", e: "aucune" }] },
    spontanee: { capacites: [], juste: 0, options: [{ t: "Deux échantillons identiques : j", e: "aucune" }, { t: "Un seul échantillon : je le chau", e: "aucune" }, { t: "Deux éléments différents : je ch", e: "aucune" }] },
    chauffe: { capacites: [], juste: null, options: [{ t: "plus vite que celle du témoin", e: "aucune" }, { t: "comme celle du témoin", e: "aucune" }, { t: "plus lentement que celle du témo", e: "aucune" }] },
    alpha: { capacites: [], juste: null, options: [{ t: "Il perd 4 nucléons, et garde ses", e: "aucune" }, { t: "Il perd 4 nucléons, dont 2 proto", e: "aucune" }, { t: "Il perd 2 nucléons, dont 2 proto", e: "aucune" }] },
    betaplus: { capacites: [], juste: null, options: [{ t: "Z augmente de 1", e: "aucune" }, { t: "Z diminue de 1", e: "aucune" }, { t: "Z ne change pas", e: "aucune" }] },
    gamma: { capacites: [], juste: null, options: [{ t: "Il diminue Z de 1", e: "aucune" }, { t: "Il diminue A de 1", e: "aucune" }, { t: "Ni A ni Z", e: "aucune" }] },
    nz: { capacites: NZ, juste: 0, options: [{ t: "β− : un neutron devient un proto", e: "aucune" }, { t: "β+ : un proton devient un neutro", e: "aucune" }, { t: "α : deux protons et deux neutron", e: "aucune" }] },
    "v-isotopes": { capacites: NZ, juste: 0, options: [{ t: "sur la même ligne horizontale, à", e: "aucune" }, { t: "sur la même ligne verticale, plu", e: "aucune" }, { t: "sur la même diagonale, vers l’or", e: "aucune" }] },
    "v-ecrire": { capacites: DESINT, juste: 0, options: [{ t: "⁣234⁣92⁣U", e: "aucune" }, { t: "⁣238⁣93⁣Np", e: "aucune" }, { t: "⁣234⁣94⁣Pu", e: "aucune" }, { t: "⁣238⁣92⁣U", e: "aucune" }] },
    rappel: { capacites: DEMI, juste: 2, options: [{ t: "25 %", e: "rad.restants-desintegres" }, { t: "50 %", e: "aucune" }, { t: "75 %", e: "aucune" }] },
    deltaN: { capacites: LOI, juste: 0, options: [{ t: "λNΔt", e: "aucune" }, { t: "λN0Δt", e: "rad.part-du-depart" }, { t: "λΔt", e: "aucune" }] },
    "x-test": { capacites: [], juste: 0, options: [{ t: "−2e−2t", e: "aucune" }, { t: "e−2t", e: "deriv.u-prime-oublie" }, { t: "−2te−2t", e: "aucune" }] },
    verif: { capacites: LOI, juste: 0, options: [{ t: "−λ N0 e−λt", e: "aucune" }, { t: "N0 e−λt", e: "deriv.u-prime-oublie" }, { t: "−λt N0 e−λt", e: "aucune" }] },
    ln2: { capacites: REL, juste: 0, options: [{ t: "λ t1/2 = ln 2", e: "aucune" }, { t: "λ t1/2 = 2", e: "aucune" }, { t: "λ t1/2 = 1", e: "phys.tau-demivie" }] },
    activite: { capacites: [], juste: null, options: [{ t: "48 par millénaire, toujours", e: "aucune" }, { t: "24 par millénaire", e: "aucune" }, { t: "96 par millénaire", e: "aucune" }] },
    "v-tau": { capacites: DEMI, juste: 2, options: [{ t: "37 %", e: "rad.restants-desintegres" }, { t: "50 %", e: "phys.tau-demivie" }, { t: "63 %", e: "aucune" }] },
    pari30: { capacites: [], juste: null, options: [{ t: "Moins de 5 730 ans", e: "aucune" }, { t: "Entre 5 730 et 11 460 ans", e: "aucune" }, { t: "Plus de 17 190 ans", e: "aucune" }] },
    litteral: { capacites: DATER, juste: 0, options: [{ t: "a0/a1 = eλt1", e: "aucune" }, { t: "a1/a0 = eλt1", e: "rad.signe-log" }, { t: "a1/a0 = −λt1", e: "aucune" }] },
    irhoud: { capacites: [], juste: null, options: [{ t: "Une dizaine : c’est peu, mais me", e: "aucune" }, { t: "Aucun : tous sont partis depuis", e: "aucune" }, { t: "La moitié : cela dépend de la ch", e: "aucune" }] },
    "v-datation": { capacites: DATER, juste: 0, options: [{ t: "le tritium (12,3 ans)", e: "aucune" }, { t: "le carbone 14 (5 730 ans)", e: "aucune" }, { t: "le potassium 40 (1,25 milliard d", e: "aucune" }] },
    sol: { capacites: DEMI, juste: 0, options: [{ t: "Presque pas : il donne toujours", e: "aucune" }, { t: "Beaucoup : il en reste à peine l", e: "aucune" }, { t: "Complètement : il n’en reste plu", e: "aucune" }] },
    "bac-lire": { capacites: DEMI, juste: 0, options: [{ t: "à 2,0 × 106 Bq", e: "aucune" }, { t: "à 2,5 × 106 Bq", e: "aucune" }, { t: "à 1,5 × 106 Bq", e: "phys.tau-demivie" }] },
    "bac-geste": { capacites: [], juste: null, options: [{ t: "J’écris N(t1) = 0,05 N0", e: "aucune" }, { t: "J’écris N(t1) = 0,95 N0", e: "aucune" }, { t: "Je lis t1 sur la courbe", e: "aucune" }] },
  },
  gabarits: {
    "noyau-composition": {
      capacites: ["pc-pc 1.2.1.2", "pc-sm 1.2.1.2", "pc-svt 1.2.1.2", "pc-pc 1.2.1.1", "pc-sm 1.2.1.1", "pc-svt 1.2.1.1", "pc-pc 1.2.1.5", "pc-sm 1.2.1.5", "pc-svt 1.2.1.5"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "Z et A inversés": "noy.composition",
        "nombre de neutrons = A": "noy.composition",
        "autre élément (Z différent)": "aucune",
        "isotopes = même nombre de neutrons": "aucune",
        "radioactivité provoquée ou prévisible": "rad.conditions-exterieures",
        "ion confondu avec noyau radioactif": "aucune",
        "isotopes = même A": "aucune",
      },
    },
    "equation-desintegration": {
      capacites: ["pc-pc 1.2.1.6", "pc-sm 1.2.1.6", "pc-svt 1.2.1.6", "pc-pc 1.2.1.7", "pc-sm 1.2.1.7", "pc-svt 1.2.1.7", "pc-pc 1.2.1.8", "pc-sm 1.2.1.8", "pc-svt 1.2.1.8", "pc-pc 1.2.1.9", "pc-sm 1.2.1.9", "pc-svt 1.2.1.9"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "A conservé à tort en α": "aucune",
        "α ne change que A": "aucune",
        "charge de la particule ajoutée au lieu d’être retranchée": "inattention",
        "type de radioactivité confondu": "aucune",
        "γ change Z ou A": "aucune",
        "particule β comptée comme un nucléon": "aucune",
        "charge de la particule oubliée": "aucune",
        "signe de la charge de la particule": "inattention",
      },
    },
    "fraction-demivies": {
      capacites: ["pc-pc 1.2.1.10", "pc-sm 1.2.1.10", "pc-svt 1.2.1.10", "pc-pc 1.2.1.12", "pc-sm 1.2.1.12", "pc-svt 1.2.1.12"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "N₀/n au lieu de N₀/2ⁿ": "rad.puissance-demivies",
        "restants pris pour désintégrés": "rad.restants-desintegres",
      },
    },
    "lire-demivie-tau": {
      capacites: ["pc-pc 1.2.1.10", "pc-sm 1.2.1.10", "pc-svt 1.2.1.10", "pc-pc 1.2.1.12", "pc-sm 1.2.1.12", "pc-svt 1.2.1.12", "pc-pc 1.2.1.13", "pc-sm 1.2.1.13", "pc-svt 1.2.1.13"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "τ confondu avec t½": "phys.tau-demivie",
        "lire a₀/4 au lieu de a₀/2": "inattention",
        "τ = t½ × ln 2": "inattention",
        "t½ = 1/λ": "phys.tau-demivie",
        "τ donné pour λ": "aucune",
      },
    },
    "lambda-unites": {
      capacites: ["pc-pc 1.2.1.13", "pc-sm 1.2.1.13", "pc-svt 1.2.1.13", "pc-pc 1.2.1.14", "pc-sm 1.2.1.14", "pc-svt 1.2.1.14"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "dimension de λ inversée": "aucune",
        "unités non converties": "inattention",
        "t½ = 1/λ": "phys.tau-demivie",
        "λ = ln 2 × t½": "inattention",
        "τ confondu avec t½": "phys.tau-demivie",
        "τ = t½ × ln 2": "inattention",
      },
    },
    "n0-masse-activite": {
      capacites: ["pc-pc 1.2.1.10", "pc-sm 1.2.1.10", "pc-svt 1.2.1.10", "pc-pc 1.2.1.11", "pc-sm 1.2.1.11", "pc-svt 1.2.1.11", "pc-pc 1.2.1.13", "pc-sm 1.2.1.13", "pc-svt 1.2.1.13"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "unités non converties": "inattention",
        "quantité de matière prise pour N": "aucune",
        "t½ = 1/λ": "phys.tau-demivie",
        "activité prise pour N": "aucune",
      },
    },
    "instant-seuil": {
      capacites: ["pc-pc 1.2.1.10", "pc-sm 1.2.1.10", "pc-svt 1.2.1.10", "pc-pc 1.2.1.13", "pc-sm 1.2.1.13", "pc-svt 1.2.1.13"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "signe du logarithme": "rad.signe-log",
        "décroissance prise pour linéaire": "rad.part-du-depart",
        "restants pris pour désintégrés": "rad.restants-desintegres",
      },
    },
    "desintegres-entre-dates": {
      capacites: ["pc-pc 1.2.1.10", "pc-sm 1.2.1.10", "pc-svt 1.2.1.10", "pc-pc 1.2.1.12", "pc-sm 1.2.1.12", "pc-svt 1.2.1.12"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "N₀/n au lieu de N₀/2ⁿ": "rad.puissance-demivies",
        "désintégrés depuis t = 0 au lieu de entre t₁ et t₂": "aucune",
        "restants pris pour désintégrés": "rad.restants-desintegres",
      },
    },
    "datation-c14": {
      capacites: ["pc-pc 1.2.1.10", "pc-sm 1.2.1.10", "pc-svt 1.2.1.10", "pc-pc 1.2.1.15", "pc-sm 1.2.1.15", "pc-svt 1.2.1.15"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "décroissance prise pour linéaire": "rad.part-du-depart",
        "signe du logarithme": "rad.signe-log",
        "t½ = 1/λ": "phys.tau-demivie",
      },
    },
    "choisir-radioelement": {
      capacites: ["pc-pc 1.2.1.15", "pc-sm 1.2.1.15", "pc-svt 1.2.1.15"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "demi-vie trop courte devant l’âge": "aucune",
        "demi-vie trop longue devant l’âge": "aucune",
      },
    },
    "bac-complet": {
      capacites: ["pc-pc 1.2.1.8", "pc-sm 1.2.1.8", "pc-svt 1.2.1.8", "pc-pc 1.2.1.10", "pc-sm 1.2.1.10", "pc-svt 1.2.1.10", "pc-pc 1.2.1.11", "pc-sm 1.2.1.11", "pc-svt 1.2.1.11", "pc-pc 1.2.1.13", "pc-sm 1.2.1.13", "pc-svt 1.2.1.13"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "α ne change que A": "aucune",
        "charge de la particule ajoutée au lieu d’être retranchée": "inattention",
        "τ confondu avec t½": "phys.tau-demivie",
        "lire a₀/4 au lieu de a₀/2": "inattention",
        "t½ = 1/λ": "phys.tau-demivie",
        "expression littérale inversée": "aucune",
        "unités non converties": "inattention",
        "activité prise pour N": "aucune",
        "restants pris pour désintégrés": "rad.restants-desintegres",
        "signe du logarithme": "rad.signe-log",
        "particule β comptée comme un nucléon": "aucune",
        "charge de la particule oubliée": "aucune",
        "signe de la charge de la particule": "inattention",
      },
    },
    "nz-diagramme": {
      capacites: ["pc-pc 1.2.1.3", "pc-sm 1.2.1.3", "pc-svt 1.2.1.3", "pc-pc 1.2.1.4", "pc-sm 1.2.1.4", "pc-svt 1.2.1.4"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "noyau radioactif pris pour stable": "aucune",
        "confondre zone α et β⁺": "aucune",
        "inverser zones β⁻ et β⁺": "aucune",
        "sens de déplacement inversé dans (N, Z)": "aucune",
        "N et Z confondus": "aucune",
        "confondre zone α et β⁻": "aucune",
      },
    },
  },
};
