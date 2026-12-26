/**
 * Catalogue d'apprentissage de la leçon `eaux` (format v3)
 * et de ses 10 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/eaux-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/eaux.js` (les libellés `erreur`,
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
const NORME = ["svt-pc 3.4.1"];

export const EAUX: CatalogueLecon = {
  lecon: "eaux",
  matiere: "svt",
  signature:
    "poissons,flacon,qui,dbo5,dco,courant,remonte,regler,reference,grille,chaine,bac-copie,claire,habitants,algues,ordre,rappel,sahla,cout,nappe,sante,maladie,grebes,monte,moule,hypothese,cochenille,bac-puits,bac-comparer,bac-irrigation,bac-mesures,retour-poissons,bioplastique,seul-fbc,seul-decision,bac-redige,definir,fin",
  questions: {
    poissons: { capacites: [], juste: null, options: [{ t: "Je cherche un poison", e: "aucune" }, { t: "Je mesure le dioxygène de l’eau", e: "aucune" }, { t: "Je mesure la température de l’ea", e: "aucune" }] },
    flacon: { capacites: [], juste: null, options: [{ t: "Dans le flacon sans sucre", e: "aucune" }, { t: "Dans le flacon avec le sucre", e: "aucune" }, { t: "Pareil : le sucre n’est pas viva", e: "aucune" }] },
    qui: { capacites: RAISON, juste: 0, options: [{ t: "Les microbes, qui consommaient l", e: "aucune" }, { t: "Le sucre, qui absorbait le dioxy", e: "aucune" }, { t: "Le dioxygène, que l’eau avait di", e: "aucune" }] },
    dbo5: { capacites: DONNEES, juste: 0, options: [{ t: "6 mg/L", e: "aucune" }, { t: "3 mg/L", e: "eau.dbo-presente" }, { t: "12 mg/L", e: "eau.dbo-presente" }] },
    dco: { capacites: DONNEES, juste: 0, options: [{ t: "Les microbes n’oxydent qu’une pa", e: "aucune" }, { t: "L’eau contient plus de dioxygène", e: "eau.dbo-presente" }, { t: "La mesure chimique dure plus lon", e: "aucune" }] },
    courant: { capacites: [], juste: null, options: [{ t: "Juste à la sortie du tuyau", e: "aucune" }, { t: "Plus loin, en aval du tuyau", e: "aucune" }, { t: "Partout pareil après le tuyau", e: "aucune" }] },
    remonte: { capacites: RAISON, juste: 0, options: [{ t: "Il reste moins à oxyder, et l’ai", e: "aucune" }, { t: "Les microbes ont fini par en fab", e: "eau.plus-de-vie-dioxygene" }, { t: "La matière organique est tombée", e: "aucune" }] },
    grille: { capacites: NORME, juste: 0, options: [{ t: "Moyenne : ses trois mesures le d", e: "aucune" }, { t: "Bonne : elle est avant la déchar", e: "eau.a-l-oeil" }, { t: "Mauvaise : sa DBO₅ dépasse la va", e: "eau.tableau-en-bloc" }] },
    claire: { capacites: [], juste: null, options: [{ t: "On peut la boire : une pollution", e: "aucune" }, { t: "On ne sait pas encore si on peut", e: "aucune" }, { t: "On ne peut pas la boire : l’eau", e: "aucune" }] },
    habitants: { capacites: NORME, juste: 0, options: [{ t: "L’eau a manqué de dioxygène avan", e: "aucune" }, { t: "L’eau est bonne, et la mesure de", e: "eau.une-seule-mesure" }, { t: "La mesure de lundi est fausse, e", e: "aucune" }] },
    algues: { capacites: [], juste: null, options: [{ t: "Il augmente, grâce aux algues", e: "aucune" }, { t: "Il diminue, malgré les algues", e: "aucune" }, { t: "Il ne change pas : le fond est t", e: "aucune" }] },
    rappel: { capacites: RAISON, juste: 0, options: [{ t: "Moins de dioxygène : des microbe", e: "aucune" }, { t: "Rien de spécial : le lait est un", e: "eau.dechet-naturel" }, { t: "Plus de dioxygène : les microbes", e: "eau.plus-de-vie-dioxygene" }] },
    cout: { capacites: EFFETS, juste: 0, options: [{ t: "margines rejetées → eau plus pol", e: "aucune" }, { t: "margines rejetées → huileries pl", e: "eau.chaine-coupee" }, { t: "margines rejetées → eau plus pol", e: "eau.sans-donnee" }] },
    nappe: { capacites: RAISON, juste: 0, options: [{ t: "L’eau les dissout, puis s’infilt", e: "aucune" }, { t: "Ils n’y arrivent pas : le sol le", e: "eau.sol-retient" }, { t: "Le vent les pousse, puis ils tom", e: "aucune" }] },
    sante: { capacites: NORME, juste: 0, options: [{ t: "Quatre puits sur six sont pollué", e: "aucune" }, { t: "Les six puits sont pollués, car", e: "eau.tableau-en-bloc" }, { t: "Les six puits sont pollués, car", e: "eau.une-seule-mesure" }] },
    grebes: { capacites: [], juste: null, options: [{ t: "Presque rien : le produit s’est", e: "aucune" }, { t: "À peu près autant que dans le pl", e: "aucune" }, { t: "Beaucoup plus : des centaines de", e: "aucune" }] },
    monte: { capacites: RAISON, juste: 0, options: [{ t: "Le pesticide avalé reste, repas", e: "aucune" }, { t: "L’animal en fabrique lui-même en", e: "eau.toxique-fabrique" }, { t: "Le pesticide du lac se renforce", e: "aucune" }] },
    moule: { capacites: DONNEES, juste: 0, options: [{ t: "Litre après litre, le pesticide", e: "aucune" }, { t: "Il vit là où l’eau de mer est la", e: "aucune" }, { t: "L’écart vient des unités : l’une", e: "aucune" }] },
    hypothese: { capacites: HYPO, juste: 0, options: [{ t: "L’hypothèse 2 : ces métaux d’usi", e: "aucune" }, { t: "L’hypothèse 1 : les barrages emp", e: "eau.sans-donnee" }, { t: "Aucune : dépasser une norme ne v", e: "aucune" }] },
    cochenille: { capacites: RAISON, juste: 0, options: [{ t: "Les cochenilles résistantes surv", e: "aucune" }, { t: "Les cochenilles se sont habituée", e: "eau.resistance-habitude" }, { t: "Le DDT perd sa force, et n’agit", e: "eau.sans-donnee" }] },
    "bac-puits": { capacites: NORME, juste: 0, options: [{ t: "P2 à P5 dépassent la norme, zéro", e: "aucune" }, { t: "P2 à P5 contiennent bien plus de", e: "eau.sans-reference" }, { t: "Les six puits dépassent la norme", e: "eau.tableau-en-bloc" }] },
    "bac-irrigation": { capacites: NORME, juste: 0, options: [{ t: "La DBO₅, la DCO et les coliforme", e: "aucune" }, { t: "Les quatre mesures du tableau", e: "eau.tableau-en-bloc" }, { t: "Seulement les deux sortes de bac", e: "eau.tableau-en-bloc" }] },
    "seul-decision": { capacites: EFFETS, juste: 0, options: [{ t: "S₂ dépasse 2 toute l’année, et l", e: "aucune" }, { t: "S₂ dépasse 2 toute l’année, et l", e: "aucune" }, { t: "S₂ est près d’une usine, et une", e: "eau.sans-donnee" }] },
    definir: { capacites: DONNEES, juste: 0, options: [{ t: "La prolifération d’algues dans u", e: "aucune" }, { t: "La prolifération d’algues dans u", e: "eau.plus-de-vie-dioxygene" }, { t: "La mort des poissons dans une ea", e: "eau.definition-voisine" }] },
  },
  gabarits: {
    "flacon-dbo": {
      capacites: ["svt-pc 3.2.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "la DBO₅ prise pour du dioxygène présent": "eau.dbo-presente",
        "la mauvaise opération": "eau.mauvaise-operation",
        "conclusion sans donnée": "eau.sans-donnee",
      },
    },
    "trois-stations": {
      capacites: ["svt-pc 3.2.2", "svt-pc 3.4.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "comparaison sans référence": "eau.sans-reference",
        "égal à la norme compté comme dépassé": "eau.norme-egale",
        "un tableau jugé en bloc": "eau.tableau-en-bloc",
      },
    },
    "chaine-causes": {
      capacites: ["svt-pc 3.2.3", "svt-pc 3.2.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "plus de vie crue donner plus de dioxygène": "eau.plus-de-vie-dioxygene",
        "un déchet naturel cru sans effet": "eau.dechet-naturel",
        "type de conséquence confondu": "eau.type-consequence",
        "chaîne en désordre ou coupée": "eau.chaine-coupee",
      },
    },
    "verdict-norme": {
      capacites: ["svt-pc 3.4.1"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "une eau jugée à l’œil ou à sa place": "eau.a-l-oeil",
        "une moyenne prise pour chaque mesure": "eau.une-seule-mesure",
        "égal à la norme compté comme dépassé": "eau.norme-egale",
      },
    },
    "chaine-alimentaire": {
      capacites: ["svt-pc 3.2.2", "svt-pc 3.2.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "division retournée": "eau.division-retournee",
        "la mauvaise opération": "eau.mauvaise-operation",
        "le toxique cru fabriqué par l’animal": "eau.toxique-fabrique",
        "la dilution crue suffire": "eau.dilution",
        "valeur mal placée entre les bornes": "eau.mauvaise-classe",
        "une valeur lue au mauvais endroit": "eau.sans-valeur",
      },
    },
    "riviere": {
      capacites: ["svt-pc 3.2.3"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "le creux placé à la sortie du tuyau": "eau.creux-au-tuyau",
        "la dilution crue suffire": "eau.dilution",
        "plus de vie crue donner plus de dioxygène": "eau.plus-de-vie-dioxygene",
      },
    },
    "mesures-hypotheses": {
      capacites: ["svt-pc 3.2.1", "svt-pc 3.2.6", "svt-pc 3.4.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "mesure qui vise une autre cause": "eau.mesure-autre-cause",
        "conclusion sans donnée": "eau.sans-donnee",
      },
    },
    "partie-un": {
      capacites: ["svt-pc 3.2.2", "svt-pc 3.4.1"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "plus de vie crue donner plus de dioxygène": "eau.plus-de-vie-dioxygene",
        "la cause, la suite ou la solution confondues": "eau.definition-voisine",
        "définition voisine": "eau.definition-voisine",
        "chaîne en désordre ou coupée": "eau.chaine-coupee",
      },
    },
    "alternative": {
      capacites: ["svt-pc 3.2.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "une seule ligne ou une seule colonne lue": "eau.une-seule-mesure",
        "résistance prise pour une habitude": "eau.resistance-habitude",
        "conclusion sans donnée": "eau.sans-donnee",
      },
    },
    "decrire-courbe": {
      capacites: ["svt-pc 3.2.2", "svt-pc 3.4.1"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "une valeur lue au mauvais endroit": "eau.sans-valeur",
        "conclusion sans donnée": "eau.sans-donnee",
        "description sans valeur ni date": "eau.sans-valeur",
        "une seule ligne ou une seule colonne lue": "eau.une-seule-mesure",
      },
    },
  },
};
