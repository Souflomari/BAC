import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre de l'auteur : un identifiant de conception (registre dans
// graphe-transversal.ts), « - » pour aucune (et pour l'option juste), « i » pour une inattention.
// Les étapes `calc` (nombre tapé) ne sont pas des questions du catalogue.
const C = (id) => `rs2.${id}`;
const q = (caps, ...labs) => [caps, ...labs.map((x) => (x === "-" || x === "i" ? x : C(x)))];
export default {
  nom: "INTEGRALES_SM_2", matiere: "maths", entete: entete("integrales-sm-2", 9, false).replace("2026-11-24", "2026-12-26"),
  nouvelles: [],
  caps: { R: ["maths-sm 1.4.6"], S: ["maths-sm 1.4.7"], A: ["maths-sm 1.4.4"] },
  q: {
    "gauche": q("R", "-", "terme-en-trop", "terme-en-trop"),
    "gendarmes": q("R", "-", "majorant-inutile", "majorant-inutile"),
    "lire-u": q("R", "-", "f-mal-lue", "f-mal-lue"),
    "indices": q("R", "-", "facteur-change-limite", "terme-a-terme"),
    "intervalle": q("R", "-", "segment-mal-lu", "segment-mal-lu"),
    "rappel": q("R", "-", "f-mal-lue", "f-mal-lue"),
    "suite-sens": q("S", "-", "exposants-compares", "-"),
    "suite-borne": q("S", "-", "majorant-inutile", "-"),
    "tranche": q("S", "-", "bords-inverses", "bords-inverses"),
    "bac-geste": q("R", "-", "-", "terme-a-terme"),
    "bac-copie": q("A", "-", "-", "-"),
    "bac-tranche": q("A", "-", "bords-inverses", "bords-inverses"),
    "bac-majorer": q("A", "-", "-", "-"),
    "pas-beta": q("R", "-", "segment-mal-lu", "segment-mal-lu"),
    "seul-somme": q("R", "-", "f-mal-lue", "f-mal-lue"),
    "seul-justifier": q("R", "-", "continuite-absente", "-"),
    "seul-telescope": q("S", "-", "terme-en-trop", "terme-en-trop"),
    "seul-limite-l": q("S", "-", "-", "-"),
    "q1": q("R", "-", "hauteur-pour-aire", "-"),
    "q2": q("R", "-", "hauteur-pour-aire", "f-mal-lue"),
  },
  g: {
    "rs-rectangles": { "largeur 1/n oubliée": C("largeur-oubliee"), "hauteur lue à l’autre bord": C("bords-inverses"), "hauteur lue en k, pas en k/n": C("f-mal-lue"), "bord haut et bord bas inversés": C("bords-inverses"), "rectangles jugés égaux à l’aire": "i" },
    "rs-directe": { "fonction mal reconnue": C("f-mal-lue"), "hauteur au bout prise pour l’aire": C("hauteur-pour-aire"), "limite des termes prise pour celle de la somme": C("terme-a-terme") },
    "rs-cachee": { "fonction mal reconnue": C("f-mal-lue"), "hauteur au bout prise pour l’aire": C("hauteur-pour-aire"), "limite des termes prise pour celle de la somme": C("terme-a-terme"), "largeur 1/n oubliée": C("largeur-oubliee") },
    "rs-segment": { "départ du segment oublié": C("segment-mal-lu"), "pas du segment mal lu": C("segment-mal-lu"), "facteur non accordé au pas": C("segment-mal-lu") },
    "rs-suite": { "exposants comparés au lieu des fonctions": C("exposants-compares"), "ordre des intégrales inversé": "i", "minorant pris pour majorant": "i", "majorant qui ne tend pas vers 0": C("majorant-inutile"), "un rang d’écart": "i" },
    "rs-tranche": { "bord haut et bord bas inversés": C("bords-inverses"), "largeur de la tranche oubliée": C("largeur-oubliee"), "tranche qui s’éloigne, donc limite 0": "i" },
    "rs-approcher": { "t remplacé sans intégrer": C("remplace-sans-integrer"), "primitive mal calculée": "i", "signe perdu en intégrant": "i" },
    "rs-volume": { "carré du rayon oublié": C("rayon-mal-lu"), "bornes de x gardées pour y": C("rayon-mal-lu"), "rotation autour de l’autre axe": C("rayon-mal-lu") },
    "rs-rediger": { "hypothèse de continuité absente": C("continuite-absente"), "écart pris pour la suite": C("majorant-inutile"), "limite des termes prise pour celle de la somme": C("terme-a-terme"), "hauteur au bout prise pour l’aire": C("hauteur-pour-aire"), "fonction mal reconnue": C("f-mal-lue") },
  },
};
