import { entete } from "./entete.mjs";
// Les étiquettes des options fausses, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour aucune, « i » pour une inattention.
// L'énergie des pendules : 1.4.5.7 à 14 en SM et PC, mêmes numéros ; rien en SVT.
const R = (...n) => n.flatMap((k) => [`pc-sm 1.4.5.${k}`, `pc-pc 1.4.5.${k}`]);
const C = (id) => `ep.${id}`;
const q = (caps, ...labs) => [caps, ...labs.map((x) => (x === "-" || x === "i" ? x : C(x)))];
export default {
  nom: "ENERGIE_PENDULES", matiere: "physique", entete: entete("energie-pendules", 8, false).replace("2026-11-24", "2026-12-25"),
  nouvelles: [],
  caps: { TRAV: R(7, 9), EPT: R(8), EMT: R(10), CONST: R(11), DIAG: R(12), DIAGT: R(11, 12), EPP: R(13), CONSP: R(14), EC: R(10, 13) },
  q: {
    "sav-ec": q("EC", "-", "demi", "carre"),
    "aire-torsion": q("EPT", "-", "moment-constant", "carre"),
    "w-couple": q("TRAV", "-", "signe-travail", "carre-difference"),
    "em-torsion": q("EMT", "-", "translation", "ept-barre"),
    "lire-cuvette": q("DIAGT", "-", "moitie", "echangees"),
    "amorti-torsion": q("CONST", "-", "frottement", "variation"),
    hauteur: q("EPP", "-", "cosinus", "cosinus"),
    epp: q("EPP", "-", "reference", "bout"),
    petit: q("EPP", "-", "demi", "signe-perdu"),
    bas: q("CONSP", "-", "carre", "arc"),
    "ed-energie": q("CONSP", "-", "derivee-carre", "derivee-carre"),
    vallee: q("DIAG", "-", "horizontale", "petits-partout"),
    "deux-lignes": q("DIAG", "-", "ligne", "ec-em"),
    rappel: q("TRAV", "-", "signe-travail", "carre-difference"),
    "pc19-a": q("DIAG", "-", "i", "graduation"),
    "pc19-m": q("DIAGT", "-", "echangees", "egales"),
    "pc16-a": q("EPP", "-", "translation", "demi"),
    "pc16-l": q("DIAG", "-", "largeur", "i"),
    "pc25-a": q("CONST", "-", "echangees", "ec-em"),
    "sm10-a": q("DIAG", "-", "ligne", "ligne"),
    "sm10-c": q("DIAG", "-", "ligne", "echangees"),
    "sm19-a": q("EPP", "-", "signe-perdu", "reference"),
    retour: q("DIAG", "-", "ligne", "ligne"),
  },
  g: {
    "ep-torsion": { "moment du bout pour tout le trajet": C("moment-constant"), "carré oublié": C("carre"), "degrés dans une formule en radians": C("degres"), "signe du travail": C("signe-travail"), "carré de la différence": C("carre-difference"), "½ oublié": C("demi"), "Eₚₜ dépend de la barre": C("ept-barre"), "unités non converties": "i" },
    "ep-torsion-v": { "énergie cinétique de translation": C("translation"), "½ oublié": C("demi"), "carré oublié": C("carre"), "racine oubliée": C("carre"), "fraction retournée": "i", "C·θₘ/J_Δ pris pour la vitesse": "i", "Eₘ prise pour E_c": C("ec-em"), "E_c et Eₚₜ échangées": C("echangees"), "vitesse proportionnelle à la distance": C("moitie"), "unités non converties": "i" },
    "ep-pesant": { "hauteur en cosinus": C("cosinus"), "arc pris pour la hauteur": C("arc"), "degrés dans une formule en radians": C("degres"), "½ oublié": C("demi"), "carré oublié": C("carre"), "racine oubliée": C("carre"), "toute la longueur prise pour d": C("bout"), "vitesse angulaire prise pour la vitesse": C("translation"), "un ½ perdu": "i", "unités non converties": "i" },
    "ep-diagramme-t": { "nombre imprimé pris pour la valeur lue": C("graduation"), "période de l’énergie prise pour T₀": C("periode-energie"), "½ oublié": C("demi"), "unités non converties": "i", "E_c et Eₚₜ échangées": C("echangees"), "Eₘ prise pour E_c": C("ec-em"), "signe du travail": C("signe-travail"), "carré oublié": C("carre"), "un quart de période pris pour T₀": "i", "énergie de départ oubliée": "i" },
    "ep-diagramme-theta": { "nombre imprimé pris pour la valeur lue": C("graduation"), "largeur totale prise pour θₘ": C("largeur"), "½ oublié": C("demi"), "racine oubliée": C("carre"), "unités non converties": "i", "moitié de l’angle, moitié de l’énergie": C("moitie"), "E_c et E_p échangées": C("echangees") },
    "ep-tour": { "la ligne et la courbe mal comparées": C("ligne"), "largeur totale prise pour θₘ": C("largeur"), "E_c et E_p échangées": C("echangees"), "l’horizontale prise pour le sommet": C("horizontale") },
    "ep-cretes": { "le frottement oublié": C("frottement"), "signe de la variation": C("variation"), "carré de la différence": C("carre-difference"), "½ oublié": C("demi"), "carré oublié": C("carre"), "le travail mal attribué": "i", "perte totale prise pour une oscillation": "i", "unités non converties": "i" },
    "ep-demontre": { "½ oublié": C("demi"), "signe perdu": C("signe-perdu"), "énergie cinétique de translation": C("translation"), "carré oublié": C("carre"), "dérivée d’un carré": C("derivee-carre"), "fraction retournée": "i", "racine oubliée": C("carre"), "2π oublié": "i", "barre prise pour un pendule simple": "i" },
  },
};
