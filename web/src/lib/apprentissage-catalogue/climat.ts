/**
 * Catalogue d'apprentissage de la leçon `climat` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/climat-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/climat.js` (les libellés `erreur`,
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

const DONNEES = ["svt-pc 3.2.2"];
const RAISON = ["svt-pc 3.2.3"];
const EFFETS = ["svt-pc 3.2.4"];
const HYPO = ["svt-pc 3.2.1", "svt-pc 3.2.3"];
const AGIR = ["svt-pc 3.2.6"];
const ATOME = ["svt-pc 3.3.2", "svt-pc 3.3.3"];
const DANGER = ["svt-pc 3.3.5"];
const PROTEGER = ["svt-pc 3.3.7"];

export const CLIMAT: CatalogueLecon = {
  lecon: "climat",
  matiere: "svt",
  signature:
    "gelee,tyndall,rayons,ordre,regler,riziere,decrire,relier,calculer,solutions,methanotrophes,bac-copie,probleme,ocean,boucle,captage,rappel,hypothese,verifier,amplifie,cycle,chlore,ozone-ou-serre,deux-ozones,pluies,halte,electricite,sources,irradie,iode,demi-vie,dechets,proteger,balance,bac-nucleaire,opinion,seul-opinion,mesures,bac-redige,fin",
  questions: {
    gelee: { capacites: [], juste: null, options: [{ t: "De la pollution des usines et de", e: "aucune" }, { t: "De gaz naturellement présents da", e: "aucune" }, { t: "De la chaleur du centre de la Te", e: "aucune" }] },
    tyndall: { capacites: [], juste: null, options: [{ t: "Le diazote et le dioxygène, pres", e: "aucune" }, { t: "Le CO₂ et la vapeur d’eau, peu a", e: "aucune" }, { t: "Aucun de ces gaz, puisqu’un gaz", e: "aucune" }] },
    rayons: { capacites: DONNEES, juste: 0, options: [{ t: "Les infrarouges émis par le sol", e: "aucune" }, { t: "Les ultraviolets venus du Soleil", e: "cli.ultraviolets" }, { t: "La lumière visible venue du Sole", e: "aucune" }] },
    riziere: { capacites: RAISON, juste: 0, options: [{ t: "sol sous l’eau → pas de dioxygèn", e: "aucune" }, { t: "sol sous l’eau → beaucoup de dio", e: "cli.microbes-du-methane" }, { t: "plants de riz → photosynthèse →", e: "cli.microbes-du-methane" }] },
    solutions: { capacites: AGIR, juste: 0, options: [{ t: "L’air entre dans le sol, et la f", e: "aucune" }, { t: "L’eau évacuée emporte tout le mé", e: "aucune" }, { t: "Le riz pousse moins, donc il éme", e: "cli.microbes-du-methane" }] },
    methanotrophes: { capacites: DONNEES, juste: 0, options: [{ t: "Courbe 1 : elles sont là ; en ap", e: "aucune" }, { t: "Courbe 2 : elles sont là ; leur", e: "cli.effet-retourne" }, { t: "Courbe 1 : elles sont là, mais e", e: "cli.mauvaise-lecture" }] },
    ocean: { capacites: [], juste: null, options: [{ t: "L’eau à 30 °C, comme pour le suc", e: "aucune" }, { t: "L’eau à 0 °C, malgré le froid", e: "aucune" }, { t: "Autant dans les deux verres d’ea", e: "aucune" }] },
    captage: { capacites: RAISON, juste: 0, options: [{ t: "Moins de CO₂ dans l’air → climat", e: "aucune" }, { t: "Davantage de CO₂ dans le sol → l", e: "aucune" }, { t: "Moins de CO₂ dans l’air → océan", e: "cli.effet-retourne" }] },
    rappel: { capacites: RAISON, juste: 0, options: [{ t: "Il absorbe des infrarouges émis", e: "aucune" }, { t: "Il laisse entrer davantage d’ult", e: "cli.ultraviolets" }, { t: "Il renvoie vers le sol la lumièr", e: "aucune" }] },
    hypothese: { capacites: HYPO, juste: 0, options: [{ t: "Le réchauffement du climat ferai", e: "aucune" }, { t: "L’étendue dégelée augmente de 20", e: "cli.roles-des-phrases" }, { t: "On devrait protéger ce sol gelé", e: "cli.roles-des-phrases" }] },
    cycle: { capacites: DONNEES, juste: 0, options: [{ t: "Le chlore détruit l’ozone, puis", e: "aucune" }, { t: "Le chlore détruit l’ozone, puis", e: "cli.chlore-consomme" }, { t: "Le chlore produit du dioxygène,", e: "aucune" }] },
    chlore: { capacites: [], juste: null, options: [{ t: "Une seule : une réaction, une mo", e: "aucune" }, { t: "Deux : une molécule par réaction", e: "aucune" }, { t: "Des milliers, l’une après l’autr", e: "aucune" }] },
    "ozone-ou-serre": { capacites: EFFETS, juste: 0, options: [{ t: "Le trou laisse passer des ultrav", e: "aucune" }, { t: "Le trou laisse passer la chaleur", e: "cli.un-gaz-pour-un-autre" }, { t: "Le trou est percé par la chaleur", e: "cli.un-gaz-pour-un-autre" }] },
    "deux-ozones": { capacites: EFFETS, juste: 0, options: [{ t: "Il irrite les poumons et retient", e: "aucune" }, { t: "Il monte peu à peu et répare le", e: "cli.ozone-toujours-bon" }, { t: "Il arrête les ultraviolets et pr", e: "cli.ozone-toujours-bon" }] },
    pluies: { capacites: EFFETS, juste: 0, options: [{ t: "Les oxydes de soufre et d’azote", e: "aucune" }, { t: "Le CO₂ des fumées, qui est bien", e: "cli.un-gaz-pour-un-autre" }, { t: "Les CFC et le chlore contenus da", e: "cli.un-gaz-pour-un-autre" }] },
    sources: { capacites: DONNEES, juste: 0, options: [{ t: "La chaleur interne de la Terre e", e: "aucune" }, { t: "Le gaz naturel est une énergie r", e: "cli.naturel-renouvelable" }, { t: "L’uranium est une énergie fossil", e: "cli.naturel-renouvelable" }] },
    irradie: { capacites: [], juste: null, options: [{ t: "Beaucoup : elles sont devenues r", e: "aucune" }, { t: "Autant que sur des fraises ordin", e: "aucune" }, { t: "Rien : une fraise n’est jamais r", e: "aucune" }] },
    iode: { capacites: ATOME, juste: 0, options: [{ t: "Il est tombé sur l’herbe, puis p", e: "aucune" }, { t: "Le rayonnement de la centrale a", e: "cli.irradie-radioactif" }, { t: "Ils ont côtoyé des personnes déj", e: "cli.irradie-radioactif" }] },
    "demi-vie": { capacites: ATOME, juste: 0, options: [{ t: "Un quart de la quantité", e: "aucune" }, { t: "Rien de mesurable", e: "cli.plus-rien" }, { t: "La moitié de la quantité", e: "cli.demi-vies-mal-comptees" }] },
    proteger: { capacites: PROTEGER, juste: 0, options: [{ t: "Interdire le lait touché, et con", e: "aucune" }, { t: "Faire bouillir le lait touché, e", e: "cli.noyau-detruit" }, { t: "Interdire le lait touché, et pla", e: "cli.mesure-autre-cause" }] },
    "bac-nucleaire": { capacites: DANGER, juste: 0, options: [{ t: "Un accident libère de l’iode et", e: "aucune" }, { t: "Un accident provoque des millier", e: "cli.une-seule-figure" }, { t: "Un accident libère de l’iode et", e: "cli.une-seule-figure" }] },
    mesures: { capacites: AGIR, juste: 0, options: [{ t: "Des énergies renouvelables, et d", e: "aucune" }, { t: "Des arbres plantés, et des filtr", e: "cli.mesure-autre-cause" }, { t: "Des énergies renouvelables, et p", e: "cli.mesure-autre-cause" }] },
  },
  gabarits: {
    "effet-serre": {
      capacites: ["svt-pc 3.2.2", "svt-pc 3.2.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "le gaz le plus abondant pris pour le plus actif": "cli.gaz-abondant",
        "un effet compris dans l’autre sens": "cli.effet-retourne",
        "ultraviolets pris pour des infrarouges": "cli.ultraviolets",
        "une chaîne en désordre ou coupée": "cli.chaine-coupee",
      },
    },
    "relier-figures": {
      capacites: ["svt-pc 3.2.2", "svt-pc 3.2.3", "svt-pc 3.2.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "la mauvaise opération": "cli.mauvaise-operation",
        "une valeur lue au mauvais endroit": "cli.mauvaise-lecture",
        "un gaz pris pour un autre": "cli.un-gaz-pour-un-autre",
        "une mesure qui vise une autre cause": "cli.mesure-autre-cause",
      },
    },
    "probleme-hypothese": {
      capacites: ["svt-pc 3.2.1", "svt-pc 3.2.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "une valeur lue au mauvais endroit": "cli.mauvaise-lecture",
        "la mauvaise opération": "cli.mauvaise-operation",
        "observation, hypothèse et problème échangés": "cli.roles-des-phrases",
        "une mesure qui vise une autre cause": "cli.mesure-autre-cause",
      },
    },
    "quel-gaz": {
      capacites: ["svt-pc 3.2.4", "svt-pc 3.2.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "un gaz pris pour un autre": "cli.un-gaz-pour-un-autre",
        "une mesure qui vise une autre cause": "cli.mesure-autre-cause",
        "une énergie naturelle prise pour renouvelable": "cli.naturel-renouvelable",
      },
    },
    "atome": {
      capacites: ["svt-pc 3.3.2", "svt-pc 3.3.3", "svt-pc 3.3.7"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "plus rien après deux demi-vies": "cli.plus-rien",
        "une demi-vie de trop ou de moins": "cli.demi-vies-mal-comptees",
        "un objet irradié pris pour un objet radioactif": "cli.irradie-radioactif",
        "irradiation et contamination confondues": "cli.irradie-radioactif",
        "la chaleur ou la dilution prise pour un moyen de détruire la radioactivité": "cli.noyau-detruit",
        "la mauvaise opération": "cli.mauvaise-operation",
        "une mesure qui vise une autre cause": "cli.mesure-autre-cause",
      },
    },
    "opinion": {
      capacites: ["svt-pc 3.2.5", "svt-pc 3.3.5", "svt-pc 3.3.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "avis sans donnée": "cli.avis-sans-donnee",
        "données sans avis": "cli.donnees-sans-avis",
        "une donnée qui appuie l’avis contraire": "aucune",
      },
    },
    "partie-un": {
      capacites: ["svt-pc 3.2.2", "svt-pc 3.3.2"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "une définition prise pour une autre": "cli.definition-voisine",
        "un gaz pris pour un autre": "cli.un-gaz-pour-un-autre",
        "une énergie naturelle prise pour renouvelable": "cli.naturel-renouvelable",
        "ultraviolets pris pour des infrarouges": "cli.ultraviolets",
        "un effet compris dans l’autre sens": "cli.effet-retourne",
        "une chaîne en désordre ou coupée": "cli.chaine-coupee",
        "plus rien après deux demi-vies": "cli.plus-rien",
      },
    },
    "ozone-altitude": {
      capacites: ["svt-pc 3.2.2", "svt-pc 3.2.3"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "une valeur lue au mauvais endroit": "cli.mauvaise-lecture",
        "un gaz pris pour un autre": "cli.un-gaz-pour-un-autre",
        "le chlore pris pour un gaz consommé": "cli.chlore-consomme",
      },
    },
  },
};
