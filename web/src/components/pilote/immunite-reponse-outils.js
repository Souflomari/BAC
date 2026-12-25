/* eslint-disable */
// @ts-nocheck
/**
 * « La molécule jamais vue » (immunite-reponse, SVT, filière SVT) : les données et les règles.
 *
 * Suite d'`immunite-soi` : l'écriture des scènes (`outilsImmunite`) et les petites formes viennent d'elle. Toute valeur affichée ou comparée
 * sort d'ici : la leçon, ses scènes et ses exercices lisent les mêmes données. Les données des sujets viennent de docs/sujets/svt/ (second
 * lecteur passé) ; « lu » : valeur lue sur une courbe ; « construit » : inventé par nous, et dit à l'écran.
 */
export { outilsImmunite, NB, clamp, lerp, fr } from "./immunite-soi-outils.js";

/* ---------- les règles ---------- */
/** Des lymphocytes T cytotoxiques lysent une cellule si elle porte le peptide pour lequel ils sont sensibilisés, sur le CMH de leur souche. */
export const lyse = (sensible, virus, memeSouche = true) => !!sensible && sensible === virus && memeSouche;
/** Un lot de souris irradiées produit des anticorps s'il a rencontré l'antigène, avec des LB et des LT. */
export const anticorpsFaits = ({ lb, lt, antigene }) => !!(lb && lt && antigene);

/* ---------- les données ---------- */
/** la figure-clé : 24 lymphocytes, six formes de récepteur ; deux portent l'étoile (construit) */
export const FORMES = ["rond", "carre", "tri", "losange", "barre", "etoile"];
export const CLONES = [0, 2, 1, 3, 4, 0, 1, 3, 5, 2, 0, 4, 3, 1, 4, 2, 0, 1, 2, 4, 3, 5, 1, 0].map((i) => FORMES[i]);
/** 2022 rattrapage, exercice 4, document 3 : plasmocytes pour 10⁴ LB, selon les interleukines (UI/L) ; lu */
export const INTERLEUKINES = [[0, 50], [10, 50], [100, 105], [1000, 710], [10000, 1010]];
/** 2017 rattrapage, exercice 3, document 1 : virus (0 à 10), LTc et anticorps (0 à 5000), selon les jours ; lu sur le tracé */
export const DEUXFOIS = {
  primaire: {
    virus: [[0, 5.9], [1.2, 6.5], [2.9, 6.5], [4.4, 6.2], [5.8, 5.4], [7, 4.4], [8.2, 3], [9, 2], [10, 0.9], [10.9, 0.35], [12, 0.15], [20, 0.1]],
    ltc: [[0, 0], [4.7, 0], [5.8, 110], [7.3, 300], [8.5, 450], [9.7, 500], [11.1, 420], [12.8, 320], [15, 200], [16.8, 100], [20, 85]],
    ac: [[0, 0], [7.1, 0], [8.2, 70], [9.6, 200], [11.3, 410], [12.8, 520], [13.3, 550], [14.3, 480], [15.7, 340], [16.9, 280], [18, 270], [20, 270]],
  },
  secondaire: {
    virus: [[0, 6], [0.7, 5.9], [1.6, 5], [2.4, 4], [3.1, 3], [3.7, 2], [4.4, 1], [5, 0.5], [5.7, 0.15], [6.5, 0.05], [20, 0.05]],
    ltc: [[0, 20], [2.4, 150], [4.4, 300], [5.2, 450], [6.2, 1000], [7.4, 1950], [8.3, 2900], [9.3, 4050], [10, 4480], [11.3, 4800], [12.4, 4890], [13.6, 4800], [15, 4480], [16.2, 3850], [17.4, 3150], [18.7, 2700], [20, 2400]],
    ac: [[0, 270], [2.7, 300], [4.1, 440], [5.6, 700], [7.5, 1000], [9.6, 1130], [10.4, 1150], [13, 1120], [16.1, 1090], [20, 960]],
  },
};
/** ce que la figure donne à lire, et ce que le corrigé écrit */
export const LU = { virus: [12, 6], ltc: [500, 4900], ac: [550, 1150] };
/** 2017 rattrapage, exercice 3, document 2 : anticorps contre la toxine (UA) ; lu ; le corrigé écrit 22 et 2 */
export const TRANSFERT = [["souris 2", 23], ["souris 4", 2.5]];
/** 2024 normale, exercice 4, document 4 : cellules par ml et ASLO (UA), selon les jours ; lu */
export const ASLO = {
  lb: [[0, 1900], [4.9, 1900], [7.3, 14000], [16.9, 4200], [24, 4200]],
  pl: [[0, 0], [8.2, 0], [11.7, 14000], [17.7, 14000], [23.3, 1400]],
  ac: [[10.2, 0], [13.9, 3060], [18.5, 3060], [22.8, 2250]],
};
/** 2016 normale, exercice 4, document 2 : virus (exposant de 10), LTc (×10³), jours 1 à 7 ; lu */
export const POUMONS = { virus: [[1, 6.8], [2, 7.1], [2.7, 6.7], [4.6, 6.4], [6, 5.2], [7, 0]], ltc: [7, 15, 22, 80, 125, 280, 135] };

