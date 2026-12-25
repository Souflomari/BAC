import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre de l'auteur : un identifiant de conception (registre dans
// graphe-transversal.ts), « - » pour aucune (et pour l'option juste), « i » pour une inattention.
// L'atome est 1.4.6.x en SM et PC, mêmes numéros ; rien en SVT. Les étapes `calc` (nombre tapé) ne sont pas des questions du catalogue.
const R = (...n) => n.flatMap((k) => [`pc-sm 1.4.6.${k}`, `pc-pc 1.4.6.${k}`]);
const C = (id) => `ato.${id}`;
const q = (caps, ...labs) => [caps, ...labs.map((x) => (x === "-" || x === "i" ? x : C(x)))];
export default {
  nom: "ATOME", matiere: "physique", entete: entete("atome", 6, false).replace("2026-11-24", "2026-12-25"),
  nouvelles: [],
  caps: { FORCES: R(1), LIMITE: R(3), NIVEAUX: R(2), PHOTON: R(4), RAIES: R(5), TRANSITION: R(2, 4), IDENTIFIER: R(4, 5) },
  q: {
    "sav-gravite": q("FORCES", "-", "carre-distance", "produit-somme"),
    "sav-lumiere": q("PHOTON", "planck-inverse", "-", "planck-inverse"),
    coulomb: q("FORCES", "coulomb-attire", "carre-distance", "-"),
    "rapport-r": q("FORCES", "rapport-distance", "-", "rapport-distance"),
    satellite: q("LIMITE", "-", "-", "-"),
    rampe: q("LIMITE", "newton-niveaux", "-", "newton-niveaux"),
    couleur: q("LIMITE", "-", "newton-niveaux", "-"),
    contradiction: q("LIMITE", "newton-fausse", "-", "-"),
    "raies-energies": q("NIVEAUX", "energie-continue", "-", "-"),
    escalier: q("NIVEAUX", "energie-continue", "-", "energie-continue"),
    fondamental: q("NIVEAUX", "fondamental-haut", "fondamental-haut", "-"),
    planck: q("PHOTON", "-", "planck-inverse", "planck-inverse"),
    rappel: q("PHOTON", "planck-inverse", "-", "-"),
    absorption: q("RAIES", "raies-sombres", "-", "raies-sombres"),
    lampadaire: q("IDENTIFIER", "-", "planck-inverse", "couleur-nombre"),
    pc15: q("PHOTON", "planck-inverse", "-", "i", "i"),
    "sm13-a": q("TRANSITION", "-", "-", "-"),
    "sm13-d": q("TRANSITION", "ecart", "absorbe-reste", "-"),
    "sm13-e": q("IDENTIFIER", "un-niveau", "emission-monte", "-", "un-niveau"),
    retour: q("RAIES", "prisme", "-", "-"),
  },
  g: {
    "at-cours": {
      "sens de la force électrostatique": C("coulomb-attire"),
      "1/r pris pour 1/r²": C("carre-distance"),
      "charges ajoutées": C("produit-somme"),
      "charge sans son carré": C("produit-somme"),
      "rapport des forces lié à la distance": C("rapport-distance"),
      "Newton prévoirait déjà des niveaux": C("newton-niveaux"),
      "énergie de l’atome supposée continue": C("energie-continue"),
      "le prisme choisirait les couleurs": C("prisme"),
      "mécanique de Newton jugée fausse partout": C("newton-fausse"),
      "domaines échangés": "-",
    },
    "at-planck": {
      "nm non convertis": "i",
      "relation de Planck retournée": C("planck-inverse"),
      "eV et J confondus": C("joules"),
      "ν et λ confondues": C("planck-inverse"),
    },
    "at-transition": {
      "énergies ajoutées": C("ecart"),
      "énergie d’un niveau prise pour un écart": C("ecart"),
      "eV et J confondus": C("joules"),
      "nm non convertis": "i",
      "domaine mal placé": "-",
      "signe de l’écart": "i",
      "émission et absorption échangées": C("emission-monte"),
    },
    "at-photon": {
      "énergie ajoutée avec le mauvais signe": "i",
      "énergie du photon prise pour un niveau": C("ecart"),
      "photon trop riche absorbé": C("photon-partiel"),
      "photon trop pauvre absorbé": "-",
      "photon absorbé sans changer de niveau": C("absorbe-reste"),
      "niveau mal lu": "i",
      "absorption refusée à tort": "-",
      "énergie d’un niveau prise pour un écart": C("ecart"),
      "énergies ajoutées": C("ecart"),
    },
    "at-identifier": {
      "nm non convertis": "i",
      "eV et J confondus": C("joules"),
      "émission qui monte": C("emission-monte"),
      "écart voisin": C("un-niveau"),
    },
    "at-spectre": {
      "graduation mal lue": "i",
      "eV et J confondus": C("joules"),
      "nm non convertis": "i",
      "émission et absorption échangées": C("emission-monte"),
      "raie attribuée sans comparer les écarts": C("un-niveau"),
    },
  },
};
