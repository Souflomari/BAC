import { entete } from "./entete.mjs";
// Les étiquettes des options fausses, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour aucune, « i » pour une inattention.
const R = (...n) => n.flatMap((k) => [`pc-pc 2.4.2.${k}`, `pc-sm 2.4.2.${k}`, `pc-svt 2.4.9.${k}`]);
const PCSM = (...n) => n.flatMap((k) => [`pc-pc 2.4.2.${k}`, `pc-sm 2.4.2.${k}`]);
const C = (id) => `ce.${id}`;
const q = (caps, ...labs) => [caps, ...labs.map((x) => (x === "-" || x === "i" || x.includes(".") ? x : C(x)))];
export default {
  nom: "CONTROLE_EVOLUTION", matiere: "physique", entete: entete("controle-evolution", 8, false).replace("2026-11-24", "2026-12-26"),
  nouvelles: [],
  caps: {
    LIM: ["pc-pc 2.4.1.5", "pc-sm 2.4.1.5", "pc-svt 2.4.8.5"],
    MONT: R(1), SECU: R(2), PROTO: R(3), EQUA: R(4), TOT: R(5), RDT: R(6), SAVON: R(7), CATA: R(8), GRAS: PCSM(4),
  },
  q: {
    "sav-limite": q("LIM", "-", "manque", "manque"),
    "sav-base": q("EQUA", "-", "acide-base", "acide-base"),
    "anhydride-nom": q("EQUA", "-", "carbones", "carbones"),
    "anhydride-eq": q("EQUA", "-", "eq", "eq"),
    "anhydride-totale": q("TOT", "-", "cat", "vite"),
    "sapo-eq": q("EQUA", "-", "ion", "ion"),
    "sapo-totale": q("EQUA", "-", "-", "ion"),
    triglyceride: q("GRAS", "-", "tri", "tri"),
    "tete-queue": q("SAVON", "-", "tete", "tete"),
    rappel: q("EQUA", "sapo-lim", "-", "exces"),
    "cat-double": q("CATA", "-", "cat", "cat"),
    "reflux-eau": q("MONT", "-", "ferme", "reflux"),
    "montage-choix": q("MONT", "-", "tech", "reflux"),
    cristalliser: q("MONT", "-", "tech", "tech"),
    filtrer: q("MONT", "-", "tech", "tech"),
    protocole: q("PROTO", "-", "etape", "etape"),
    securite: q("SECU", "-", "secu", "secu"),
    "bac17-eq": q("EQUA", "-", "fleche", "eq"),
    "bac10-choix": q("TOT", "-", "vite", "cat"),
    "bac25-vf": q("CATA", "-", "coupe", "cat"),
    retour: q("EQUA", "-", "cat", "sapo-lim"),
  },
  g: {
    "ctl-anhydride": { "eau écrite dans les produits": C("eq"), "deux esters pour un alcool": C("eq"), "le carbone du CO oublié": C("carbones"), "les deux moitiés comptées ensemble": C("carbones"), "réaction crue limitée": C("fleche"), "rapide confondu avec totale": C("vite") },
    "ctl-saponification": { "acide écrit au lieu de l’ion": C("ion"), "charge du mauvais côté": C("ion"), "réaction crue limitée": C("sapo-lim"), "HO⁻ pris pour un catalyseur": C("bilan"), "quantité de départ prise pour le reste": "-", "réactif limitant mal choisi": C("exces") },
    "ctl-savon": { "un seul groupe ester compté": C("tri"), "facteur trois à l’envers": C("tri"), "rapport de masses": C("rdt") },
    "ctl-rendement": { "rendement sur le réactif en excès": C("rdt"), "millilitres pris pour des grammes": C("ml"), "rapport de masses": C("rdt"), "réactif limitant mal choisi": C("exces") },
    "ctl-tete-chaine": { "tête et queue échangées": C("tete"), "ion pris d’un seul bloc": C("tete") },
    "ctl-catalyseur": { "catalyseur qui déplace le palier": C("cat"), "changement de réactif cru sans effet sur le palier": C("reactif"), "effet sur la durée oublié": "-", "réaction crue limitée": C("reactif"), "catalyseur cru consommé": C("bilan"), "catalyseur cru sans choix": C("selectif") },
    "ctl-deux-courbes": { "courbes échangées": "-", "paliers non comparés": "-", "moitié de la durée au lieu de la moitié du palier": C("demi"), "palier de l’autre courbe": C("demi"), "avancement pris pour le taux": C("taux"), "courbe coupée prise pour un palier": C("coupe"), "réaction crue totale": "-" },
    "ctl-montage": { "technique mal choisie": C("tech"), "raison d’une étape ignorée": C("etape"), "règle de sécurité inversée": C("secu"), "danger mal identifié": C("ferme") },
  },
};
