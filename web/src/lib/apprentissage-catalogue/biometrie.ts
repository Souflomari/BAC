/**
 * Catalogue d'apprentissage de la leçon `biometrie` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/biometrie-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/biometrie.js` (les libellés `erreur`,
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

const NAT = ["svt-sma 2.1.1"];
const REP = ["svt-sma 2.1.2"];
const POS = ["svt-sma 2.1.3"];
const DIS = ["svt-sma 2.1.3"];
const HOM = ["svt-sma 2.1.1", "svt-sma 2.1.2"];
const SEL = ["svt-sma 2.1.4", "svt-sma 2.1.1"];
const BAC = ["svt-sma 2.1.1", "svt-sma 2.1.2", "svt-sma 2.1.3"];

export const BIOMETRIE: CatalogueLecon = {
  lecon: "biometrie",
  matiere: "svt",
  signature:
    "v-savoir,johannsen,deux-variables,quetelet,effectif-total,batons,echelle,moyenne-D,mode-D,meme-moyenne,variance-D,rappel,intervalle,histo-M,polygone-M,sommets,deux-lignees,semences,descendance,pari-lignee,legeres,fluctuation,efficace,rendement,bac-geste,bac-tableau,bac-conclure,bac-2-moyenne,bac-2-sigma,bac-2-polygone,bac-2-selection,bac-p1,fin",
  questions: {
    "v-savoir": { capacites: POS, juste: 0, options: [{ t: "3 : (3 × 2 + 1 × 6) / 4", e: "aucune" }, { t: "4 : (2 + 6) / 2", e: "bio.effectifs-oublies" }, { t: "2 : la valeur la plus fréquente", e: "bio.mode-moyenne" }] },
    johannsen: { capacites: [], juste: null, options: [{ t: "plus lourdes que le lot, aussi l", e: "aucune" }, { t: "plus lourdes que le lot, moins l", e: "aucune" }, { t: "comme le lot : choisir ne change", e: "aucune" }] },
    "deux-variables": { capacites: NAT, juste: 0, options: [{ t: "sans sauts : entre 52 et 53 cg,", e: "aucune" }, { t: "sans sauts : elle prend 12 valeu", e: "bio.nombre-valeurs" }, { t: "par sauts : elle n’est notée qu’", e: "bio.arrondi-nature" }] },
    quetelet: { capacites: [], juste: null, options: [{ t: "la plupart près du centre, de mo", e: "aucune" }, { t: "à peu près autant à chaque taill", e: "aucune" }, { t: "deux groupes : les petits et les", e: "aucune" }] },
    "effectif-total": { capacites: POS, juste: 0, options: [{ t: "20 = 1 + 3 + 6 + 4 + 3 + 2 + 1", e: "aucune" }, { t: "7 = 1 + 1 + 1 + 1 + 1 + 1 + 1", e: "bio.diviser-nb-valeurs" }, { t: "42 = 3 + 4 + 5 + 6 + 7 + 8 + 9", e: "bio.effectif-somme-valeurs" }] },
    batons: { capacites: NAT, juste: 0, options: [{ t: "aucune gousse ne peut porter 5,5", e: "aucune" }, { t: "aucune gousse de ce lot n’en por", e: "bio.vide-hasard" }, { t: "le caractère ne prend que 7 vale", e: "bio.nombre-valeurs" }] },
    echelle: { capacites: REP, juste: 0, options: [{ t: "3 cm : 6 ÷ 2", e: "aucune" }, { t: "12 cm : 6 × 2", e: "bio.echelle-multipliee" }, { t: "6 cm : 6 × 1", e: "bio.echelle-ignoree" }] },
    "moyenne-D": { capacites: POS, juste: 0, options: [{ t: "115 / 20 = 5,75", e: "aucune" }, { t: "115 / 7 ≈ 16,43", e: "bio.diviser-nb-valeurs" }, { t: "42 / 7 = 6", e: "bio.effectifs-oublies" }] },
    "mode-D": { capacites: POS, juste: 0, options: [{ t: "5 : 6 gousses en portent 5", e: "aucune" }, { t: "6 : le plus grand effectif lu", e: "bio.mode-effectif" }, { t: "5,75 : la valeur moyenne, la plu", e: "bio.mode-moyenne" }] },
    "meme-moyenne": { capacites: DIS, juste: 0, options: [{ t: "D est plus étalé : ses valeurs s", e: "aucune" }, { t: "D est plus fourni : ses gousses", e: "bio.etale-fourni" }, { t: "rien ne les distingue : même eff", e: "bio.position-suffit" }] },
    "variance-D": { capacites: DIS, juste: 0, options: [{ t: "√(45,75 / 20) ≈ 1,51", e: "aucune" }, { t: "45,75 / 20 = 2,2875", e: "bio.variance-ecart-type" }, { t: "√(45,75 / 7) ≈ 2,56", e: "bio.diviser-nb-valeurs" }] },
    rappel: { capacites: DIS, juste: 0, options: [{ t: "B est plus étalé ; les deux prod", e: "aucune" }, { t: "B produit plus ; son écart-type", e: "bio.sigma-grandeur" }, { t: "A et B sont pareils ; leur moyen", e: "bio.position-suffit" }] },
    intervalle: { capacites: DIS, juste: 0, options: [{ t: "13 : les bâtons 5, 6 et 7", e: "aucune" }, { t: "16 : les bâtons 4 à 7", e: "bio.bornes-arrondies" }, { t: "10 : les bâtons 5 et 6", e: "bio.borne-exclue" }] },
    "histo-M": { capacites: REP, juste: 0, options: [{ t: "en 50 cg", e: "aucune" }, { t: "en 45 cg", e: "bio.polygone-bornes" }, { t: "en 55 cg", e: "bio.polygone-bornes" }] },
    sommets: { capacites: HOM, juste: 0, options: [{ t: "deux groupes mêlés : chaque grou", e: "aucune" }, { t: "un seul groupe, très étalé : l’é", e: "bio.sommets-grand-sigma" }, { t: "un seul groupe coupé en deux : l", e: "bio.milieu-cree-sommets" }] },
    semences: { capacites: POS, juste: 0, options: [{ t: "(90 × 10 + 100 × 3) / 13", e: "aucune" }, { t: "(90 + 100) / 2", e: "bio.effectifs-oublies" }, { t: "(95 × 10 + 105 × 3) / 13", e: "bio.polygone-bornes" }] },
    descendance: { capacites: SEL, juste: 0, options: [{ t: "ils reviennent à la moyenne de l", e: "aucune" }, { t: "la saison suivante a été moins b", e: "bio.accident-culture" }, { t: "ils gardent la moitié de l’excès", e: "bio.milieu-herite" }] },
    "pari-lignee": { capacites: [], juste: null, options: [{ t: "proche de 100 cg, la masse des g", e: "aucune" }, { t: "nettement au-dessus de 79,5 cg :", e: "aucune" }, { t: "proche de 79,5 cg, la moyenne de", e: "aucune" }] },
    legeres: { capacites: SEL, juste: 0, options: [{ t: "proche de 79,5 cg : comme la gén", e: "aucune" }, { t: "proche de 60 cg : des graines lé", e: "bio.milieu-herite" }, { t: "entre 60 et 79,5 cg : les descen", e: "bio.milieu-herite" }] },
    fluctuation: { capacites: SEL, juste: 0, options: [{ t: "ses graines ont le même génotype", e: "aucune" }, { t: "la sélection n’a pas duré assez", e: "bio.generations-manquent" }, { t: "ses graines sont toutes identiqu", e: "bio.lignee-identique" }] },
    efficace: { capacites: SEL, juste: 0, options: [{ t: "le polygone des descendants est", e: "aucune" }, { t: "le polygone des descendants est", e: "bio.polygone-haut" }, { t: "les descendants sont aussi lourd", e: "bio.efficace-egale-semences" }] },
    rendement: { capacites: SEL, juste: 0, options: [{ t: "isoler dans un mélange la lignée", e: "aucune" }, { t: "resélectionner chaque année les", e: "bio.selection-toujours" }, { t: "bien nourrir ses plants pour que", e: "bio.milieu-herite" }] },
    "bac-geste": { capacites: BAC, juste: 0, options: [{ t: "nommer la variation : on compte", e: "aucune" }, { t: "calculer x̄ et σ : des nombres d", e: "bio.calculer-avant-nommer" }, { t: "tracer le graphe : la question c", e: "bio.tracer-avant-nommer" }] },
    "bac-tableau": { capacites: DIS, juste: 0, options: [{ t: "√(115,38 / 50) ≈ 1,52", e: "aucune" }, { t: "115,38 / 50 = 2,3076", e: "bio.variance-ecart-type" }, { t: "√(115,38 / 7) ≈ 4,06", e: "bio.diviser-nb-valeurs" }] },
    "bac-conclure": { capacites: HOM, juste: 0, options: [{ t: "un seul sommet : la population e", e: "aucune" }, { t: "des écarts entre plants : la pop", e: "bio.variation-melange" }, { t: "un seul sommet : c’est une ligné", e: "bio.sommet-lignee-pure" }] },
    "bac-2-moyenne": { capacites: POS, juste: 0, options: [{ t: "277 / 25 = 11,08", e: "aucune" }, { t: "277 / 7 ≈ 39,57", e: "bio.diviser-nb-valeurs" }, { t: "(8 + 14) / 2 = 11", e: "bio.milieu-extremes" }] },
    "bac-2-sigma": { capacites: DIS, juste: 0, options: [{ t: "√(47,84 / 25) ≈ 1,38", e: "aucune" }, { t: "47,84 / 25 = 1,9136", e: "bio.variance-ecart-type" }, { t: "√(47,84 / 7) ≈ 2,61", e: "bio.diviser-nb-valeurs" }] },
    "bac-2-polygone": { capacites: REP, juste: 0, options: [{ t: "4 cm : 8 ÷ 2", e: "aucune" }, { t: "16 cm : 8 × 2", e: "bio.echelle-multipliee" }, { t: "8 cm : 8 × 1", e: "bio.echelle-ignoree" }] },
    "bac-2-selection": { capacites: SEL, juste: 0, options: [{ t: "inefficace : le décalage est trè", e: "aucune" }, { t: "efficace : la moyenne des descen", e: "bio.hausse-efficace" }, { t: "efficace : les plants choisis av", e: "bio.parents-descendants" }] },
    "bac-p1": { capacites: SEL, juste: 0, options: [{ t: "choisir les individus extrêmes n", e: "aucune" }, { t: "choisir les individus extrêmes d", e: "bio.selection-toujours" }, { t: "tous les individus ont le même p", e: "bio.lignee-identique" }] },
  },
  gabarits: {
    "nature-variation": {
      capacites: ["svt-sma 2.1.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "nombre de valeurs pris pour la nature": "bio.nombre-valeurs",
        "mesuré pris pour compté": "bio.mesure-compte",
        "arrondi pris pour la nature": "bio.arrondi-nature",
        "verdict contredisant la bonne raison": "bio.verdict-contredit",
        "dénombrable pris pour continue": "bio.denombrable-continue",
      },
    },
    "representer": {
      capacites: ["svt-sma 2.1.1", "svt-sma 2.1.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "point posé sur la borne droite": "bio.polygone-bornes",
        "point posé sur la borne gauche": "bio.polygone-bornes",
        "effectif cumulé pris pour l’effectif": "bio.effectif-cumule",
        "axes échangés": "bio.axes-echanges",
        "échelle ignorée": "bio.echelle-ignoree",
        "échelle multipliée": "bio.echelle-multipliee",
      },
    },
    "position": {
      capacites: ["svt-sma 2.1.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "lignes comptées pour l’effectif total": "bio.effectif-somme-valeurs",
        "somme des valeurs pour l’effectif total": "bio.effectif-somme-valeurs",
        "valeur et effectif confondus": "bio.mode-effectif",
        "mode pris pour la moyenne": "bio.mode-moyenne",
        "division par le nombre de valeurs": "bio.diviser-nb-valeurs",
        "effectifs oubliés": "bio.effectifs-oublies",
        "bornes prises pour les centres": "bio.polygone-bornes",
      },
    },
    "dispersion": {
      capacites: ["svt-sma 2.1.3"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "variance prise pour l’écart-type": "bio.variance-ecart-type",
        "division par le nombre de valeurs": "bio.diviser-nb-valeurs",
        "effectifs oubliés dans la somme des carrés": "bio.effectifs-oublies",
        "intervalle x̄ ± V": "bio.intervalle-variance",
        "bornes arrondies avant de compter": "bio.bornes-arrondies",
        "l’intervalle contient tout le lot": "bio.intervalle-tout-le-lot",
      },
    },
    "homogeneite": {
      capacites: ["svt-sma 2.1.1", "svt-sma 2.1.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "un sommet pris pour une lignée pure prouvée": "bio.sommet-lignee-pure",
        "toute variation prise pour un mélange": "bio.variation-melange",
        "effectif d’un sommet pris pour sa valeur": "inattention",
        "deux sommets lus comme un grand écart-type": "bio.sommets-grand-sigma",
        "les classes créent deux sommets": "bio.milieu-cree-sommets",
      },
    },
    "selection": {
      capacites: ["svt-sma 2.1.1", "svt-sma 2.1.4"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "descendants pris pour les parents choisis": "bio.parents-descendants",
        "décalage de plus d’un σ jugé petit": "bio.decalage-ignore",
        "sélectionner améliore toujours": "bio.selection-toujours",
        "l’acquis s’hérite": "bio.milieu-herite",
        "tout changement de moyenne pris pour une sélection efficace": "bio.hausse-efficace",
        "lignée pure prise pour des individus identiques": "bio.lignee-identique",
      },
    },
    "partie-1": {
      capacites: ["svt-sma 2.1.1", "svt-sma 2.1.4"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "toute variation prise pour un mélange": "bio.variation-melange",
        "deux sommets lus comme un grand écart-type": "bio.sommets-grand-sigma",
        "toute hausse prise pour une sélection efficace": "bio.hausse-efficace",
        "descendants pris pour les parents choisis": "bio.parents-descendants",
        "l’acquis s’hérite": "bio.milieu-herite",
        "fluctuation prise pour une différence génétique": "bio.fluctuation-genetique",
        "homogène pris pour identique": "bio.lignee-identique",
        "nombre de valeurs pris pour la nature": "bio.nombre-valeurs",
        "arrondi pris pour la nature": "bio.arrondi-nature",
        "dénombrable pris pour continue": "bio.denombrable-continue",
        "lignée pure prise pour des individus identiques": "bio.lignee-identique",
        "lignée pure prise pour un lot sélectionné": "bio.selection-toujours",
      },
    },
  },
};
