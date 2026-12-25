/**
 * Catalogue d'apprentissage de la leçon `muscle` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/muscle-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/muscle.js` (les libellés `erreur`,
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

const MYO = ["svt-svt 1.2.1", "svt-pc 1.2.1"];
const STR = ["svt-svt 1.2.2", "svt-pc 1.2.2", "svt-svt 1.2.4", "svt-pc 1.2.4"];
const MEC = ["svt-svt 1.2.4", "svt-pc 1.2.4", "svt-svt 1.2.9", "svt-pc 1.2.9"];
const RAI3 = ["svt-svt 1.2.3", "svt-pc 1.2.3"];
const PHE = ["svt-svt 1.2.5", "svt-pc 1.2.5", "svt-svt 1.2.6", "svt-pc 1.2.6"];
const VOI = ["svt-svt 1.2.5", "svt-pc 1.2.5", "svt-svt 1.2.7", "svt-pc 1.2.7", "svt-svt 1.2.8", "svt-pc 1.2.8"];
const FIB = ["svt-svt 1.2.8", "svt-pc 1.2.8"];

export const MUSCLE: CatalogueLecon = {
  lecon: "muscle",
  matiere: "svt",
  signature:
    "rigidite,v-savoir,secousse,deux-chocs,frequence,tetanos,fibre,bande-sombre,legendes,bande-constante,glisser,mesure-h,degre,calcium,myofilaments,pivot,atp-decroche,rearmer,cycle-ordre,sans-hydrolyse,retour-rigidite,relachement,rappel,chaleur,consommation,stock-atp,protocole,lundsgaard,phosphocreatine,rappel-e1,trente-secondes,type-effort,recuperation,schema-bilan,rouge-pale,fibres-tableau,type-ii,bac-doc,bac-q1,bac-q2,bac-q4,bac2-q1,bac2-q2,bac-p1,fin",
  questions: {
    rigidite: { capacites: [], juste: null, options: [{ t: "ils deviennent mous", e: "aucune" }, { t: "ils deviennent raides", e: "aucune" }, { t: "ils restent comme avant", e: "aucune" }] },
    "v-savoir": { capacites: [], juste: 0, options: [{ t: "l’hydrolyse de l’ATP en ADP + Pi", e: "aucune" }, { t: "l’oxydation du glucose par la re", e: "aucune" }, { t: "la synthèse de l’ATP à partir d’", e: "aucune" }] },
    secousse: { capacites: MYO, juste: 0, options: [{ t: "du trait de stimulation au début", e: "aucune" }, { t: "du trait de stimulation au somme", e: "mu.latence-contraction" }, { t: "du début de la montée au retour", e: "aucune" }] },
    "deux-chocs": { capacites: [], juste: null, options: [{ t: "la même secousse, une seconde fo", e: "aucune" }, { t: "une secousse qui part de plus ha", e: "aucune" }, { t: "une secousse plus petite : le mu", e: "aucune" }] },
    tetanos: { capacites: MYO, juste: 0, options: [{ t: "le muscle commence à se relâcher", e: "aucune" }, { t: "le muscle se fatigue à chaque st", e: "mu.fusion-fatigue" }, { t: "les stimulations de (b) sont plu", e: "mu.frequence-intensite" }] },
    fibre: { capacites: STR, juste: 0, options: [{ t: "une seule cellule, très allongée", e: "aucune" }, { t: "plusieurs cellules collées bout", e: "mu.cellules-multiples" }, { t: "un long filament de protéine, co", e: "mu.fibre-filament" }] },
    "bande-sombre": { capacites: STR, juste: 0, options: [{ t: "elle contient la myosine, en par", e: "aucune" }, { t: "elle ne contient que de l’actine", e: "mu.claire-sombre-inversees" }, { t: "elle ne contient que de la myosi", e: "mu.zoneh-bande-sombre" }] },
    "bande-constante": { capacites: [], juste: null, options: [{ t: "la sombre garde sa longueur, la", e: "aucune" }, { t: "la claire garde sa longueur, la", e: "aucune" }, { t: "toutes deux raccourcissent", e: "aucune" }] },
    glisser: { capacites: STR, juste: 0, options: [{ t: "les filaments gardent leur longu", e: "aucune" }, { t: "les filaments raccourcissent, ch", e: "mu.ressorts" }, { t: "la myosine raccourcit, l’actine", e: "mu.une-seule-sorte" }] },
    "mesure-h": { capacites: STR, juste: 0, options: [{ t: "de 4 graduations : autant que le", e: "aucune" }, { t: "de 8 graduations : l’actine avan", e: "mu.deltal-double" }, { t: "de 2 graduations : seul un côté", e: "mu.deltal-moitie" }] },
    calcium: { capacites: MEC, juste: 0, options: [{ t: "il se fixe sur la troponine, ce", e: "aucune" }, { t: "il se fixe sur la tête de myosin", e: "mu.ca-energie" }, { t: "il se glisse entre la tête de my", e: "mu.ca-lien" }] },
    pivot: { capacites: MEC, juste: 0, options: [{ t: "vers le milieu, loin de la strie", e: "aucune" }, { t: "vers la strie Z, loin du centre", e: "mu.pivot-sens" }, { t: "nulle part, la tête avance sur l", e: "mu.myosine-mobile" }] },
    "atp-decroche": { capacites: [], juste: null, options: [{ t: "elle lâche l’actine aussitôt", e: "aucune" }, { t: "elle attend que l’ATP soit coupé", e: "aucune" }, { t: "elle tire l’actine d’un cran", e: "aucune" }] },
    rearmer: { capacites: MEC, juste: 0, options: [{ t: "à redresser la tête, prête à piv", e: "aucune" }, { t: "à fournir l’énergie qui fait lâc", e: "mu.fixation-hydrolyse" }, { t: "à libérer le Ca²⁺ dans la fibre", e: "mu.atp-ca-confondus" }] },
    "sans-hydrolyse": { capacites: MEC, juste: 0, options: [{ t: "elles se décrochent puis ne se r", e: "aucune" }, { t: "elles restent accrochées à l’act", e: "mu.fixation-hydrolyse" }, { t: "rien ne change, l’ATP fixé suffi", e: "mu.hydrolyse-inutile" }] },
    "retour-rigidite": { capacites: MEC, juste: 0, options: [{ t: "sans ATP, les têtes restent accr", e: "aucune" }, { t: "sans ATP, les têtes se décrochen", e: "mu.atp-accrochage" }, { t: "sans ATP, les filaments d’actine", e: "mu.ressorts" }] },
    relachement: { capacites: MEC, juste: 0, options: [{ t: "le Ca²⁺ retourne dans le réticul", e: "aucune" }, { t: "l’ATP vient à manquer, les têtes", e: "mu.relachement-passif" }, { t: "les filaments d’actine reprennen", e: "mu.ressorts" }] },
    rappel: { capacites: STR, juste: 0, options: [{ t: "la bande sombre garde sa longueu", e: "aucune" }, { t: "la bande sombre raccourcit, la c", e: "mu.ressorts" }, { t: "la bande sombre raccourcit, la c", e: "mu.claire-sombre-inversees" }] },
    chaleur: { capacites: PHE, juste: 0, options: [{ t: "des réactions chimiques qui four", e: "aucune" }, { t: "du frottement des filaments qui", e: "mu.chaleur-frottement" }, { t: "du sang chaud qui arrive dans le", e: "mu.chaleur-sang" }] },
    consommation: { capacites: PHE, juste: 0, options: [{ t: "il oxyde le glucose pour refaire", e: "aucune" }, { t: "il stocke le O₂ et le glucose po", e: "mu.consommation-stockage" }, { t: "il se sert du glucose pour const", e: "mu.matiere-energie" }] },
    "stock-atp": { capacites: [], juste: null, options: [{ t: "elle s’effondre en quelques seco", e: "aucune" }, { t: "elle reste presque constante", e: "aucune" }, { t: "elle augmente", e: "aucune" }] },
    protocole: { capacites: RAI3, juste: 0, options: [{ t: "bloquer la fermentation, puis st", e: "aucune" }, { t: "stimuler le muscle, puis doser l", e: "mu.observer-eprouver" }, { t: "bloquer la fermentation, puis la", e: "mu.eprouver-sans-mesurer" }] },
    lundsgaard: { capacites: [], juste: null, options: [{ t: "il ne se contracte plus : sans f", e: "aucune" }, { t: "il se contracte encore : une aut", e: "aucune" }, { t: "il se contracte encore, mais seu", e: "aucune" }] },
    phosphocreatine: { capacites: VOI, juste: 0, options: [{ t: "elle donne son phosphate à l’ADP", e: "aucune" }, { t: "elle est hydrolysée et sert elle", e: "mu.pcr-carburant" }, { t: "elle stocke le dioxygène dans le", e: "mu.pcr-myoglobine" }] },
    "rappel-e1": { capacites: VOI, juste: 0, options: [{ t: "2 ATP en fermentation lactique,", e: "aucune" }, { t: "38 ATP dans les deux cas, seule", e: "mu.rendement-vitesse" }, { t: "2 ATP en respiration, 38 en ferm", e: "mu.voies-inversees" }] },
    "trente-secondes": { capacites: [], juste: null, options: [{ t: "surtout des voies anaérobies ; l", e: "aucune" }, { t: "seulement des voies anaérobies ;", e: "aucune" }, { t: "surtout de la voie aérobie ; ell", e: "aucune" }] },
    "type-effort": { capacites: VOI, juste: 0, options: [{ t: "la phosphocréatine, car elle ref", e: "aucune" }, { t: "la fermentation lactique, car el", e: "mu.pcr-oubliee" }, { t: "la respiration, car elle rapport", e: "mu.rendement-vitesse" }] },
    recuperation: { capacites: VOI, juste: 0, options: [{ t: "à reconstituer les réserves du m", e: "aucune" }, { t: "à refroidir le muscle échauffé", e: "mu.respiration-refroidit" }, { t: "à faire contracter de nouveau le", e: "mu.o2-mouvement" }] },
    "rouge-pale": { capacites: [], juste: null, options: [{ t: "le muscle rouge", e: "aucune" }, { t: "le muscle pâle", e: "aucune" }, { t: "les deux en même temps", e: "aucune" }] },
    "fibres-tableau": { capacites: FIB, juste: 0, options: [{ t: "type I : respiration ; type II :", e: "aucune" }, { t: "type I : fermentation ; type II", e: "mu.ldh-respiration" }, { t: "type I : respiration ; type II :", e: "mu.plus-vitesse" }] },
    "type-ii": { capacites: FIB, juste: 0, options: [{ t: "il est mal adapté, car la fermen", e: "aucune" }, { t: "il est mal adapté, car ses fibre", e: "mu.type2-faible" }, { t: "il est bien adapté, car ses fibr", e: "mu.vitesse-voie" }] },
    "bac-doc": { capacites: RAI3, juste: 0, options: [{ t: "relever, pour chaque bande, ce q", e: "aucune" }, { t: "expliquer, pour chaque bande, ce", e: "mu.expliquer-avant-decrire" }, { t: "relever, pour une seule bande, c", e: "mu.seul-ce-qui-ne-change-pas" }] },
    "bac-q1": { capacites: STR, juste: 0, options: [{ t: "le raccourcissement de la bande", e: "aucune" }, { t: "le raccourcissement de la bande", e: "mu.ressorts" }, { t: "le raccourcissement des filament", e: "mu.ressorts" }] },
    "bac-q2": { capacites: RAI3, juste: 0, options: [{ t: "avec ATP et Ca²⁺ la tension est", e: "aucune" }, { t: "avec ATP et Ca²⁺ la tension est", e: "mu.expliquer-decrire" }, { t: "quand l’hydrolyse est bloquée la", e: "mu.document-moitie" }] },
    "bac-q4": { capacites: MEC, juste: 0, options: [{ t: "excitation → libération du Ca²⁺", e: "aucune" }, { t: "excitation → hydrolyse de l’ATP", e: "mu.atp-declencheur" }, { t: "excitation → libération du Ca²⁺", e: "mu.ordre-sites" }] },
    "bac2-q1": { capacites: FIB, juste: 0, options: [{ t: "type I : aérobie, car riche en e", e: "aucune" }, { t: "type I : anaérobie, car pauvre e", e: "mu.ldh-respiration" }, { t: "type I : aérobie, car pauvre en", e: "mu.plus-vitesse" }] },
    "bac2-q2": { capacites: FIB, juste: 0, options: [{ t: "prédominance des fibres de type", e: "aucune" }, { t: "prédominance des fibres de type", e: "mu.types-inverses" }, { t: "prédominance des fibres de type", e: "mu.type2-faible" }] },
    "bac-p1": { capacites: MEC, juste: 0, options: [{ t: "(1, d) ; (2, b) ; (3, c) ; (4, a", e: "aucune" }, { t: "(1, b) ; (2, d) ; (3, c) ; (4, a", e: "mu.ca-energie" }, { t: "(1, d) ; (2, c) ; (3, b) ; (4, a", e: "mu.pcr-carburant" }] },
  },
  gabarits: {
    "myogramme": {
      capacites: ["svt-svt 1.2.1", "svt-pc 1.2.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "latence et contraction confondues": "mu.latence-contraction",
        "secousse et tétanos confondus": "mu.secousse-tetanos",
        "tétanos imparfait et parfait confondus": "mu.imparfait-parfait",
      },
    },
    "sarcomere-mesure": {
      capacites: ["svt-svt 1.2.2", "svt-pc 1.2.2", "svt-svt 1.2.4", "svt-pc 1.2.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "mesure multipliée au lieu d’être divisée par l’échelle": "mu.echelle-multipliee",
        "mesure de l’image prise pour la grandeur réelle": "mu.image-grandeur-reelle",
        "bandes claire et sombre inversées": "mu.claire-sombre-inversees",
        "raccourcissement des filaments (ressorts)": "mu.ressorts",
        "2 ΔL pour la zone H": "mu.deltal-double",
        "ΔL / 2 pour la zone H": "mu.deltal-moitie",
      },
    },
    "conditions-contraction": {
      capacites: ["svt-svt 1.2.3", "svt-pc 1.2.3", "svt-svt 1.2.4", "svt-pc 1.2.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "expliquer au lieu de décrire": "mu.expliquer-decrire",
        "un milieu sur trois décrit": "mu.document-moitie",
        "une condition oubliée": "mu.condition-oubliee",
        "fixation et hydrolyse de l’ATP confondues": "mu.fixation-hydrolyse",
        "Ca²⁺ pris pour une source d’énergie": "mu.ca-energie",
        "témoin qui change deux facteurs": "mu.temoin-deux-facteurs",
      },
    },
    "cycle-mecanisme": {
      capacites: ["svt-svt 1.2.4", "svt-pc 1.2.4", "svt-svt 1.2.9", "svt-pc 1.2.9"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "fibre et myofibrille confondues": "mu.fibre-myofibrille",
        "tropomyosine et tête de myosine confondues": "mu.molecules-confondues",
        "tête et molécule de myosine confondues": "mu.molecules-confondues",
        "Ca²⁺ pris pour une source d’énergie": "mu.ca-energie",
        "troponine et molécule de myosine confondues": "mu.molecules-confondues",
        "étapes dans le désordre": "aucune",
        "fixation et hydrolyse de l’ATP confondues": "mu.fixation-hydrolyse",
        "troponine et tête de myosine confondues": "mu.molecules-confondues",
        "troponine et tropomyosine inversées": "mu.troponine-tropomyosine",
        "ressorts : filaments raccourcis": "mu.ressorts",
        "sarcomère et myofibrille confondus": "mu.sarcomere-myofibrille",
        "actine et tête de myosine confondues": "mu.molecules-confondues",
        "actine et troponine confondues": "mu.molecules-confondues",
        "pivot et accrochage confondus": "mu.pivot-accrochage",
        "actine et tropomyosine confondues": "mu.molecules-confondues",
        "tétanos imparfait et parfait confondus": "mu.imparfait-parfait",
        "définition de la secousse prise pour celle du tétanos": "mu.secousse-tetanos-definitions",
        "secousse et myofibrille confondues": "mu.sarcomere-myofibrille",
      },
    },
    "voies-atp": {
      capacites: ["svt-svt 1.2.7", "svt-pc 1.2.7", "svt-svt 1.2.8", "svt-pc 1.2.8", "svt-svt 1.3.1", "svt-pc 1.3.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "consommation de O₂ liée au mouvement seul": "mu.o2-mouvement",
        "relais strict des voies": "mu.relais-strict",
        "phosphocréatine prise pour un carburant direct": "mu.pcr-carburant",
        "respiration externe et respiration cellulaire confondues": "mu.respiration-externe",
        "phosphocréatine oubliée": "mu.pcr-oubliee",
        "poison pris pour une source d’énergie": "mu.poison-energie",
        "observer au lieu d’éprouver": "mu.observer-eprouver",
        "ATP non refait pendant l’effort": "mu.atp-non-refait",
        "Ca²⁺ pris pour une source d’énergie": "mu.ca-energie",
      },
    },
    "phenomenes": {
      capacites: ["svt-svt 1.2.5", "svt-pc 1.2.5", "svt-svt 1.2.6", "svt-pc 1.2.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "valeur de repos lue pour celle du travail": "mu.repos-travail",
        "consommation prise pour une construction": "mu.matiere-energie",
        "consommation prise pour un stockage": "mu.consommation-stockage",
        "chaleur prise pour un frottement": "mu.chaleur-frottement",
        "chaleur apportée par le sang": "mu.chaleur-sang",
      },
    },
    "fibres-types": {
      capacites: ["svt-svt 1.2.8", "svt-pc 1.2.8"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "pourcentage de I lu pour celui de II": "mu.pourcentage-i-ii",
        "types I et II inversés": "mu.types-inverses",
        "vitesse prise pour la voie": "mu.vitesse-voie",
        "LDH lue comme la marque de la respiration": "mu.ldh-respiration",
        "conclusion sans « d’après ces données »": "mu.sans-d-apres",
      },
    },
  },
};
