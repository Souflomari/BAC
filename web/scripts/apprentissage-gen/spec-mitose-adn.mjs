import { entete } from "./entete.mjs";
const M = (a) => [`svt-svt 2.1.${a}`, `svt-pc 2.1.${a}`];
const X = (id) => `mitose.${id}`;
const CD = X("mitose-double-adn"), CC = X("chromatide-chromosome"), EX = X("toujours-en-x"), MO = X("moitie"), HA = X("hasard"), HP = X("homologues-apparies");
const VA = X("vegetale-animale"), CY = X("cytoplasme-commande"), CA = X("conclure-au-dela"), NS = X("noyau-suffit"), MM = X("mort-ne-transmet");
const PR = X("proteines-heredite"), EP = X("eprouver-sans-varier"), CO = X("coloration-composition"), PM = X("chromatide-plusieurs-molecules");
const CI = X("complementaire-identique"), AF = X("appariement-faux"), FC = X("filles-complementaires"), CS = X("conservatif");
const G1 = X("generation-1-tranche"), PH = X("part-hybrides"), DQ = X("densite-quantite"), OP = X("ordre-phases"), MS = X("mitose-meiose");
const YP = X("yeux-persistent"), CF = X("copie-oubliee"), CI2 = X("copie-instantanee"), BM = X("bandes-modele-confondues"), AD = X("adn-different-cellules");
const SH = "meiose.soeurs-homologues", AC = "meiose.adn-chromosomes";
export default {
  nom: "MITOSE_ADN", matiere: "svt", entete: entete("mitose-adn", 9, false),
  nouvelles: [],
  caps: { LOC: M("1"), PHASES: M("2"), CYCLE: M("3"), ROLE: M("4"), NATURE: M("5"), CHROMO: M("6"), COPIE: M("7") },
  q: {
    "v-savoir": ["LOC", "-", CY, "-"],
    enigme: ["", "-", "-", "-"],
    prophase: ["PHASES", "-", CC, SH],
    metaphase: ["", "-", "-", "-"],
    anaphase: ["PHASES", "-", MO, HA],
    vegetale: ["PHASES", "-", VA, "-"],
    acetabulaire: ["", "-", "-", "-"],
    "noyau-conclusion": ["LOC", "-", CA, CY],
    "chromosomes-role": ["ROLE", "-", NS, HA],
    griffith: ["", "-", "-", "-"],
    "avery-protocole": ["NATURE", "-", EP, EP],
    avery: ["", "-", "-", "-"],
    "hershey-chase": ["", "-", "-", "-"],
    "adn-support": ["NATURE", "-", PR, "-"],
    coloration: ["CHROMO", "-", CO, CY],
    "une-molecule": ["CHROMO", "-", PM, SH],
    g1: ["CYCLE", "-", EX, "-"],
    "phase-s": ["", "-", "-", "-"],
    "g2-compte": ["CYCLE", "-", AC, AC],
    "ou-mitose": ["", "-", "-", "-"],
    condensation: ["CYCLE", "-", CD, CC],
    chute: ["CYCLE", "-", MO, "-"],
    rappel: ["CYCLE", "-", CC, CF],
    complementaire: ["CHROMO", "-", CI, AF],
    "meselson-1": ["", "-", "-", "-"],
    "meselson-2": ["COPIE", "-", PH, G1],
    "deux-filles": ["COPIE", "-", FC, CS],
    "retour-enigme": ["CYCLE", "-", CD, MO],
    "memes-adn": ["ROLE", "-", AD, AD],
    "bac-qcm-g1": ["CYCLE", "-", "-", "-", EX],
    "bac-qcm-s": ["CYCLE", "-", CF, YP, CF],
    "bac-qcm-mitose": ["PHASES", MS, "-", MS, MS],
    "bac-doc": ["", "-", "-", "-"],
    "bac-lignes": ["CYCLE", "-", CD, OP],
    "bac-2": ["COPIE", "-", G1, DQ],
    "bac-2-suite": ["COPIE", "-", CS, DQ],
  },
  g: {
    "phase-mitose": { "métaphase et anaphase confondues": OP, "phases confondues": "-", "homologues appariés en mitose": HP, "télophase végétale par étranglement": VA, "chromosomes et chromatides confondus": CC, "la moitié des chromosomes": MO, "copie de l’ADN oubliée": CF },
    "comptes-cycle": { "chromatides comptées comme chromosomes": CC, "2n et quantité d’ADN confondus": AC, "copie de l’ADN oubliée": CF, "la moitié des chromosomes": MO, "un chromosome toujours en X": EX, "un pôle pris pour la cellule": AC },
    "courbe-cycle": { "la mitose double l’ADN": CD, "phase S placée au palier haut dès le début": CI2, "phase S confondue avec G₁": CF, "phase S confondue avec un palier": "i", "G₂ confondue avec la mitose": "-", "G₁ et G₂ confondues": "-", "métaphase placée après le partage": OP, "cellule fille gardant l’ADN de la mère": "-", "la mitose sur la montée": CD },
    "cycle-ordre": { "réplication placée en mitose": CD, "anaphase avant métaphase": OP, "ordre des phases confondu": OP },
    "nature-adn": { "le cytoplasme est la plus grande partie, donc il commande": CY, "le pied pris pour le noyau": CA, "les protéines, plus variées, portent l’hérédité": PR, "isotope du surnageant pris pour l’information": PR, "culot et surnageant confondus": "i", "ce qui est mort ne transmet rien": MM, "souches R et S confondues": "i", "la partie qui montre la forme la porte": X("partie-montre-forme"), "mélange des deux espèces": "-", "protocole : répéter l’expérience": EP, "protocole : observer au lieu d’éprouver": EP, "protocole : changer deux facteurs à la fois": EP },
    complementaire: { "complémentaire pris pour identique": CI, "appariement A-G et T-C": AF, "séquence inversée": "i" },
    meselson: { "part des hybrides en 1/2ⁿ": PH, "part d’origine comptée deux fois": PH, "½ et ½ à toute génération": PH, "génération 1 crue décisive": G1, "dispersif à deux bandes": BM, "conservatif à une bande": BM, "deux bandes prises pour le conservatif": BM },
    "replication-filles": { "brin neuf identique à son modèle": CI, "filles complémentaires": FC, "brin neuf pris pour un changement de séquence": "-" },
    "partie-1": { "un chromosome toujours en X": EX, "chromosome condensé hors division": EX, "yeux de réplication après la phase S": YP, "copie de l’ADN oubliée": CF, "condensation oubliée": "i", "copie supposée déjà faite": CI2 },
  },
};
