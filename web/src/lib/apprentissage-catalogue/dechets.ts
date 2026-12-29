/**
 * Catalogue d'apprentissage de la leçon `dechets` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/dechets-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/dechets.js` (les libellés `erreur`,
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

const PB = ["svt-pc 3.1.1"];
const CAR = ["svt-pc 3.1.2"];
const MOY = ["svt-pc 3.1.3"];
const DON = ["svt-pc 3.1.4"];
const DC = ["svt-pc 3.1.2", "svt-pc 3.1.4"];
const VAL = ["svt-pc 3.1.3", "svt-pc 3.1.5"];
const IMP = ["svt-pc 3.1.6"];
const REP = ["svt-pc 3.1.6", "svt-pc 3.1.7"];
const MES = ["svt-pc 3.1.8"];
const EXP = ["svt-pc 3.1.4", "svt-pc 3.1.6"];

export const DECHETS: CatalogueLecon = {
  lecon: "dechets",
  matiere: "svt",
  signature:
    "marais,boue,sac,decrire,metaux,risque,comparer,deduire,deux-bacs,produits,nommer,bruler,lequel,rappel,tri,interet,cendres,pluie,probleme,lixiviat,casier,mesures,bac-verbes,bac-copie,bac-valoriser,dbo,bac-comparer,bac-chaine,seul-comparer,seul-expliquer,definir,bac-redige,fin",
  questions: {
    marais: { capacites: [], juste: null, options: [{ t: "La flamme s’éteint, comme dans d", e: "aucune" }, { t: "Le gaz prend feu, avec une flamm", e: "aucune" }, { t: "Rien, car c’est de l’air pris da", e: "aucune" }] },
    boue: { capacites: MOY, juste: 0, options: [{ t: "De microbes, qui se nourrissent", e: "aucune" }, { t: "Des feuilles mortes, qui respire", e: "aucune" }, { t: "De la terre, qui laisse monter u", e: "aucune" }] },
    sac: { capacites: [], juste: null, options: [{ t: "Les emballages et les sacs en pl", e: "aucune" }, { t: "Les restes de cuisine et les épl", e: "aucune" }, { t: "Les journaux, le papier et le ca", e: "aucune" }] },
    metaux: { capacites: DON, juste: 0, options: [{ t: "Ils montent de 0,4 % en 1960 à 4", e: "aucune" }, { t: "Ils montent sans arrêt, avec 0,4", e: "dec.sens-incomplet" }, { t: "Ils baissent de moitié, avec 4 %", e: "dec.sens-incomplet" }] },
    risque: { capacites: DC, juste: 0, options: [{ t: "Le plastique et les métaux", e: "aucune" }, { t: "Les matières organiques", e: "dec.abondant-durable" }, { t: "Le papier et le carton", e: "aucune" }] },
    deduire: { capacites: CAR, juste: 0, options: [{ t: "Les ordures du Maroc sont surtou", e: "aucune" }, { t: "Les ordures du Maroc ont 80 % de", e: "dec.valeurs-sans-phrase" }, { t: "Les ordures du Maroc sont plus a", e: "aucune" }] },
    "deux-bacs": { capacites: [], juste: null, options: [{ t: "Le bac ouvert", e: "aucune" }, { t: "Le bac fermé", e: "aucune" }, { t: "Les deux bacs", e: "aucune" }] },
    nommer: { capacites: MOY, juste: 1, options: [{ t: "La production du biogaz", e: "dec.avec-sans-o2" }, { t: "Le compostage", e: "aucune" }, { t: "L’incinération", e: "aucune" }, { t: "Le recyclage", e: "aucune" }] },
    bruler: { capacites: MOY, juste: 0, options: [{ t: "La chaleur utile baisse, car l’e", e: "aucune" }, { t: "La chaleur utile augmente, car l", e: "aucune" }, { t: "La chaleur utile ne change pas,", e: "aucune" }] },
    lequel: { capacites: MOY, juste: 0, options: [{ t: "La méthanisation pour A, l’incin", e: "aucune" }, { t: "L’incinération pour A, la méthan", e: "dec.techniques-se-valent" }, { t: "L’incinération pour A comme pour", e: "dec.techniques-se-valent" }] },
    rappel: { capacites: MOY, juste: 0, options: [{ t: "Du méthane, car l’air n’y entre", e: "aucune" }, { t: "Du compost, car les microbes ont", e: "dec.avec-sans-o2" }, { t: "Rien, car les microbes s’arrêten", e: "dec.sans-air-rien-ne-vit" }] },
    tri: { capacites: MOY, juste: 0, options: [{ t: "E3 → E2 → E4 → E5 → E1", e: "aucune" }, { t: "E3 → E5 → E4 → E1 → E2", e: "inattention" }, { t: "E3 → E4 → E1 → E2 → E5", e: "inattention" }, { t: "E3 → E1 → E2 → E5 → E4", e: "inattention" }] },
    cendres: { capacites: REP, juste: 0, options: [{ t: "De la chaleur, des cendres et de", e: "aucune" }, { t: "De la chaleur, et plus aucun déc", e: "dec.feu-fait-disparaitre" }, { t: "De la chaleur, de l’eau et du mé", e: "dec.avec-sans-o2" }] },
    pluie: { capacites: [], juste: null, options: [{ t: "Rien : la terre les a enfermées", e: "aucune" }, { t: "Un jus sale, mais pas de gaz", e: "aucune" }, { t: "Un jus sale, et un gaz qui brûle", e: "aucune" }] },
    probleme: { capacites: PB, juste: 0, options: [{ t: "Comment une décharge peut-elle p", e: "aucune" }, { t: "La décharge a peut-être pollué l", e: "dec.probleme-hypothese" }, { t: "Faut-il interdire toutes les déc", e: "aucune" }] },
    casier: { capacites: MOY, juste: 2, options: [{ t: "La proposition a", e: "dec.techniques-se-valent" }, { t: "La proposition b", e: "dec.techniques-se-valent" }, { t: "La proposition c", e: "aucune" }, { t: "La proposition d", e: "dec.techniques-se-valent" }] },
    mesures: { capacites: MES, juste: 0, options: [{ t: "Un fond étanche sous la décharge", e: "aucune" }, { t: "Une couche de terre sur la décha", e: "dec.sol-nettoie" }, { t: "Des puits fermés, et de l’eau li", e: "dec.mesure-a-cote" }] },
    "bac-verbes": { capacites: DON, juste: 0, options: [{ t: "Repérer les verbes qui disent qu", e: "aucune" }, { t: "Recopier le tableau, sans oublie", e: "dec.valeurs-sans-phrase" }, { t: "Chercher dans le cours ce qu’est", e: "aucune" }] },
    "bac-valoriser": { capacites: VAL, juste: 0, options: [{ t: "Le compostage et la méthanisatio", e: "aucune" }, { t: "Le recyclage et l’enfouissement", e: "dec.techniques-se-valent" }, { t: "L’incinération et l’enfouissemen", e: "dec.techniques-se-valent" }] },
    dbo: { capacites: DON, juste: 0, options: [{ t: "Il y a beaucoup de matière à oxy", e: "aucune" }, { t: "Il y a beaucoup de dioxygène dis", e: "dec.dbo-reserve" }, { t: "Il y a beaucoup de microbes mort", e: "dec.dbo-reserve" }] },
    "seul-comparer": { capacites: DON, juste: 0, options: [{ t: "Les cinq métaux sont plus concen", e: "aucune" }, { t: "Le cuivre est le plus concentré", e: "dec.valeurs-sans-phrase" }, { t: "Les cinq métaux sont présents da", e: "dec.valeurs-sans-phrase" }] },
    "seul-expliquer": { capacites: EXP, juste: 0, options: [{ t: "tannage → déchets chargés en mét", e: "aucune" }, { t: "tannage → métaux versés dans l’o", e: "dec.maillon" }, { t: "tannage → cuir chargé en métaux", e: "dec.maillon" }] },
    definir: { capacites: MOY, juste: 0, options: [{ t: "Un liquide issu de l’eau qui tra", e: "aucune" }, { t: "Un liquide très sale et toxique,", e: "dec.definition-incomplete" }, { t: "Un gaz issu de la fermentation d", e: "dec.definition-incomplete" }] },
  },
  gabarits: {
    "lire-evolution": {
      capacites: ["svt-pc 3.1.4", "svt-pc 3.1.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "tableau lu à l’envers": "inattention",
        "valeurs lues sans la phrase qui va avec": "dec.valeurs-sans-phrase",
        "écart mal calculé": "inattention",
        "part et durée confondues": "dec.abondant-durable",
        "sens sans valeur, ou changement de sens oublié": "dec.sens-incomplet",
      },
    },
    "comparer-lieux": {
      capacites: ["svt-pc 3.1.4", "svt-pc 3.1.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "critères ou lieux échangés": "inattention",
        "valeurs lues sans la phrase qui va avec": "dec.valeurs-sans-phrase",
        "taux pris pour une quantité": "aucune",
      },
    },
    "avec-sans-o2": {
      capacites: ["svt-pc 3.1.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "sans air, plus rien ne vit": "dec.sans-air-rien-ne-vit",
        "avec et sans dioxygène échangés": "dec.avec-sans-o2",
        "technique qui ne va pas avec le but ou le déchet": "dec.techniques-se-valent",
      },
    },
    "quelle-filiere": {
      capacites: ["svt-pc 3.1.3", "svt-pc 3.1.5"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "technique qui ne va pas avec le but ou le déchet": "dec.techniques-se-valent",
        "enfouir pris pour valoriser": "dec.techniques-se-valent",
        "économique et écologique échangés": "dec.economique-ecologique",
        "brûler fait tout disparaître": "dec.feu-fait-disparaitre",
      },
    },
    "chaine-lixiviat": {
      capacites: ["svt-pc 3.1.6", "svt-pc 3.1.7"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "maillon oublié ou mal placé": "dec.maillon",
        "le sol nettoie tout": "dec.sol-nettoie",
        "domaines échangés": "dec.economique-ecologique",
      },
    },
    "exercice-type": {
      capacites: ["svt-pc 3.1.4", "svt-pc 3.1.5", "svt-pc 3.1.6", "svt-pc 3.1.7"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "critères ou lieux échangés": "inattention",
        "valeurs lues sans la phrase qui va avec": "dec.valeurs-sans-phrase",
        "baisse lente prise pour stable": "aucune",
        "maillon oublié ou mal placé": "dec.maillon",
        "avec et sans dioxygène échangés": "dec.avec-sans-o2",
        "la DBO₅ prise pour une réserve": "dec.dbo-reserve",
      },
    },
    "partie-un": {
      capacites: ["svt-pc 3.1.1", "svt-pc 3.1.3", "svt-pc 3.1.8"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "enfouir pris pour valoriser": "dec.techniques-se-valent",
        "technique qui ne va pas avec le but ou le déchet": "dec.techniques-se-valent",
        "le sol nettoie tout": "dec.sol-nettoie",
        "opinion prise pour un problème": "aucune",
        "hypothèse prise pour un problème": "dec.probleme-hypothese",
        "mesure qui protège autre chose": "dec.mesure-a-cote",
        "avec et sans dioxygène échangés": "dec.avec-sans-o2",
        "critères ou lieux échangés": "inattention",
        "mesure qui pollue": "dec.mesure-a-cote",
        "brûler fait tout disparaître": "dec.feu-fait-disparaitre",
        "maillon oublié ou mal placé": "dec.maillon",
      },
    },
    "definir-nommer": {
      capacites: ["svt-pc 3.1.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "avec et sans dioxygène échangés": "dec.avec-sans-o2",
        "définition incomplète ou voisine": "dec.definition-incomplete",
      },
    },
  },
};
