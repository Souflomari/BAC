import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const n = (...k) => k.map((x) => `svt-svt 5.${x}`);
const ALL = n("3.1"), VIH = n("3.2"), TRA = n("3.2", "3.3"), SCH = n("3.4"), VAC = n("4.1"), MOE = n("4.2"), REP = n("2.3");
const I = (id) => `ima.${id}`;
const PREM = I("premier-contact"), DEF = I("allergie-manque"), IGM = I("mastocyte-ige"), SER = I("serum"), CIB = I("cible-vih"), ADN = I("arn-adn"), LAT = I("latence"), SERO = I("seropositif"), AXE = I("axes"), CONF = I("allergie-sida"),
  VACS = I("vaccin-serum"), VACU = I("vaccin-universel"), PASS = I("passive"), MEP = I("moelle"), RAP = I("rapport"), GUER = I("freine-guerit"), RESTE = I("produit-reste");
// les libellés d'erreur des gabarits
const L = {
  "un maillon pris pour un autre": "-", "les rôles du mastocyte et du plasmocyte échangés": IGM, "l’allergie crue frapper sans préparation": PREM, "l’allergie prise pour un manque de défense": DEF, "ce que transporte un sérum mal compris": SER, "document mal lu": "i", "une comparaison où deux choses changent": "imr.comparaison",
  "le passage de l’ARN à l’ADN oublié": ADN, "la cible du VIH mal identifiée": CIB, "la latence prise pour un arrêt du virus": LAT, "les deux axes échangés": AXE, "séropositif confondu avec malade du SIDA": SERO, "rapport et différence confondus": RAP, "un effet mesuré pris pour une guérison": GUER,
  "les anticorps reçus crus durer": PASS, "vaccin et sérum échangés": VACS, "un vaccin cru bon pour tout": VACU, "moelle osseuse et moelle épinière échangées": MEP, "allergie et SIDA échangés": CONF, "une idée sans rapport avec la question": "-",
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/immunite-aides.js");
export default {
  nom: "IMMUNITE_AIDES", matiere: "svt", entete: entete("immunite-aides", 9, false),
  nouvelles: [PREM, DEF, IGM, SER, CIB, ADN, LAT, SERO, AXE, CONF, VACS, VACU, PASS, MEP, RAP, GUER, RESTE],
  caps: { ALL, VIH, TRA, SCH, VAC, MOE, REP },
  q: {
    "sav-anticorps": ["REP", "imr.lb-lt", "-", "-"],
    "sav-adn": [null, "-", "-", "-"],
    avant: ["ALL", "-", PREM, DEF],
    "peau-lire": ["ALL", SER, "-", SER],
    "cible-lire": ["VIH", "-", CIB, CIB],
    "vih-adn": ["VIH", ADN, ADN, "-"],
    "deux-morts": ["VIH", "-", "-", "imr.lb-lt"],
    "bac19-geste": ["TRA", AXE, "-", "-"],
    rappel: ["SCH", CONF, "-", CONF],
    "vaccin-contenu": ["VAC", RESTE, "-", CONF],
    blessure: ["VAC", PASS, VACS, "-"],
    "moelle-lieu": ["MOE", "-", MEP, MEP],
    retour: ["ALL", RESTE, "-", DEF],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