/* ---------- les tableaux montrés par la scène `table` ---------- */
const L = (s, v, m) => (lyse(s, v, m) ? "lyse" : "pas de lyse"), ON = (x) => (x ? "oui" : "non");
const LOTS = [{ lb: 1, lt: 0 }, { lb: 0, lt: 1 }, { lb: 1, lt: 1 }].map((x) => ({ ...x, antigene: 1 }));
export const TABLES = {
  lyse: { ti: "Des cellules de peau, avec des LTc", su: "", cols: ["LTc d’une souris…", "cellule saine", "infectée par A", "infectée par B"], rows: [{ l: "saine", c: [L(null, "0"), L(null, "A"), L(null, "B")] }, { l: "infectée par A", c: [L("A", "0"), L("A", "A"), L("A", "B")] }] },
  souche: { ti: "Des LTc déjà sensibilisés contre A", su: "l’essai dure quelques heures", cols: ["La cellule de peau", "montre", "résultat"], rows: [{ l: "même souche", c: ["un peptide de A", L("A", "A")] }, { l: "même souche", c: ["un peptide de B", L("A", "B")] }, { l: "autre souche", c: ["un peptide de A", L("A", "A", false)] }] },
  malade: { ti: "Le syndrome de Di George", su: "ce que montrent les analyses", cols: ["Chez ces malades", ""], rows: [{ l: "le thymus", c: ["anormal"] }, { l: "les lymphocytes T", c: ["absents du sang"] }, { l: "les lymphocytes B", c: ["taux normal"] }, { l: "les anticorps du sérum", c: ["concentration faible"] }, { l: "les infections", c: ["répétées, sévères"] }] },
  lots: { ti: "Quatre lots de souris", su: "", cols: ["", "lot 1", "lot 2", "lot 3", "lot 4"], rows: [{ l: "irradiation", c: ["oui", "oui", "oui", "non"] }, { l: "on injecte", c: ["LB", "LT", "LB + LT", "rien"] }, { l: "puis des GRM", c: ["oui", "oui", "oui", "oui"] }, { l: "agglutination", cache: 1, fort: 1, c: [...LOTS.map((x) => ON(anticorpsFaits(x))), "oui"] }] },
  milieux: { ti: "Le liquide S, versé ou non", su: "", cols: ["", "milieu 1", "milieu 2", "milieu 3", "milieu 4"], rows: [{ l: "culture de", c: ["LT", "LT", "LB", "LB"] }, { l: "liquide S", c: ["non", "oui", "oui", "non"] }, { l: "les cellules se divisent", fort: 1, c: ["non", "oui", "oui", "non"] }] },
  thc: { ti: "La tumeur, après quelques semaines", su: "", cols: ["", "le THC", "la tumeur"], rows: [{ l: "lot 1, témoin", c: ["non injecté", "régresse"] }, { l: "lot 2", c: ["injecté", "se développe"] }] },
};

/* ---------- les chaînes dessinées par la scène `schema` ---------- */
export const CHAINE = {
  "bac22-chaine": ["thymus anormal", "pas de lymphocytes T matures", "pas d’interleukines", "les LB ne deviennent pas plasmocytes", "peu d’anticorps", "des infections"],
  "seul24-schema": ["bactéries streptocoques", "sécrétion de la toxine : l’antigène", "coopération entre LT et LB", "les LB deviennent des plasmocytes", "sécrétion d’anticorps : les ASLO", "complexe antigène-anticorps"],
  verifier: ["le THC", "les LT4 sécrètent moins d’IFN-γ", "moins de LT8 deviennent LTc", "moins de perforines, de granzymes", "des cellules tumorales survivent", "la tumeur se développe"],
};
