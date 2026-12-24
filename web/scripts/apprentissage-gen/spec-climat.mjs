import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const DONNEES = ["svt-pc 3.2.2"], RAISON = ["svt-pc 3.2.3"], EFFETS = ["svt-pc 3.2.4"], HYPO = ["svt-pc 3.2.1", "svt-pc 3.2.3"], AGIR = ["svt-pc 3.2.6"], ATOME = ["svt-pc 3.3.2", "svt-pc 3.3.3"], DANGER = ["svt-pc 3.3.5"], PROTEGER = ["svt-pc 3.3.7"];
const B = (id) => `cli.${id}`;
const UV = B("ultraviolets"), GAZ = B("un-gaz-pour-un-autre"), ABOND = B("gaz-abondant"), ORDRE = B("chaine-coupee"), RETOUR = B("effet-retourne"), FIGURE = B("une-seule-figure"), CALCUL = B("mauvaise-operation"), CIBLE = B("mesure-autre-cause"),
  ROLES = B("roles-des-phrases"), RENOUV = B("naturel-renouvelable"), RIEN = B("plus-rien"), RANG = B("demi-vies-mal-comptees"), IRRADIE = B("irradie-radioactif"), AVIS = B("avis-sans-donnee"), SANSAVIS = B("donnees-sans-avis"), LECTURE = B("mauvaise-lecture"),
  CHLORE = B("chlore-consomme"), DEF = B("definition-voisine"), NOYAU = B("noyau-detruit"), OZONE = B("ozone-toujours-bon"), AIR = B("microbes-du-methane");
// les libellés d'erreur des gabarits
const L = {
  "ultraviolets pris pour des infrarouges": UV, "le gaz le plus abondant pris pour le plus actif": ABOND, "une chaîne en désordre ou coupée": ORDRE, "un effet compris dans l’autre sens": RETOUR, "un gaz pris pour un autre": GAZ, "une seule figure lue": FIGURE, "la mauvaise opération": CALCUL,
  "une mesure qui vise une autre cause": CIBLE, "observation, hypothèse et problème échangés": ROLES, "une énergie naturelle prise pour renouvelable": RENOUV, "plus rien après deux demi-vies": RIEN, "une demi-vie de trop ou de moins": RANG, "un objet irradié pris pour un objet radioactif": IRRADIE,
  "avis sans donnée": AVIS, "données sans avis": SANSAVIS, "une valeur lue au mauvais endroit": LECTURE, "le chlore pris pour un gaz consommé": CHLORE, "une définition prise pour une autre": DEF, "la chaleur ou la dilution prise pour un moyen de détruire la radioactivité": NOYAU, "irradiation et contamination confondues": IRRADIE, "une donnée qui appuie l’avis contraire": "-",
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/climat.js");
export default {
  nom: "CLIMAT", matiere: "svt", entete: entete("climat", 8, false),
  nouvelles: [UV, GAZ, ABOND, ORDRE, RETOUR, FIGURE, CALCUL, CIBLE, ROLES, RENOUV, RIEN, RANG, IRRADIE, AVIS, SANSAVIS, LECTURE, CHLORE, DEF, NOYAU, OZONE, AIR],
  caps: { DONNEES, RAISON, EFFETS, HYPO, AGIR, ATOME, DANGER, PROTEGER },
  q: {
    rayons: ["DONNEES", "-", UV, "-"],
    riziere: ["RAISON", "-", AIR, AIR],
    solutions: ["AGIR", "-", "-", AIR],
    methanotrophes: ["DONNEES", "-", RETOUR, LECTURE],
    captage: ["RAISON", "-", "-", RETOUR],
    rappel: ["RAISON", "-", UV, "-"],
    hypothese: ["HYPO", "-", ROLES, ROLES],
    cycle: ["DONNEES", "-", CHLORE, "-"],
    "ozone-ou-serre": ["EFFETS", "-", GAZ, GAZ],
    "deux-ozones": ["EFFETS", "-", OZONE, OZONE],
    pluies: ["EFFETS", "-", GAZ, GAZ],
    sources: ["DONNEES", "-", RENOUV, RENOUV],
    iode: ["ATOME", "-", IRRADIE, IRRADIE],
    "demi-vie": ["ATOME", "-", RIEN, RANG],
    proteger: ["PROTEGER", "-", NOYAU, CIBLE],
    "bac-nucleaire": ["DANGER", "-", FIGURE, FIGURE],
    mesures: ["AGIR", "-", CIBLE, CIBLE],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
