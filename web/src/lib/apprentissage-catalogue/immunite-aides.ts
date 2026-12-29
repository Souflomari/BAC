/**
 * Catalogue d'apprentissage de la leçon `immunite-aides` (format v3)
 * et de ses 9 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/immunite-aides-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/immunite-aides.js` (les libellés `erreur`,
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

const ALL = ["svt-svt 5.3.1"];
const VIH = ["svt-svt 5.3.2"];
const TRA = ["svt-svt 5.3.2", "svt-svt 5.3.3"];
const SCH = ["svt-svt 5.3.4"];
const VAC = ["svt-svt 5.4.1"];
const MOE = ["svt-svt 5.4.2"];
const REP = ["svt-svt 5.2.3"];

export const IMMUNITE_AIDES: CatalogueLecon = {
  lecon: "immunite-aides",
  matiere: "svt",
  signature:
    "chien-pari,sav-anticorps,sav-adn,avant,peau-pari,peau-lire,ige-ordre,contact2,definir,cible-lire,vih-adn,vih-carte,vih-cycle,silence-pari,deux-morts,sans-chef,seropositif,bac19-geste,bac19-copie,bac19-deduire,tracer,rappel,phipps-pari,bac18-lire,lotb-pari,vaccin-contenu,behring-pari,six-mois-pari,blessure,comparer,moelle-pari,moelle-lieu,moelle-ordre,moelle-cmh,seul19-charge,seul19-vaccin,synthese,bac-redige,retour,fin",
  questions: {
    "chien-pari": { capacites: [], juste: null, options: [{ t: "Il va bien : la première dose l’", e: "aucune" }, { t: "Il va mal : la première dose l’a", e: "aucune" }, { t: "Il réagit comme la première fois", e: "aucune" }] },
    "sav-anticorps": { capacites: REP, juste: 1, options: [{ t: "Un LTc, venu d’un lymphocyte T8", e: "imr.lb-lt" }, { t: "Un plasmocyte, venu d’un lymphoc", e: "aucune" }, { t: "Un macrophage, venu d’une cellul", e: "aucune" }] },
    "sav-adn": { capacites: [], juste: 2, options: [{ t: "L’ARN, puis l’ADN, puis la proté", e: "aucune" }, { t: "La protéine, puis l’ARN, puis l’", e: "aucune" }, { t: "L’ADN, puis l’ARN, puis la proté", e: "aucune" }] },
    avant: { capacites: ALL, juste: 0, options: [{ t: "Son corps a déjà rencontré la ca", e: "aucune" }, { t: "Son corps réagit dès le premier", e: "ima.premier-contact" }, { t: "Son corps se défend mal depuis l", e: "ima.allergie-manque" }] },
    "peau-pari": { capacites: [], juste: null, options: [{ t: "Nulle part : cette personne n’es", e: "aucune" }, { t: "Aux deux endroits : le poisson i", e: "aucune" }, { t: "À l’endroit 1 : ce sérum a appor", e: "aucune" }] },
    "peau-lire": { capacites: ALL, juste: 1, options: [{ t: "Une molécule qui vise tous les a", e: "ima.serum" }, { t: "Une molécule qui vise le poisson", e: "aucune" }, { t: "Un reste du poisson mangé la vei", e: "ima.serum" }] },
    "cible-lire": { capacites: VIH, juste: 0, options: [{ t: "Dans celles qui portent CD4", e: "aucune" }, { t: "Dans tous les lymphocytes", e: "ima.cible-vih" }, { t: "Dans celles qui portent CD8", e: "ima.cible-vih" }] },
    "vih-adn": { capacites: VIH, juste: 2, options: [{ t: "Une copie en ARN des gènes de la", e: "ima.arn-adn" }, { t: "Une protéine à partir de ses pro", e: "ima.arn-adn" }, { t: "Une copie en ADN de ses propres", e: "aucune" }] },
    "silence-pari": { capacites: [], juste: null, options: [{ t: "Il revient à son départ : le vir", e: "aucune" }, { t: "Il baisse peu à peu : le virus s", e: "aucune" }, { t: "Il ne bouge plus : le virus dort", e: "aucune" }] },
    "deux-morts": { capacites: VIH, juste: 0, options: [{ t: "Un LTc, qui perce sa membrane", e: "aucune" }, { t: "Un mastocyte, qui vide ses grain", e: "aucune" }, { t: "Un plasmocyte, qui avale le viru", e: "imr.lb-lt" }] },
    "bac19-geste": { capacites: TRA, juste: 2, options: [{ t: "Je cherche où les courbes se cro", e: "ima.axes" }, { t: "J’explique pourquoi les LT4 dimi", e: "aucune" }, { t: "Je relie chaque courbe à son axe", e: "aucune" }] },
    rappel: { capacites: SCH, juste: 1, options: [{ t: "Le premier a peu de LT4, le seco", e: "ima.allergie-sida" }, { t: "Le premier a des IgE contre la n", e: "aucune" }, { t: "Le premier a des LTc contre la n", e: "ima.allergie-sida" }] },
    "phipps-pari": { capacites: [], juste: null, options: [{ t: "Il tombe malade : ce sont deux v", e: "aucune" }, { t: "Il reste sain : la vaccine a tué", e: "aucune" }, { t: "Il reste sain : ses lymphocytes", e: "aucune" }] },
    "lotb-pari": { capacites: [], juste: null, options: [{ t: "Environ 850 milliers, comme le l", e: "aucune" }, { t: "Environ 95 milliers, bien moins", e: "aucune" }, { t: "Zéro, car le lot B n’a jamais vu", e: "aucune" }] },
    "vaccin-contenu": { capacites: VAC, juste: 1, options: [{ t: "Des restes du vaccin, gardés dan", e: "ima.produit-reste" }, { t: "Des lymphocytes mémoire, propres", e: "aucune" }, { t: "Des mastocytes, armés contre le", e: "ima.allergie-sida" }] },
    "behring-pari": { capacites: [], juste: null, options: [{ t: "Il survit : les anticorps reçus", e: "aucune" }, { t: "Il survit : ce sérum lui fait pr", e: "aucune" }, { t: "Il meurt : son corps n’a pas app", e: "aucune" }] },
    "six-mois-pari": { capacites: [], juste: null, options: [{ t: "Il est protégé : il garde ces an", e: "aucune" }, { t: "Il est mieux protégé : il les a", e: "aucune" }, { t: "Il est sans protection : ils ont", e: "aucune" }] },
    blessure: { capacites: VAC, juste: 2, options: [{ t: "Le sérum seul : il agit ce soir,", e: "ima.passive" }, { t: "Le vaccin seul : il agit ce soir", e: "ima.vaccin-serum" }, { t: "Les deux : l’un agit ce soir, l’", e: "aucune" }] },
    "moelle-pari": { capacites: [], juste: null, options: [{ t: "Un sérum riche en anticorps", e: "aucune" }, { t: "De la moelle osseuse saine", e: "aucune" }, { t: "Des lymphocytes adultes sains", e: "aucune" }] },
    "moelle-lieu": { capacites: MOE, juste: 0, options: [{ t: "Dans l’os du bassin", e: "aucune" }, { t: "Dans la colonne, près des nerfs", e: "ima.moelle" }, { t: "Dans le crâne, près du cerveau", e: "ima.moelle" }] },
    "moelle-cmh": { capacites: [], juste: null, options: [{ t: "Le malade attaque la moelle reçu", e: "aucune" }, { t: "Personne : la défense est détrui", e: "aucune" }, { t: "La moelle reçue attaque le malad", e: "aucune" }] },
    retour: { capacites: ALL, juste: 1, options: [{ t: "Au chien, un reste de poison ; a", e: "ima.produit-reste" }, { t: "Au chien, des mastocytes armés ;", e: "aucune" }, { t: "Au chien, une défense affaiblie", e: "ima.allergie-manque" }] },
  },
  gabarits: {
    "all-mecanisme": {
      capacites: ["svt-svt 5.3.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "un maillon pris pour un autre": "aucune",
        "une idée sans rapport avec la question": "aucune",
        "les rôles du mastocyte et du plasmocyte échangés": "ima.mastocyte-ige",
        "l’allergie crue frapper sans préparation": "ima.premier-contact",
        "l’allergie prise pour un manque de défense": "ima.allergie-manque",
      },
    },
    "all-transfert": {
      capacites: ["svt-svt 5.3.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "document mal lu": "inattention",
        "une comparaison où deux choses changent": "imr.comparaison",
        "ce que transporte un sérum mal compris": "ima.serum",
        "une idée sans rapport avec la question": "aucune",
        "les rôles du mastocyte et du plasmocyte échangés": "ima.mastocyte-ige",
      },
    },
    "vih-cycle": {
      capacites: ["svt-svt 5.3.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "un maillon pris pour un autre": "aucune",
        "une idée sans rapport avec la question": "aucune",
        "la cible du VIH mal identifiée": "ima.cible-vih",
        "un effet mesuré pris pour une guérison": "ima.freine-guerit",
        "le passage de l’ARN à l’ADN oublié": "ima.arn-adn",
      },
    },
    "vih-courbes": {
      capacites: ["svt-svt 5.3.2", "svt-svt 5.3.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "document mal lu": "inattention",
        "les deux axes échangés": "ima.axes",
        "la latence prise pour un arrêt du virus": "ima.latence",
        "séropositif confondu avec malade du SIDA": "ima.seropositif",
        "une idée sans rapport avec la question": "aucune",
      },
    },
    "vih-vaccin": {
      capacites: ["svt-svt 5.3.2", "svt-svt 5.4.2"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "rapport et différence confondus": "ima.rapport",
        "document mal lu": "inattention",
        "un effet mesuré pris pour une guérison": "ima.freine-guerit",
        "une idée sans rapport avec la question": "aucune",
        "la cible des LTc mal identifiée": "aucune",
      },
    },
    "aid-courbe": {
      capacites: ["svt-svt 5.4.1", "svt-svt 5.4.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "vaccin et sérum échangés": "ima.vaccin-serum",
        "document mal lu": "inattention",
        "les anticorps reçus crus durer": "ima.passive",
      },
    },
    "aid-choix": {
      capacites: ["svt-svt 5.4.1", "svt-svt 5.4.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "un vaccin cru utile sans lymphocytes": "aucune",
        "vaccin et sérum échangés": "ima.vaccin-serum",
        "les anticorps reçus crus durer": "ima.passive",
        "une idée sans rapport avec la question": "aucune",
        "un vaccin cru bon pour tout": "ima.vaccin-universel",
        "moelle osseuse et moelle épinière échangées": "ima.moelle",
      },
    },
    "aid-partie-un": {
      capacites: ["svt-svt 5.3.1", "svt-svt 5.3.2", "svt-svt 5.4.1"], niveau: 1, optionsQcm: 2,
      erreurs: {
        "un maillon pris pour un autre": "aucune",
        "les rôles du mastocyte et du plasmocyte échangés": "ima.mastocyte-ige",
        "la cible du VIH mal identifiée": "ima.cible-vih",
        "vaccin et sérum échangés": "ima.vaccin-serum",
      },
    },
    "dys-schema": {
      capacites: ["svt-svt 5.3.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "une idée sans rapport avec la question": "aucune",
        "un maillon pris pour un autre": "aucune",
        "allergie et SIDA échangés": "ima.allergie-sida",
        "l’allergie prise pour un manque de défense": "ima.allergie-manque",
        "la cible du VIH mal identifiée": "ima.cible-vih",
      },
    },
  },
};
