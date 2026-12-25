import { entete } from "./entete.mjs";
// Les étiquettes des options fausses, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour aucune, « i » pour une inattention.
// Les piles : 2.3.2.x en SM et PC, 2.3.7.x en SVT, mêmes numéros.
const R = (...n) => n.flatMap((k) => [`pc-pc 2.3.2.${k}`, `pc-sm 2.3.2.${k}`, `pc-svt 2.3.7.${k}`]);
const C = (id) => `pil.${id}`;
const q = (caps, ...labs) => [caps, ...labs.map((x) => (x === "-" || x === "i" || x === "" || x.includes(".") ? x : C(x)))];
const POL = "borne + et borne − échangées", NBE = "nombre d’électrons oublié", UNI = "durée laissée en minutes ou en heures";
export default {
  nom: "PILES", matiere: "physique", entete: entete("piles", 8, false).replace("2026-11-24", "2026-12-25"),
  nouvelles: [],
  caps: { MONTAGE: R(1), CRITERE: R(2), SENS: R(3), PONT: R(1, 2), EQ: R(4), CHARGE: R(5), LIRE: R(1, 4) },
  q: {
    "sav-critere": q("CRITERE", "-", "es.critere-envers", "es.seuil-un"),
    "sav-demi": q("EQ", "-", "es.oxyde-reduit", "es.oxyde-reduit"),
    "demi-pile": q("MONTAGE", "-", "demi-pile", "demi-pile"),
    pont: q("PONT", "-", "role-pont", "role-pont"),
    "pont-sens": q("PONT", "-", "role-pont", "role-pont"),
    sens: q("CRITERE", "-", "polarite", "role-pont"),
    pole: q("SENS", "-", "polarite", "polarite"),
    "anode-pari": q("SENS", "-", "anode-cathode", "anode-cathode"),
    ampere: q("SENS", "-", "affichage", "affichage"),
    fem: q("SENS", "-", "fem", "fem"),
    conventionnel: q("MONTAGE", "-", "polarite", "metal-ion"),
    "demi-eq": q("EQ", "-", "polarite", "polarite"),
    "bilan-electrons": q("EQ", "-", "charges-bilan", "charges-bilan"),
    "lire-schema": q("LIRE", "-", "polarite", "lames-pareilles"),
    rappel: q("SENS", "-", "polarite", "formule-avant-lecture"),
    matiere: q("CHARGE", "-", "electrons-par-ion", "electrons-par-ion"),
    avancement: q("CHARGE", "-", "electrons-par-ion", "electrons-par-ion"),
    "bac24-geste": q("SENS", "-", "formule-avant-lecture", "formule-avant-lecture"),
    "bac24-ligne": q("CHARGE", "-", "electrons-par-ion", "electrons-par-ion"),
    "bac21-bilan": q("EQ", "-", "polarite", "charges-bilan"),
    retour: q("CRITERE", "-", "nature", "nature"),
  },
  g: {
    "pil-sens": { "critère d’évolution lu à l’envers": "es.critere-envers", [POL]: C("polarite"), "courant dans le sens des électrons": C("courant-electrons") },
    "pil-schema": { [POL]: C("polarite"), "métal et ions échangés dans le schéma": C("metal-ion"), "les deux lames supposées évoluer pareil": C("lames-pareilles") },
    "pil-information": { [POL]: C("polarite"), "courant dans le sens des électrons": C("courant-electrons"), "anode et cathode échangées": C("anode-cathode"), "signe de l’ampèremètre mal lu": C("affichage"), "signe du voltmètre mal lu": C("fem") },
    "pil-equations": { [POL]: C("polarite"), "charges non équilibrées": C("charges-bilan"), "coefficients échangés": C("charges-bilan"), [NBE]: C("electrons-par-ion") },
    "pil-masse": { [UNI]: C("unites-charge"), "signe de la variation de masse oublié": C("lames-pareilles"), [NBE]: C("electrons-par-ion") },
    "pil-duree-max": { "réactif limitant mal choisi": C("limitant"), [NBE]: C("electrons-par-ion"), [UNI]: C("unites-charge") },
    "pil-concentration": { [NBE]: C("electrons-par-ion"), "concentration et variation confondues": C("formee-totale"), "variation de concentration comptée à l’envers": C("formee-totale"), [UNI]: C("unites-charge") },
    "pil-idees": { "rôle du pont salin mal compris": C("role-pont"), "état d’équilibre de la pile mal compris": C("usee"), "f.é.m. confondue avec une tension quelconque": C("fem"), "pile vue comme une réserve d’électricité": C("nature"), [POL]: C("polarite") },
  },
};
