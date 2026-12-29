/**
 * Catalogue d'apprentissage de la leçon `immunite-reponse` (format v3)
 * et de ses 9 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/immunite-reponse-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/immunite-reponse.js` (les libellés `erreur`,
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

const REP = ["svt-svt 5.2.3"];
const RAI = ["svt-svt 5.2.4"];
const COO = ["svt-svt 5.2.5"];
const MAR = ["svt-svt 5.1.2"];

export const IMMUNITE_REPONSE: CatalogueLecon = {
  lecon: "immunite-reponse",
  matiere: "svt",
  signature:
    "avance-pari,sav-cmh,sav-mitose,nossal-lire,nossal-pari,choisir,phases,tube-pari,y,neutraliser,limite-pari,lyse-lire,souche,perce,rappel,thymus-pari,organes,probleme,lots,bac22-cooperer,bac22-nature,lt4,messager,cooperation,bac22-courbe,bac22-chaine,deuxieme-pari,deux-courbes,transfert-pari,bac17-copie,seul24-test,seul24-courbes,seul24-schema,hypothese,verifier,bac-redige,retour,fin",
  questions: {
    "avance-pari": { capacites: [], juste: null, options: [{ t: "De la molécule : elle a servi de", e: "aucune" }, { t: "De la souris : elle savait déjà", e: "aucune" }, { t: "De nulle part : un anticorps pre", e: "aucune" }] },
    "sav-cmh": { capacites: MAR, juste: 0, options: [{ t: "Sur son propre CMH, de classe II", e: "aucune" }, { t: "Sur son propre CMH, de classe I", e: "ims.support-peptide" }, { t: "Sur le CMH de la bactérie avalée", e: "ims.support-peptide" }] },
    "sav-mitose": { capacites: [], juste: 0, options: [{ t: "8 cellules, avec les mêmes gènes", e: "aucune" }, { t: "6 cellules, avec les mêmes gènes", e: "inattention" }, { t: "8 cellules, avec des gènes diffé", e: "aucune" }] },
    "nossal-lire": { capacites: REP, juste: 0, options: [{ t: "Il a libéré une substance dans l", e: "aucune" }, { t: "Il a bloqué les flagelles avec s", e: "imr.contact" }, { t: "Il a avalé les bactéries, puis l", e: "aucune" }] },
    "nossal-pari": { capacites: [], juste: null, options: [{ t: "Elles s’arrêtent : les anticorps", e: "aucune" }, { t: "Elles nagent : ces anticorps vis", e: "aucune" }, { t: "Elles nagent : les anticorps ont", e: "aucune" }] },
    choisir: { capacites: [], juste: null, options: [{ t: "Aucun : ils ne l’ont jamais renc", e: "aucune" }, { t: "Quelques-uns : leur récepteur lu", e: "aucune" }, { t: "Tous : un récepteur s’adapte à l", e: "aucune" }] },
    "tube-pari": { capacites: [], juste: null, options: [{ t: "Percés : les anticorps les ont d", e: "aucune" }, { t: "Entiers, avec des anticorps fixé", e: "aucune" }, { t: "Entiers, sans aucun anticorps de", e: "aucune" }] },
    y: { capacites: REP, juste: 0, options: [{ t: "Deux antigènes du même type", e: "aucune" }, { t: "Deux antigènes de types différen", e: "imr.vise-tout" }, { t: "Un antigène et un plasmocyte", e: "aucune" }] },
    "limite-pari": { capacites: [], juste: null, options: [{ t: "Elle guérit : les anticorps y en", e: "aucune" }, { t: "Elle fait des virus : les antico", e: "aucune" }, { t: "Elle s’arrête : les anticorps bl", e: "aucune" }] },
    souche: { capacites: REP, juste: 2, options: [{ t: "Le peptide du virus, seul", e: "imr.cmh-oublie" }, { t: "Le CMH de la cellule, seul", e: "aucune" }, { t: "Le peptide et le CMH, ensemble", e: "aucune" }] },
    rappel: { capacites: REP, juste: 0, options: [{ t: "Sans LB : la toxine. Sans LT8 :", e: "aucune" }, { t: "Sans LB : le virus dans la cellu", e: "imr.lb-lt" }, { t: "Sans LB : les deux dangers. Sans", e: "imr.anticorps-dedans" }, { t: "Sans LB : aucun des deux. Sans L", e: "imr.lb-lt" }] },
    "thymus-pari": { capacites: [], juste: null, options: [{ t: "Rejeté : les anticorps suffisent", e: "aucune" }, { t: "Rejeté : les LT mûrissent ailleu", e: "aucune" }, { t: "Gardé : il manque des LT", e: "aucune" }, { t: "Gardé : il manque tous les lymph", e: "aucune" }] },
    probleme: { capacites: RAI, juste: 0, options: [{ t: "Peu d’anticorps, avec un taux de", e: "aucune" }, { t: "Aucun lymphocyte T, avec un thym", e: "aucune" }, { t: "Des infections, avec peu d’antic", e: "aucune" }] },
    lots: { capacites: COO, juste: 0, options: [{ t: "Le lot 3 seul", e: "aucune" }, { t: "Les lots 1 et 3", e: "imr.lb-seuls" }, { t: "Les lots 2 et 3", e: "imr.lb-lt" }] },
    "bac22-cooperer": { capacites: COO, juste: 0, options: [{ t: "1, 2 et 3 : les LB, les LT, puis", e: "aucune" }, { t: "1, 3 et 4 : les LB, les deux, pu", e: "imr.comparaison" }, { t: "2, 3 et 4 : les LT, les deux, pu", e: "imr.comparaison" }] },
    "bac22-nature": { capacites: COO, juste: 0, options: [{ t: "Humorale : le sérum agglutine le", e: "aucune" }, { t: "Humorale : on a injecté des LB à", e: "imr.justification" }, { t: "Cellulaire : on a injecté des LT", e: "imr.justification" }, { t: "Cellulaire : le sérum agglutine", e: "imr.lb-lt" }] },
    lt4: { capacites: REP, juste: 0, options: [{ t: "Rien : il lit un peptide sur un", e: "aucune" }, { t: "Il la tue : il libère des perfor", e: "imr.lt4-tueur" }, { t: "Il s’active : il reconnaît la ba", e: "imr.lt4-direct" }] },
    messager: { capacites: COO, juste: 0, options: [{ t: "Un message dissous dans le liqui", e: "aucune" }, { t: "Un contact avec les premiers LT", e: "imr.contact" }, { t: "Le temps passé dans ces cultures", e: "aucune" }] },
    "bac22-courbe": { capacites: RAI, juste: 0, options: [{ t: "Il reste bas jusqu’à 10, puis il", e: "aucune" }, { t: "Il augmente dès le départ, de 0", e: "inattention" }, { t: "Il augmente jusqu’à 10³, puis se", e: "inattention" }] },
    "deuxieme-pari": { capacites: [], juste: null, options: [{ t: "Pareille : tout recommence à zér", e: "aucune" }, { t: "Plus forte : le corps garde une", e: "aucune" }, { t: "Plus faible : les défenses ont d", e: "aucune" }] },
    "deux-courbes": { capacites: REP, juste: 0, options: [{ t: "Le virus disparaît vers le jour", e: "aucune" }, { t: "Les LTc montent jusqu’à 4900, au", e: "imr.rapide-fort" }, { t: "Les anticorps montent jusqu’à 11", e: "imr.rapide-fort" }] },
    "transfert-pari": { capacites: [], juste: null, options: [{ t: "Autant d’anticorps que la souris", e: "aucune" }, { t: "Plus d’anticorps que la souris 4", e: "aucune" }, { t: "Moins d’anticorps que la souris", e: "aucune" }] },
    hypothese: { capacites: RAI, juste: 0, options: [{ t: "Le THC affaiblit les défenses co", e: "aucune" }, { t: "Le THC renforce les défenses con", e: "aucune" }, { t: "Le THC laisse la tumeur se dével", e: "imr.hypothese-resultat" }] },
    retour: { capacites: REP, juste: 0, options: [{ t: "Quelques LB adaptés, mais aucun", e: "aucune" }, { t: "Quelques LB adaptés, et leurs an", e: "imr.memoire-anticorps" }, { t: "Aucun LB adapté, mais quelques a", e: "aucune" }, { t: "Aucun LB adapté, et aucun antico", e: "imr.moule" }] },
  },
  gabarits: {
    "rep-puits": {
      capacites: ["svt-svt 5.2.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "résultat mal lu": "inattention",
        "un anticorps ou un lymphocyte cru bon pour tout": "imr.vise-tout",
        "une idée sans rapport avec la question": "aucune",
      },
    },
    "rep-phases": {
      capacites: ["svt-svt 5.2.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "phases dans le désordre": "aucune",
        "la mitose crue changer les gènes": "aucune",
        "rôle du thymus et de la moelle échangé": "imr.thymus",
        "une idée sans rapport avec la question": "aucune",
        "l’antigène cru fabriquer la bonne cellule": "imr.moule",
      },
    },
    "rep-anticorps": {
      capacites: ["svt-svt 5.2.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "l’anticorps cru capable d’entrer dans une cellule": "imr.anticorps-dedans",
        "une idée sans rapport avec la question": "aucune",
        "LT4 et LTc confondus": "imr.lt4-tueur",
        "l’anticorps cru capable de détruire seul": "imr.anticorps-detruit",
        "un anticorps ou un lymphocyte cru bon pour tout": "imr.vise-tout",
      },
    },
    "rep-lyse": {
      capacites: ["svt-svt 5.2.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "un seul virus cru capable de faire agir des LTc": "aucune",
        "résultat mal lu": "inattention",
        "une comparaison qui prouve autre chose": "imr.comparaison",
        "le CMH ou le peptide oublié": "imr.cmh-oublie",
        "une idée sans rapport avec la question": "aucune",
        "un anticorps ou un lymphocyte cru bon pour tout": "imr.vise-tout",
      },
    },
    "rep-ltc": {
      capacites: ["svt-svt 5.2.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "phases dans le désordre": "aucune",
        "LT4 et LTc confondus": "imr.lt4-tueur",
        "l’anticorps cru capable d’entrer dans une cellule": "imr.anticorps-dedans",
        "une idée sans rapport avec la question": "aucune",
        "LB et LT échangés": "imr.lb-lt",
      },
    },
    "rep-lots": {
      capacites: ["svt-svt 5.2.4", "svt-svt 5.2.5"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "les LB crus suffisants": "imr.lb-seuls",
        "une comparaison qui prouve autre chose": "imr.comparaison",
        "deux choses changées dans une comparaison": "imr.comparaison",
        "LB et LT échangés": "imr.lb-lt",
        "le message pris pour un contact": "imr.contact",
        "l’antigène oublié": "imr.comparaison",
      },
    },
    "rep-hypothese": {
      capacites: ["svt-svt 5.2.4"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "conclusion inverse": "aucune",
        "le résultat répété à la place d’une cause": "imr.hypothese-resultat",
        "résultat mal lu": "inattention",
      },
    },
    "rep-courbes": {
      capacites: ["svt-svt 5.2.3", "svt-svt 5.2.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "résultat mal lu": "inattention",
        "plus rapide et plus fort confondus": "imr.rapide-fort",
        "LB et LT échangés": "imr.lb-lt",
        "la mémoire attribuée aux anticorps": "imr.memoire-anticorps",
        "la mémoire oubliée": "imr.memoire-oubliee",
      },
    },
    "rep-partie-un": {
      capacites: ["svt-svt 5.2.6", "svt-svt 5.2.7"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "LB et LT échangés": "imr.lb-lt",
        "LT4 et LTc confondus": "imr.lt4-tueur",
        "une idée sans rapport avec la question": "aucune",
        "un anticorps ou un lymphocyte cru bon pour tout": "imr.vise-tout",
        "résultat mal lu": "inattention",
        "plus rapide et plus fort confondus": "imr.rapide-fort",
        "la mémoire oubliée": "imr.memoire-oubliee",
        "phases dans le désordre": "aucune",
        "la mémoire attribuée aux anticorps": "imr.memoire-anticorps",
        "le CMH ou le peptide oublié": "imr.cmh-oublie",
      },
    },
  },
};
