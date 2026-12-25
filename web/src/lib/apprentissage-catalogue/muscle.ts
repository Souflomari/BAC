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
    "poing,rigidite,nerf,secousse,predit,fusion,tenir-poids,tetanos,descente,fibre,bande-sombre,legendes,bande-constante,glisser,mesure-h,degre,v-savoir,machine,myofilaments,calcium,pivot,cycle-ordre,sans-hydrolyse,retour-rigidite,relachement,poing-retour,rappel,chaleur,consommation,stock-atp,protocole,lundsgaard,phosphocreatine,rappel-e1,trente-secondes,type-effort,recuperation,schema-bilan,rouge-pale,fibres-tableau,type-ii,bac-q1,bac-redige,bac-p1,bac2-q1,bac2-q2,metier,fin",
  questions: {
    poing: { capacites: [], juste: null, options: [{ t: "pour serrer", e: "aucune" }, { t: "pour relâcher", e: "aucune" }, { t: "pour les deux", e: "aucune" }] },
    rigidite: { capacites: [], juste: null, options: [{ t: "sa tension retombe à zéro", e: "aucune" }, { t: "sa tension reste en haut", e: "aucune" }, { t: "sa tension monte encore", e: "aucune" }] },
    secousse: { capacites: MYO, juste: 0, options: [{ t: "du trait de stimulation au début", e: "aucune" }, { t: "du trait de stimulation au somme", e: "mu.latence-contraction" }, { t: "du début de la montée au retour", e: "aucune" }] },
    tetanos: { capacites: MYO, juste: 0, options: [{ t: "le muscle commence à se relâcher", e: "aucune" }, { t: "le muscle se fatigue à chaque st", e: "mu.fusion-fatigue" }, { t: "les stimulations de (b) sont plu", e: "mu.frequence-intensite" }] },
    fibre: { capacites: STR, juste: 0, options: [{ t: "une seule cellule, très allongée", e: "aucune" }, { t: "plusieurs cellules collées bout", e: "mu.cellules-multiples" }, { t: "un long filament de protéine, co", e: "mu.fibre-filament" }] },
    "bande-sombre": { capacites: STR, juste: 0, options: [{ t: "elle contient la myosine, en par", e: "aucune" }, { t: "elle ne contient que de l’actine", e: "mu.claire-sombre-inversees" }, { t: "elle ne contient que de la myosi", e: "mu.zoneh-bande-sombre" }] },
    "bande-constante": { capacites: [], juste: null, options: [{ t: "la sombre garde sa longueur, la", e: "aucune" }, { t: "la claire garde sa longueur, la", e: "aucune" }, { t: "toutes deux raccourcissent", e: "aucune" }] },
    glisser: { capacites: STR, juste: 0, options: [{ t: "de la strie Z à la zone H : 13 a", e: "aucune" }, { t: "la bande sombre : 24 avant, 24 a", e: "mu.une-seule-sorte" }, { t: "la bande claire : 12 avant, 8 ap", e: "mu.ressorts" }] },
    "mesure-h": { capacites: STR, juste: 0, options: [{ t: "8 graduations", e: "aucune" }, { t: "9 graduations", e: "mu.deltal-moitie" }, { t: "6 graduations", e: "mu.deltal-double" }] },
    "v-savoir": { capacites: [], juste: 0, options: [{ t: "l’hydrolyse de l’ATP en ADP + Pi", e: "aucune" }, { t: "l’oxydation du glucose par la re", e: "aucune" }, { t: "la synthèse de l’ATP à partir d’", e: "aucune" }] },
    calcium: { capacites: MEC, juste: 0, options: [{ t: "il ne se contracte pas : les sit", e: "aucune" }, { t: "il se contracte : le Ca²⁺ relie", e: "mu.ca-lien" }, { t: "il se contracte : l’ATP suffit à", e: "mu.atp-ca-confondus" }] },
    pivot: { capacites: MEC, juste: 0, options: [{ t: "vers la gauche, donc vers le cen", e: "aucune" }, { t: "vers la droite, comme la premièr", e: "mu.pivot-sens" }, { t: "nulle part : c’est la tête qui a", e: "mu.myosine-mobile" }] },
    "sans-hydrolyse": { capacites: MEC, juste: 0, options: [{ t: "elles se décrochent puis ne se r", e: "aucune" }, { t: "elles restent accrochées à l’act", e: "mu.fixation-hydrolyse" }, { t: "rien ne change, l’ATP fixé suffi", e: "mu.hydrolyse-inutile" }] },
    "retour-rigidite": { capacites: MEC, juste: 0, options: [{ t: "sans ATP, les têtes restent accr", e: "aucune" }, { t: "sans ATP, les têtes se décrochen", e: "mu.atp-accrochage" }, { t: "sans ATP, les filaments d’actine", e: "mu.ressorts" }] },
    relachement: { capacites: MEC, juste: 0, options: [{ t: "le Ca²⁺ retourne dans le réticul", e: "aucune" }, { t: "l’ATP est consommé, les têtes lâ", e: "mu.relachement-passif" }, { t: "les filaments d’actine reprennen", e: "mu.ressorts" }] },
    "poing-retour": { capacites: MEC, juste: 0, options: [{ t: "pour serrer et pour relâcher", e: "aucune" }, { t: "pour serrer, mais pas pour relâc", e: "mu.atp-accrochage" }, { t: "pour relâcher, mais pas pour ser", e: "mu.hydrolyse-inutile" }] },
    rappel: { capacites: STR, juste: 0, options: [{ t: "la sombre ne change pas, la clai", e: "aucune" }, { t: "la sombre s’allonge, la claire e", e: "mu.ressorts" }, { t: "la sombre s’allonge, la claire e", e: "mu.claire-sombre-inversees" }] },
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
    "bac-q1": { capacites: RAI3, juste: 0, options: [{ t: "le Ca⁺⁺ : sans son action (3), r", e: "aucune" }, { t: "le Ca⁺⁺ et la présence d’ATP : q", e: "mu.hydrolyse-inutile" }, { t: "le Ca⁺⁺ seulement : sans son act", e: "mu.document-moitie" }] },
    "bac-p1": { capacites: MEC, juste: 0, options: [{ t: "(1, d) ; (2, a) ; (3, e) ; (4, b", e: "aucune" }, { t: "(1, a) ; (2, d) ; (3, e) ; (4, b", e: "mu.ca-energie" }, { t: "(1, d) ; (2, e) ; (3, b) ; (4, a", e: "mu.pcr-carburant" }] },
    "bac2-q1": { capacites: FIB, juste: 0, options: [{ t: "type I : aérobie, car riche en e", e: "aucune" }, { t: "type I : anaérobie, car pauvre e", e: "mu.ldh-respiration" }, { t: "type I : aérobie, car pauvre en", e: "mu.plus-vitesse" }] },
    "bac2-q2": { capacites: FIB, juste: 0, options: [{ t: "chez l’athlète, le type II domin", e: "aucune" }, { t: "chez l’athlète, le type I domine", e: "mu.types-inverses" }, { t: "chez l’athlète, le type II domin", e: "mu.type2-faible" }] },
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
