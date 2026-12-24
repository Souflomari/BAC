import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const DONNEES = ["svt-pc 3.2.2"], RAISON = ["svt-pc 3.2.3"], EFFETS = ["svt-pc 3.2.4"], HYPO = ["svt-pc 3.2.1", "svt-pc 3.2.3"], AGIR = ["svt-pc 3.2.6"], NORME = ["svt-pc 3.4.1"];
const B = (id) => `eau.${id}`;
const NATUREL = B("dechet-naturel"), PLUS = B("plus-de-vie-dioxygene"), DILUE = B("dilution"), OEIL = B("a-l-oeil"), RESTE = B("dbo-presente"), MOYENNE = B("une-seule-mesure"), REF = B("sans-reference"), SOL = B("sol-retient"),
  CREUX = B("creux-au-tuyau"), BLOC = B("tableau-en-bloc"), FAB = B("toxique-fabrique"), INVERSE = B("division-retournee"), CHAINE = B("chaine-coupee"), DONNEE = B("sans-donnee"), CIBLE = B("mesure-autre-cause"), HABITUDE = B("resistance-habitude"),
  VALEUR = B("sans-valeur"), DEF = B("definition-voisine"), IMPACT = B("type-consequence"), LIMITE = B("norme-egale"), CALCUL = B("mauvaise-operation"), BORNE = B("mauvaise-classe");
// les libellés d'erreur des gabarits
const L = {
  "un déchet naturel cru sans effet": NATUREL, "plus de vie crue donner plus de dioxygène": PLUS, "la dilution crue suffire": DILUE, "une eau jugée à l’œil ou à sa place": OEIL, "la DBO₅ prise pour du dioxygène présent": RESTE,
  "une moyenne prise pour chaque mesure": MOYENNE, "comparaison sans référence": REF, "le creux placé à la sortie du tuyau": CREUX, "un tableau jugé en bloc": BLOC, "le toxique cru fabriqué par l’animal": FAB, "division retournée": INVERSE,
  "chaîne en désordre ou coupée": CHAINE, "conclusion sans donnée": DONNEE, "mesure qui vise une autre cause": CIBLE, "résistance prise pour une habitude": HABITUDE, "description sans valeur ni date": VALEUR, "définition voisine": DEF,
  "type de conséquence confondu": IMPACT, "égal à la norme compté comme dépassé": LIMITE,
  "une seule ligne ou une seule colonne lue": MOYENNE, "une valeur lue au mauvais endroit": VALEUR, "la mauvaise opération": CALCUL, "valeur mal placée entre les bornes": BORNE, "la cause, la suite ou la solution confondues": DEF,
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/eaux.js");
export default {
  nom: "EAUX", matiere: "svt", entete: entete("eaux", 10, false),
  nouvelles: [NATUREL, PLUS, DILUE, OEIL, RESTE, MOYENNE, REF, SOL, CREUX, BLOC, FAB, INVERSE, CHAINE, DONNEE, CIBLE, HABITUDE, VALEUR, DEF, IMPACT, LIMITE, CALCUL, BORNE],
  caps: { DONNEES, RAISON, EFFETS, HYPO, AGIR, NORME },
  q: {
    qui: ["RAISON", "-", "-", "-"],
    dbo5: ["DONNEES", "-", RESTE, RESTE],
    dco: ["DONNEES", "-", RESTE, "-"],
    remonte: ["RAISON", "-", PLUS, "-"],
    grille: ["NORME", "-", OEIL, BLOC],
    habitants: ["NORME", "-", MOYENNE, "-"],
    rappel: ["RAISON", "-", NATUREL, PLUS],
    cout: ["EFFETS", "-", CHAINE, DONNEE],
    nappe: ["RAISON", "-", SOL, "-"],
    sante: ["NORME", "-", BLOC, MOYENNE],
    monte: ["RAISON", "-", FAB, "-"],
    moule: ["DONNEES", "-", "-", "-"],
    hypothese: ["HYPO", "-", DONNEE, "-"],
    cochenille: ["RAISON", "-", HABITUDE, DONNEE],
    "bac-puits": ["NORME", "-", REF, BLOC],
    "bac-irrigation": ["NORME", "-", BLOC, BLOC],
    "seul-decision": ["EFFETS", "-", "-", DONNEE],
    definir: ["DONNEES", "-", PLUS, DEF],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
