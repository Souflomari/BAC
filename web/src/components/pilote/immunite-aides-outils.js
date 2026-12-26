/* eslint-disable */
// @ts-nocheck
/**
 * « La seconde dose » (immunite-aides, SVT, filière SVT) : les données et les règles.
 *
 * Suite d'`immunite-soi` et d'`immunite-reponse` : l'écriture des scènes et les petites formes viennent d'elles. Toute valeur affichée ou
 * comparée sort d'ici : la leçon, ses scènes et ses exercices lisent les mêmes données. Les données de 2019 viennent de docs/sujets/svt/ (second
 * lecteur passé) ; celles de 2018, de docs/sujets/_incoming/ (relu aussi) ; « lu » : valeur lue sur une courbe ; « construit » : inventé par nous.
 */
export { outilsImmunite, NB, clamp, lerp, fr } from "./immunite-soi-outils.js";

/* ---------- les règles ---------- */
/** Un endroit de peau gonfle si le sérum reçu porte des IgE propres à l'extrait injecté. `serum` : ce que le donneur ne supporte pas (null : rien). */
export const gonfle = (serum, extrait) => !!serum && serum === extrait;

/* ---------- les données ---------- */
/** l'abscisse coupée de 2019 N : u = 6 par semaine jusqu'à 12, puis 19,7 par an à partir de l'an 2 (u = 114) */
export const uSem = (s) => s * 6.1, uAn = (a) => 114 + (a - 2) * 19.7;
/** 2019 normale, exercice 4, document 1 : LT4 (par µL) et charge virale (exposant de 10, copies/mL), selon u ; lu ; `null` : la coupure */
export const VIH19 = {
  lt4: [[0, 940], [14, 760], [29, 600], [39, 515], [46, 500], [59, 540], [74, 560], [92, 560], null, [101, 525], [144, 420], [192, 310], [224, 220], [232, 210], [249, 135], [264, 55], [274, 32], [289, 28]],
  virus: [[0, 2], [14, 4], [24, 5.4], [31, 6.2], [37, 6.4], [46, 5.9], [54, 4.5], [64, 3.8], [77, 3.45], [92, 3.33], null, [101, 3.4], [144, 3.47], [192, 3.6], [214, 3.7], [232, 4], [249, 4.7], [269, 5.8], [281, 6.6], [289, 7.2]],
};
/** ce que la figure donne à lire, et ce que le corrigé écrit */
export const LU19 = { lt4: 940, corrige: 900, fin: 50 };
/** 2019 normale, document 3 : charge virale (×10⁴ copies/mL) à 8 puis à 24 semaines ; lu */
export const CHARGE = { vaccines: [4.6, 5.4], non: [25, 52.6] };
/** 2018 normale, exercice 3, document 1 : anticorps (exposant de 10, UA), selon les jours ; −0,85 : l'axe ; lu */
export const TETANOS = {
  non: [[7.2, -0.85], [8.6, 0], [10, 0.6], [11.5, 0.81], [13, 0.75], [14.2, 0.5], [15.6, 0], [17.5, -0.4], [20, -0.68], [23, -0.85]],
  vacc: [[1.6, -0.85], [2.5, 0.7], [3.4, 1.7], [4.6, 2.6], [6, 3.05], [8, 3.4], [10, 3.58], [11.5, 3.61], [13.5, 3.54], [17, 3.2], [23, 2.65]],
};
export const LU18 = { vacc: 4000, non: 6, corrige: [8000, 8] };
/** 2018 normale, exercice 3, document 2 : plasmocytes contre l'antigène injecté (milliers), au plus haut */
export const LOTS = { a1: 90, a2: 850, b2: 95 };
/** 2018 rattrapage, exercice 4, document 1 : LT4 (par µL), VIH (exposant de 10, par mL), selon u (0 à 74 : 12 semaines ; 74 à 243 ; 243 à 321) ; lu */
export const VIH18 = {
  lt4: [[0, 1150], [11, 1105], [19, 975], [25, 630], [30, 460], [36, 420], [43, 500], [53, 675], [63, 810], [74, 850], [163, 613], [243, 410], [283, 260], [313, 112], [321, 0]],
  virus: [[0, 2.3], [8, 3.4], [16, 6.05], [24, 7], [31, 6.7], [38, 5.95], [48, 4.8], [58, 4], [68, 3.35], [74, 3.05], [84, 2.8], [163, 2.7], [223, 2.95], [243, 3.3], [263, 3.85], [293, 5.4], [321, 6.85]],
};

