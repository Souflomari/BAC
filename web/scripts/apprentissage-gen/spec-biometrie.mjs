import { entete } from "./entete.mjs";
// Les étiquettes des options fausses, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour aucune, « i » pour une inattention.
const NAT = ["svt-sma 2.1.1"], REP = ["svt-sma 2.1.2"], POS = ["svt-sma 2.1.3"], DIS = ["svt-sma 2.1.3"];
const HOM = ["svt-sma 2.1.1", "svt-sma 2.1.2"], SEL = ["svt-sma 2.1.4", "svt-sma 2.1.1"], BAC = ["svt-sma 2.1.1", "svt-sma 2.1.2", "svt-sma 2.1.3"];
const B = (id) => `bio.${id}`;
const NOUVELLES = [
  "effectifs-oublies", "mode-moyenne", "nombre-valeurs", "arrondi-nature", "diviser-nb-valeurs", "effectif-somme-valeurs", "vide-hasard", "echelle-multipliee",
  "echelle-ignoree", "mode-effectif", "etale-fourni", "position-suffit", "variance-ecart-type", "sigma-grandeur", "bornes-arrondies", "borne-exclue", "polygone-bornes",
  "sommets-grand-sigma", "milieu-cree-sommets", "accident-culture", "milieu-herite", "generations-manquent", "lignee-identique", "polygone-haut", "efficace-egale-semences",
  "selection-toujours", "calculer-avant-nommer", "tracer-avant-nommer", "variation-melange", "sommet-lignee-pure", "milieu-extremes", "hausse-efficace", "parents-descendants",
  "effectif-cumule", "axes-echanges", "denombrable-continue", "intervalle-variance", "intervalle-tout-le-lot", "mesure-compte", "verdict-contredit", "decalage-ignore", "fluctuation-genetique",
].map(B);
export default {
  nom: "BIOMETRIE", matiere: "svt", entete: entete("biometrie", 7, false),
  nouvelles: NOUVELLES,
  caps: { NAT, REP, POS, DIS, HOM, SEL, BAC },
  q: {
    "v-savoir": ["POS", "-", B("effectifs-oublies"), B("mode-moyenne")],
    "deux-variables": ["NAT", "-", B("nombre-valeurs"), B("arrondi-nature")],
    "effectif-total": ["POS", "-", B("diviser-nb-valeurs"), B("effectif-somme-valeurs")],
    batons: ["NAT", "-", B("vide-hasard"), B("nombre-valeurs")],
    echelle: ["REP", "-", B("echelle-multipliee"), B("echelle-ignoree")],
    "moyenne-D": ["POS", "-", B("diviser-nb-valeurs"), B("effectifs-oublies")],
    "mode-D": ["POS", "-", B("mode-effectif"), B("mode-moyenne")],
    "meme-moyenne": ["DIS", "-", B("etale-fourni"), B("position-suffit")],
    "variance-D": ["DIS", "-", B("variance-ecart-type"), B("diviser-nb-valeurs")],
    rappel: ["DIS", "-", B("sigma-grandeur"), B("position-suffit")],
    intervalle: ["DIS", "-", B("bornes-arrondies"), B("borne-exclue")],
    "histo-M": ["REP", "-", B("polygone-bornes"), B("polygone-bornes")],
    sommets: ["HOM", "-", B("sommets-grand-sigma"), B("milieu-cree-sommets")],
    semences: ["POS", "-", B("effectifs-oublies"), B("polygone-bornes")],
    descendance: ["SEL", "-", B("accident-culture"), B("milieu-herite")],
    legeres: ["SEL", "-", B("milieu-herite"), B("milieu-herite")],
    fluctuation: ["SEL", "-", B("generations-manquent"), B("lignee-identique")],
    efficace: ["SEL", "-", B("polygone-haut"), B("efficace-egale-semences")],
    rendement: ["SEL", "-", B("selection-toujours"), B("milieu-herite")],
    "bac-geste": ["BAC", "-", B("calculer-avant-nommer"), B("tracer-avant-nommer")],
    "bac-tableau": ["DIS", "-", B("variance-ecart-type"), B("diviser-nb-valeurs")],
    "bac-conclure": ["HOM", "-", B("variation-melange"), B("sommet-lignee-pure")],
    "bac-2-moyenne": ["POS", "-", B("diviser-nb-valeurs"), B("milieu-extremes")],
    "bac-2-sigma": ["DIS", "-", B("variance-ecart-type"), B("diviser-nb-valeurs")],
    "bac-2-polygone": ["REP", "-", B("echelle-multipliee"), B("echelle-ignoree")],
    "bac-2-selection": ["SEL", "-", B("hausse-efficace"), B("parents-descendants")],
    "bac-p1": ["SEL", "-", B("selection-toujours"), B("lignee-identique")],
  },
  g: {
    "nature-variation": { "nombre de valeurs pris pour la nature": B("nombre-valeurs"), "arrondi pris pour la nature": B("arrondi-nature"), "dénombrable pris pour continue": B("denombrable-continue"), "mesuré pris pour compté": B("mesure-compte"), "verdict contredisant la bonne raison": B("verdict-contredit") },
    representer: { "point posé sur la borne gauche": B("polygone-bornes"), "point posé sur la borne droite": B("polygone-bornes"), "effectif cumulé pris pour l’effectif": B("effectif-cumule"), "axes échangés": B("axes-echanges"), "échelle multipliée": B("echelle-multipliee"), "échelle ignorée": B("echelle-ignoree") },
    position: { "lignes comptées pour l’effectif total": B("effectif-somme-valeurs"), "division par le nombre de valeurs": B("diviser-nb-valeurs"), "effectifs oubliés": B("effectifs-oublies"), "mode pris pour la moyenne": B("mode-moyenne"), "valeur et effectif confondus": B("mode-effectif"), "bornes prises pour les centres": B("polygone-bornes"), "somme des valeurs pour l’effectif total": B("effectif-somme-valeurs") },
    dispersion: { "variance prise pour l’écart-type": B("variance-ecart-type"), "division par le nombre de valeurs": B("diviser-nb-valeurs"), "effectifs oubliés dans la somme des carrés": B("effectifs-oublies"), "intervalle x̄ ± V": B("intervalle-variance"), "bornes arrondies avant de compter": B("bornes-arrondies"), "l’intervalle contient tout le lot": B("intervalle-tout-le-lot") },
    homogeneite: { "deux sommets lus comme un grand écart-type": B("sommets-grand-sigma"), "les classes créent deux sommets": B("milieu-cree-sommets"), "toute variation prise pour un mélange": B("variation-melange"), "un sommet pris pour une lignée pure prouvée": B("sommet-lignee-pure"), "effectif d’un sommet pris pour sa valeur": "i" },
    selection: { "tout changement de moyenne pris pour une sélection efficace": B("hausse-efficace"), "décalage de plus d’un σ jugé petit": B("decalage-ignore"), "descendants pris pour les parents choisis": B("parents-descendants"), "lignée pure prise pour des individus identiques": B("lignee-identique"), "l’acquis s’hérite": B("milieu-herite"), "sélectionner améliore toujours": B("selection-toujours") },
    "partie-1": { "nombre de valeurs pris pour la nature": B("nombre-valeurs"), "arrondi pris pour la nature": B("arrondi-nature"), "dénombrable pris pour continue": B("denombrable-continue"), "lignée pure prise pour des individus identiques": B("lignee-identique"), "lignée pure prise pour un lot sélectionné": B("selection-toujours"), "homogène pris pour identique": B("lignee-identique"), "fluctuation prise pour une différence génétique": B("fluctuation-genetique"), "toute variation prise pour un mélange": B("variation-melange"), "deux sommets lus comme un grand écart-type": B("sommets-grand-sigma"), "descendants pris pour les parents choisis": B("parents-descendants"), "toute hausse prise pour une sélection efficace": B("hausse-efficace"), "l’acquis s’hérite": B("milieu-herite") },
  },
};
