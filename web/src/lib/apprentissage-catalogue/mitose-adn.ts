/**
 * Catalogue d'apprentissage de la leçon `mitose-adn` (format v3)
 * et de ses 9 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/mitose-adn-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/mitose-adn.js` (les libellés `erreur`,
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

const LOC = ["svt-svt 2.1.1", "svt-pc 2.1.1"];
const PHASES = ["svt-svt 2.1.2", "svt-pc 2.1.2"];
const CYCLE = ["svt-svt 2.1.3", "svt-pc 2.1.3"];
const ROLE = ["svt-svt 2.1.4", "svt-pc 2.1.4"];
const NATURE = ["svt-svt 2.1.5", "svt-pc 2.1.5"];
const CHROMO = ["svt-svt 2.1.6", "svt-pc 2.1.6"];
const COPIE = ["svt-svt 2.1.7", "svt-pc 2.1.7"];

export const MITOSE_ADN: CatalogueLecon = {
  lecon: "mitose-adn",
  matiere: "svt",
  signature:
    "v-savoir,enigme,prophase,metaphase,anaphase,telophase,ordre-phases,vegetale,acetabulaire,noyau-conclusion,chromosomes-role,griffith,avery-protocole,avery,hershey-chase,adn-support,coloration,une-molecule,g1,phase-s,g2-compte,ou-mitose,condensation,chute,g1-fille,cycle-roue,rappel,nucleotide,complementaire,trois-modeles,meselson-1,meselson-2,replication,deux-filles,retour-enigme,memes-adn,bac-qcm-g1,bac-qcm-s,bac-qcm-mitose,bac-doc,bac-lignes,bac-2,bac-2-suite,fin",
  questions: {
    "v-savoir": { capacites: LOC, juste: 0, options: [{ t: "dans le noyau, 46", e: "aucune" }, { t: "dans le cytoplasme, 46", e: "mitose.cytoplasme-commande" }, { t: "dans le noyau, 23", e: "aucune" }] },
    enigme: { capacites: [], juste: null, options: [{ t: "2 : chacune reçoit la moitié", e: "aucune" }, { t: "4 : chacune autant que la mère", e: "aucune" }, { t: "cela dépend du hasard du partage", e: "aucune" }] },
    prophase: { capacites: PHASES, juste: 0, options: [{ t: "deux copies identiques, jointes", e: "aucune" }, { t: "deux chromosomes collés : il y e", e: "mitose.chromatide-chromosome" }, { t: "une copie du père, une copie de", e: "meiose.soeurs-homologues" }] },
    metaphase: { capacites: [], juste: null, options: [{ t: "un par un, sur une même ligne", e: "aucune" }, { t: "par paires, les deux de même tai", e: "aucune" }, { t: "en désordre", e: "aucune" }] },
    anaphase: { capacites: PHASES, juste: 0, options: [{ t: "les deux chromatides de chaque c", e: "aucune" }, { t: "les deux chromosomes de chaque p", e: "mitose.moitie" }, { t: "les chromosomes, partis au hasar", e: "mitose.hasard" }] },
    vegetale: { capacites: PHASES, juste: 0, options: [{ t: "une cloison se construit au mili", e: "aucune" }, { t: "la cellule s’étrangle au milieu,", e: "mitose.vegetale-animale" }, { t: "elle garde deux noyaux dans une", e: "aucune" }] },
    acetabulaire: { capacites: [], juste: null, options: [{ t: "celle de l’espèce du pied", e: "aucune" }, { t: "celle de l’espèce de la tige gre", e: "aucune" }, { t: "un mélange des deux", e: "aucune" }] },
    "noyau-conclusion": { capacites: LOC, juste: 0, options: [{ t: "ce qui commande la forme est dan", e: "aucune" }, { t: "ce qui commande la forme est dan", e: "mitose.conclure-au-dela" }, { t: "ce qui commande la forme est dan", e: "mitose.cytoplasme-commande" }] },
    "chromosomes-role": { capacites: ROLE, juste: 0, options: [{ t: "chaque fille en reçoit un exempl", e: "aucune" }, { t: "ils se trouvent dans le noyau de", e: "mitose.noyau-suffit" }, { t: "ils sont répartis au hasard entr", e: "mitose.hasard" }] },
    griffith: { capacites: [], juste: null, options: [{ t: "elle vit : aucune des deux ne tu", e: "aucune" }, { t: "elle meurt, et son sang contient", e: "aucune" }, { t: "elle meurt, mais son sang ne con", e: "aucune" }] },
    "avery-protocole": { capacites: NATURE, juste: 0, options: [{ t: "détruire un type de molécule de", e: "aucune" }, { t: "injecter l’extrait entier à beau", e: "mitose.eprouver-sans-varier" }, { t: "observer l’extrait entier au mic", e: "mitose.eprouver-sans-varier" }] },
    avery: { capacites: [], juste: null, options: [{ t: "les protéines", e: "aucune" }, { t: "l’ADN", e: "aucune" }, { t: "les deux : il faut les deux", e: "aucune" }] },
    "hershey-chase": { capacites: [], juste: null, options: [{ t: "surtout dans le culot, avec les", e: "aucune" }, { t: "surtout dans le surnageant, avec", e: "aucune" }, { t: "à moitié dans chacun", e: "aucune" }] },
    "adn-support": { capacites: NATURE, juste: 0, options: [{ t: "l’ADN, la seule molécule du viru", e: "aucune" }, { t: "les protéines, plus variées que", e: "mitose.proteines-heredite" }, { t: "les deux, que le virus utilise t", e: "aucune" }] },
    coloration: { capacites: CHROMO, juste: 0, options: [{ t: "les chromosomes contiennent de l", e: "aucune" }, { t: "les chromosomes ne sont faits qu", e: "mitose.coloration-composition" }, { t: "l’ADN se trouve partout dans la", e: "mitose.cytoplasme-commande" }] },
    "une-molecule": { capacites: CHROMO, juste: 0, options: [{ t: "une seule, très longue, repliée", e: "aucune" }, { t: "plusieurs, mises bout à bout", e: "mitose.chromatide-plusieurs-molecules" }, { t: "deux, une du père et une de la m", e: "meiose.soeurs-homologues" }] },
    g1: { capacites: CYCLE, juste: 0, options: [{ t: "une chromatide, en long filament", e: "aucune" }, { t: "deux chromatides, en X", e: "mitose.toujours-en-x" }, { t: "deux chromatides, en filament", e: "aucune" }] },
    "phase-s": { capacites: [], juste: null, options: [{ t: "à aucun moment", e: "aucune" }, { t: "pendant l’interphase", e: "aucune" }, { t: "pendant la division", e: "aucune" }] },
    "g2-compte": { capacites: CYCLE, juste: 0, options: [{ t: "4, chacun à deux chromatides", e: "aucune" }, { t: "8, chacun à une chromatide", e: "meiose.adn-chromosomes" }, { t: "8, chacun à deux chromatides", e: "meiose.adn-chromosomes" }] },
    "ou-mitose": { capacites: [], juste: null, options: [{ t: "sur la montée", e: "aucune" }, { t: "à la fin du palier haut, jusqu’à", e: "aucune" }, { t: "sur le palier bas, après la chut", e: "aucune" }] },
    condensation: { capacites: CYCLE, juste: 0, options: [{ t: "sa forme : le même ADN, replié,", e: "aucune" }, { t: "sa quantité d’ADN : un X contien", e: "mitose.mitose-double-adn" }, { t: "son nombre : chaque X compte pou", e: "mitose.chromatide-chromosome" }] },
    chute: { capacites: CYCLE, juste: 0, options: [{ t: "4 chromosomes à une chromatide,", e: "aucune" }, { t: "2 chromosomes à deux chromatides", e: "mitose.moitie" }, { t: "4 chromosomes à deux chromatides", e: "aucune" }] },
    rappel: { capacites: CYCLE, juste: 0, options: [{ t: "4 chromosomes à deux chromatides", e: "aucune" }, { t: "8 chromosomes à une chromatide,", e: "mitose.chromatide-chromosome" }, { t: "4 chromosomes à une chromatide,", e: "mitose.copie-oubliee" }] },
    complementaire: { capacites: CHROMO, juste: 0, options: [{ t: "TACGGT", e: "aucune" }, { t: "ATGCCA", e: "mitose.complementaire-identique" }, { t: "GCATTG", e: "mitose.appariement-faux" }] },
    "meselson-1": { capacites: [], juste: null, options: [{ t: "deux bandes, une lourde et une l", e: "aucune" }, { t: "une seule bande, intermédiaire", e: "aucune" }, { t: "une seule bande, légère", e: "aucune" }] },
    "meselson-2": { capacites: COPIE, juste: 0, options: [{ t: "deux bandes, intermédiaire et lé", e: "aucune" }, { t: "deux bandes, intermédiaire et lé", e: "mitose.part-hybrides" }, { t: "une seule bande, entre intermédi", e: "mitose.generation-1-tranche" }] },
    "deux-filles": { capacites: COPIE, juste: 0, options: [{ t: "identiques entre elles et à la m", e: "aucune" }, { t: "complémentaires l’une de l’autre", e: "mitose.filles-complementaires" }, { t: "l’une ancienne, l’autre neuve", e: "mitose.conservatif" }] },
    "retour-enigme": { capacites: CYCLE, juste: 0, options: [{ t: "la phase S copie chaque ADN, la", e: "aucune" }, { t: "la mitose copie chaque ADN, puis", e: "mitose.mitose-double-adn" }, { t: "chaque fille reçoit la moitié de", e: "mitose.moitie" }] },
    "memes-adn": { capacites: ROLE, juste: 0, options: [{ t: "le même : toutes deux viennent d", e: "aucune" }, { t: "différent : elles font des chose", e: "mitose.adn-different-cellules" }, { t: "le même nombre de chromosomes :", e: "mitose.adn-different-cellules" }] },
    "bac-qcm-g1": { capacites: CYCLE, juste: 1, options: [{ t: "(2, a)", e: "aucune" }, { t: "(2, b)", e: "aucune" }, { t: "(2, c)", e: "aucune" }, { t: "(2, d)", e: "mitose.toujours-en-x" }] },
    "bac-qcm-s": { capacites: CYCLE, juste: 0, options: [{ t: "(4, a)", e: "aucune" }, { t: "(4, b)", e: "mitose.copie-oubliee" }, { t: "(4, c)", e: "mitose.yeux-persistent" }, { t: "(4, d)", e: "mitose.copie-oubliee" }] },
    "bac-qcm-mitose": { capacites: PHASES, juste: 1, options: [{ t: "(4, a)", e: "mitose.mitose-meiose" }, { t: "(4, b)", e: "aucune" }, { t: "(4, c)", e: "mitose.mitose-meiose" }, { t: "(4, d)", e: "mitose.mitose-meiose" }] },
    "bac-doc": { capacites: [], juste: null, options: [{ t: "Décrire chaque cellule : plaque", e: "aucune" }, { t: "Réciter les quatre phases dans l", e: "aucune" }, { t: "Lire d’abord la courbe, puis les", e: "aucune" }] },
    "bac-lignes": { capacites: CYCLE, juste: 0, options: [{ t: "a et b sur le palier à 20 UA", e: "aucune" }, { t: "a sur la montée, b sur le palier", e: "mitose.mitose-double-adn" }, { t: "a sur le palier à 20 UA, b sur l", e: "mitose.ordre-phases" }] },
    "bac-2": { capacites: COPIE, juste: 0, options: [{ t: "Génération 1 : une seule bande,", e: "aucune" }, { t: "Génération 1 : une seule bande,", e: "mitose.generation-1-tranche" }, { t: "Génération 1 : l’ADN est plus lé", e: "mitose.densite-quantite" }] },
    "bac-2-suite": { capacites: COPIE, juste: 0, options: [{ t: "Génération 2 : deux bandes disti", e: "aucune" }, { t: "Génération 2 : deux bandes disti", e: "mitose.conservatif" }, { t: "Génération 2 : deux bandes disti", e: "mitose.densite-quantite" }] },
  },
  gabarits: {
    "phase-mitose": {
      capacites: ["svt-svt 2.1.2", "svt-pc 2.1.2", "svt-svt 2.1.10", "svt-pc 2.1.10"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "phases confondues": "aucune",
        "métaphase et anaphase confondues": "mitose.ordre-phases",
        "homologues appariés en mitose": "mitose.homologues-apparies",
        "la moitié des chromosomes": "mitose.moitie",
        "chromosomes et chromatides confondus": "mitose.chromatide-chromosome",
        "copie de l’ADN oubliée": "mitose.copie-oubliee",
        "télophase végétale par étranglement": "mitose.vegetale-animale",
      },
    },
    "comptes-cycle": {
      capacites: ["svt-svt 2.1.3", "svt-pc 2.1.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "chromatides comptées comme chromosomes": "mitose.chromatide-chromosome",
        "copie de l’ADN oubliée": "mitose.copie-oubliee",
        "2n et quantité d’ADN confondus": "meiose.adn-chromosomes",
        "la moitié des chromosomes": "mitose.moitie",
        "un chromosome toujours en X": "mitose.toujours-en-x",
        "un pôle pris pour la cellule": "meiose.adn-chromosomes",
      },
    },
    "courbe-cycle": {
      capacites: ["svt-svt 2.1.3", "svt-pc 2.1.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "phase S placée au palier haut dès le début": "mitose.copie-instantanee",
        "phase S confondue avec G₁": "mitose.copie-oubliee",
        "phase S confondue avec un palier": "inattention",
        "la mitose sur la montée": "mitose.mitose-double-adn",
        "la mitose double l’ADN": "mitose.mitose-double-adn",
        "métaphase placée après le partage": "mitose.ordre-phases",
        "G₁ et G₂ confondues": "aucune",
        "G₂ confondue avec la mitose": "aucune",
        "cellule fille gardant l’ADN de la mère": "aucune",
      },
    },
    "cycle-ordre": {
      capacites: ["svt-svt 2.1.2", "svt-pc 2.1.2", "svt-svt 2.1.3", "svt-pc 2.1.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "réplication placée en mitose": "mitose.mitose-double-adn",
        "ordre des phases confondu": "mitose.ordre-phases",
        "anaphase avant métaphase": "mitose.ordre-phases",
      },
    },
    "nature-adn": {
      capacites: ["svt-svt 2.1.1", "svt-pc 2.1.1", "svt-svt 2.1.5", "svt-pc 2.1.5"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "culot et surnageant confondus": "inattention",
        "les protéines, plus variées, portent l’hérédité": "mitose.proteines-heredite",
        "isotope du surnageant pris pour l’information": "mitose.proteines-heredite",
        "protocole : changer deux facteurs à la fois": "mitose.eprouver-sans-varier",
        "protocole : observer au lieu d’éprouver": "mitose.eprouver-sans-varier",
        "souches R et S confondues": "inattention",
        "le pied pris pour le noyau": "mitose.conclure-au-dela",
        "le cytoplasme est la plus grande partie, donc il commande": "mitose.cytoplasme-commande",
        "mélange des deux espèces": "aucune",
        "la partie qui montre la forme la porte": "mitose.partie-montre-forme",
        "ce qui est mort ne transmet rien": "mitose.mort-ne-transmet",
        "protocole : répéter l’expérience": "mitose.eprouver-sans-varier",
      },
    },
    "complementaire": {
      capacites: ["svt-svt 2.1.6", "svt-pc 2.1.6", "svt-svt 2.1.10", "svt-pc 2.1.10"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "complémentaire pris pour identique": "mitose.complementaire-identique",
        "appariement A-G et T-C": "mitose.appariement-faux",
        "séquence inversée": "inattention",
      },
    },
    "meselson": {
      capacites: ["svt-svt 2.1.7", "svt-pc 2.1.7"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "conservatif à une bande": "mitose.bandes-modele-confondues",
        "½ et ½ à toute génération": "mitose.part-hybrides",
        "part d’origine comptée deux fois": "mitose.part-hybrides",
        "génération 1 crue décisive": "mitose.generation-1-tranche",
        "part des hybrides en 1/2ⁿ": "mitose.part-hybrides",
        "deux bandes prises pour le conservatif": "mitose.bandes-modele-confondues",
        "dispersif à deux bandes": "mitose.bandes-modele-confondues",
      },
    },
    "replication-filles": {
      capacites: ["svt-svt 2.1.7", "svt-pc 2.1.7", "svt-svt 2.1.10", "svt-pc 2.1.10"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "brin neuf identique à son modèle": "mitose.complementaire-identique",
        "une fille ancienne, une neuve": "mitose.conservatif",
        "filles complémentaires": "mitose.filles-complementaires",
      },
    },
    "partie-1": {
      capacites: ["svt-svt 2.1.2", "svt-pc 2.1.2", "svt-svt 2.1.3", "svt-pc 2.1.3", "svt-svt 2.1.6", "svt-pc 2.1.6"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "condensation oubliée": "inattention",
        "copie de l’ADN oubliée": "mitose.copie-oubliee",
        "un chromosome toujours en X": "mitose.toujours-en-x",
        "copie supposée déjà faite": "mitose.copie-instantanee",
        "chromosome condensé hors division": "mitose.toujours-en-x",
        "yeux de réplication après la phase S": "mitose.yeux-persistent",
      },
    },
  },
};