/* ---------- les tableaux montrés par la scène `table` ---------- */
const P = (x) => (x ? "gonfle" : "ne change pas");
export const TABLES = {
  sang: { ti: "Le sang de l’enfant", su: "situation construite", cols: ["On cherche…", "résultat"], rows: [{ l: "des anticorps contre une protéine de cacahuète", c: ["présents"] }, { l: "ses lymphocytes", c: ["taux normal"] }] },
  peau1: { ti: "Deux endroits de la même peau", su: "", cols: ["endroit", "la veille : le sérum d’une personne", "puis un extrait de", "la peau"], rows: [{ l: "1", cache: 1, c: ["allergique au poisson", "poisson", P(gonfle("poisson", "poisson"))] }, { l: "2", cache: 1, c: ["sans allergie", "poisson", P(gonfle(null, "poisson"))] }] },
  peau2: { ti: "Trois endroits de la même peau", su: "", cols: ["endroit", "la veille : le sérum d’une personne", "puis un extrait de", "la peau"], rows: [{ l: "1", c: ["allergique au poisson", "poisson", P(gonfle("poisson", "poisson"))] }, { l: "2", c: ["sans allergie", "poisson", P(gonfle(null, "poisson"))] }, { l: "3", c: ["allergique au poisson", "œuf", P(gonfle("poisson", "œuf"))] }] },
  cible: { ti: "Le VIH et quatre cellules", su: "résultats résumés", cols: ["La cellule", "porte CD4", "le VIH y entre"], rows: [{ l: "LT4", c: ["oui", "oui"] }, { l: "LT8", c: ["non", "non"] }, { l: "LB", c: ["non", "non"] }, { l: "certains macrophages", c: ["oui, un peu", "oui, un peu"] }] },
  sero: { ti: "Une prise de sang", su: "situation construite", cols: ["On cherche…", "résultat"], rows: [{ l: "des anticorps contre le VIH", c: ["présents"] }, { l: "les LT4", c: ["taux un peu bas"] }, { l: "une maladie opportuniste", c: ["aucune"] }] },
  phipps: { ti: "James Phipps, 1796", su: "", cols: ["Date", "il reçoit", "ensuite"], rows: [{ l: "14 mai", c: ["la vaccine", "un malaise léger"] }, { l: "1ᵉʳ juillet", cache: 1, c: ["la variole", "reste sain"] }] },
  plaie: { ti: "Deux flacons", su: "", cols: ["Flacon", "ce qu’il contient"], rows: [{ l: "le sérum", c: ["des anticorps contre la toxine"] }, { l: "le vaccin", c: ["la toxine, rendue inoffensive"] }] },
  comparer: { ti: "Vaccin et sérum", su: "", cols: ["", "le vaccin", "le sérum"], rows: [{ l: "on reçoit", cache: 1, c: ["un antigène inoffensif", "des anticorps"] }, { l: "effet", cache: 1, c: ["en quelques semaines", "immédiat"] }, { l: "durée", cache: 1, c: ["souvent des années", "semaines, mois"] }, { l: "mémoire", cache: 1, c: ["oui", "non"] }] },
  retour: { ti: "Deux seconds contacts", su: "", cols: ["", "1ᵉʳ contact", "2ᵉ contact", "résultat"], rows: [{ l: "le chien", c: ["le poison", "le poison", "il meurt"] }, { l: "un vacciné", c: ["le vaccin", "le microbe", "il est protégé"] }] },
};

/* ---------- les chaînes dessinées par la scène `schema` ---------- */
export const CHAINE = {
  "bac19-deduire": ["infection par le VIH", "le nombre de LT4 baisse", "les défenses s’affaiblissent", "des maladies opportunistes"],
  "moelle-ordre": ["chercher un donneur au CMH compatible", "détruire la moelle malade", "injecter les cellules dans une veine", "elles s’installent dans les os", "de nouvelles cellules du sang apparaissent"],
  "seul19-vaccin": ["le vaccin augmente les LTc contre le VIH", "les LTc détruisent les LT4 infectés", "moins de LT4 infectés font des virus", "la charge virale diminue", "les maladies opportunistes sont évitées"],
};
