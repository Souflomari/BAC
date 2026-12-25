import { entete } from "./entete.mjs";
// Les étiquettes des options fausses, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour aucune, « i » pour une inattention.
const SVT = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 9 };
const R = (...n) => n.flatMap((k) => [`pc-pc 2.4.1.${k}`, `pc-sm 2.4.1.${k}`, `pc-svt 2.4.8.${SVT[k]}`]);
const KC = ["pc-pc 2.2.2.4", "pc-sm 2.2.2.4", "pc-svt 2.4.8.6"];
const RDT = ["pc-pc 2.4.2.6", "pc-sm 2.4.2.6", "pc-svt 2.4.9.6"];
const C = (id) => `eh.${id}`;
const q = (caps, ...labs) => [caps, ...labs.map((x) => (x === "-" || x === "i" || x.includes(".") ? x : C(x)))];
export default {
  nom: "ESTERIFICATION", matiere: "physique", entete: entete("esterification", 9, false).replace("2026-11-24", "2026-12-25"),
  nouvelles: [],
  caps: {
    GROUPE: R(1), EQUA: R(2), REMONTE: R(3), NOM: R(4), LIM: R(5), CATA: R(6), DEPL: R(7), COMPO: R(8), K: KC, RDT,
  },
  q: {
    "sav-acide": q("NOM", "-", "carbone-co", "acide-alcool"),
    "sav-critere": q("K", "-", "-", "-"),
    groupes: q("GROUPE", "-", "iden", "iden"),
    equation: q("EQUA", "-", "eau", "acide-alcool"),
    nommer: q("NOM", "-", "nom", "carbone-co"),
    remonter: q("REMONTE", "-", "nom", "-"),
    hydrolyse: q("EQUA", "-", "carbone-co", "acide-alcool"),
    "lente-limitee": q("LIM", "-", "tot", "-"),
    composition: q("COMPO", "-", "xmax", "tot"),
    dynamique: q("LIM", "-", "arret", "obst"),
    "eau-compte": q("K", "-", "eau", "khyd"),
    "k-quatre": q("K", "-", "alg", "khyd"),
    "k-hydrolyse": q("K", "-", "khyd", "khyd"),
    rappel: q("K", "i", "-", "n0"),
    protocole: q("CATA", "-", "cinth", "cinth"),
    chauffer: q("CATA", "-", "chauf", "chauf"),
    "exces-qr": q("DEPL", "-", "kq", "reste"),
    "exces-calcul": q("COMPO", "-", "racine", "racine"),
    "copie-k": q("K", "-", "-", "-"),
    "plus-vite-plus-loin": q("DEPL", "-", "cinth", "cinth"),
    "bac23-geste": q("CATA", "-", "cata", "courbe"),
    "bac23-ajout": q("DEPL", "-", "n0", "rdt"),
    "bac13-k": q("K", "-", "alg", "khyd"),
    "bac13-exces": q("K", "-", "reste", "alg"),
    "bac12-rendement": q("RDT", "-", "rdt-masse", "n0"),
    "bac12-methodes": q("DEPL", "-", "cata", "cata"),
    retour: q("DEPL", "-", "tot", "cinth"),
  },
  g: {
    "est-groupes": { "acide pris pour un ester": C("iden"), "anhydride pris pour un ester": C("iden"), "alcool pris pour un acide": C("iden"), "ester pris pour un acide": C("iden") },
    "est-nommer": { "les deux parties du nom échangées": C("nom"), "le carbone du CO oublié": C("carbone-co") },
    "est-equation": { "les deux parties du nom échangées": C("nom"), "acide et alcool mal identifiés": C("acide-alcool"), "l’eau oubliée dans l’équation": C("eau") },
    "est-k": { "racine carrée oubliée": C("alg"), "avancement final pris égal au maximal": C("xmax"), "l’eau absente du quotient": C("eau"), "quotient renversé": C("khyd") },
    "est-exces": { "excès sans effet": C("exces"), "quantité restante mal comptée": C("reste"), "racine impossible gardée": C("racine") },
    "est-ajout": { "quotient de réaction confondu avec K": C("kq"), "quantité restante mal comptée": C("reste"), "rendement sur le réactif en excès": C("rdt"), "sens contraire": "-" },
    "est-rendement": { "rendement sur le réactif en excès": C("rdt"), "rapport de masses": C("rdt-masse"), "rendement sur le total": C("rdt") },
    "est-dosage": { "acide restant pris pour l’avancement": C("xmax"), "millilitres non convertis": "i" },
    "est-leviers": { "catalyseur qui donne plus d’ester": C("cata"), "chaleur qui donne plus d’ester": C("chauf"), "vitesse et quantité finale confondues": C("cinth"), "équilibre vu comme un arrêt": C("arret") },
  },
};
