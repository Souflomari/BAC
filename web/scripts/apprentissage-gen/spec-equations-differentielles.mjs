import { entete } from "./entete.mjs";

const E = (id) => `ed.${id}`;
const q = (caps, ...labs) => [caps, ...labs.map((x) => (x === "-" || x === "i" ? x : E(x)))];

export default {
  nom: "EQUATIONS_DIFFERENTIELLES", matiere: "maths", entete: entete("equations-differentielles", 6, false),
  nouvelles: [],
  caps: {
    O1: ["maths-sexp 1.2.23", "maths-sm 1.3.18"],
    O2: ["maths-sexp 1.2.24", "maths-sm 1.3.19"],
    SM: ["maths-sm 1.3.20"],
  },
  q: {
    "sav-test": q("O1", "-", "-", "-"),
    cafe: q("O1", "-", "-", "-"),
    "eq-def": q("O1", "-", "inconnue-nombre", "solution-unique"),
    "famille-ay": q("O1", "-", "i", "comme-primitive"),
    unicite: q("O1", "-", "solution-unique", "comme-primitive"),
    "signe-a": q("O1", "-", "signe-a-comportement", "signe-a-comportement"),
    "forme-ayb": q("O1", "-", "palier-b", "palier-signe"),
    "ci-zero": q("O1", "-", "ci-sans-palier", "i"),
    "ci-x0": q("O1", "-", "ci-exposant-x0", "ci-sans-palier"),
    "physique-rc": q("O1", "-", "palier-b", "palier-signe"),
    rappel: q("O1", "-", "ci-sans-palier", "palier-b"),
    "osc-omega": q("O2", "-", "omega-carre", "signe-ordre2"),
    "osc-ci": q("O2", "-", "osc-b-sans-omega", "osc-a-b-echanges"),
    "carac-eq": q("O2", "-", "i", "carac-confondue"),
    "delta-pos": q("O2", "-", "-", "osc-a-b-echanges"),
    "delta-nul-ci": q("O2", "-", "racine-double-sans-x", "i"),
    "delta-neg": q("O2", "-", "complexe-non-reel", "alpha-beta-echanges"),
    "delta-neg-ci": q("O2", "-", "osc-b-sans-omega", "i"),
    "sm-ramener": q("SM", "-", "i", "signe-exposant"),
    "sm-changement": q("SM", "-", "palier-b", "palier-signe"),
    "retour-cafe": q("O1", "-", "ci-sans-palier", "i"),
    bac: q("O2", "-", "i", "-"),
    "bac-calc": q("O2", "-", "i", "osc-a-b-echanges"),
    "bac-2": q("O2", "-", "i", "complexe-sans-alpha"),
    "bac-2-ci": q("O2", "-", "osc-b-sans-omega", "i"),
    q1: q("O1", "-", "palier-b", "palier-signe"),
    q2: q("O2", "-", "racine-double-sans-x", "i"),
    q3: q("O2", "-", "complexe-sans-alpha", "complexe-non-reel"),
  },
  g: {
    "ed-ordre1-homogene": {
      "signe de l’exposant inversé": E("signe-exposant"),
      "constante C oubliée": E("solution-unique"),
      "équation traitée comme une primitive": E("comme-primitive"),
      "exposant mal décalé en x₀": E("ci-exposant-x0"),
      "condition initiale traitée en x = 0": E("ci-exposant-x0"),
      "décalage x₀ de signe faux": E("ci-exposant-x0"),
    },
    "ed-ordre1-palier": {
      "terme b recopié comme palier": E("palier-b"),
      "signe du palier inversé (+b/a)": E("palier-signe"),
      "palier oublié dans la condition initiale": E("ci-sans-palier"),
      "signe faux en isolant C": E("palier-signe"),
    },
    "ed-oscillateur": {
      "ω² pris pour ω": E("omega-carre"),
      "signe + et − confondus au second ordre": E("signe-ordre2"),
      "division par ω oubliée pour B": E("osc-b-sans-omega"),
      "rôles de A et B échangés": E("osc-a-b-echanges"),
    },
    "ed-ordre2-carac": {
      "facteur x oublié pour une racine double": E("racine-double-sans-x"),
      "facteur e^{αx} oublié pour Δ < 0": E("complexe-sans-alpha"),
      "partie réelle et imaginaire inversées": E("alpha-beta-echanges"),
      "signe des racines inversé": "i",
    },
    "ed-physique-modele": {
      "terme b recopié comme palier": E("palier-b"),
      "palier oublié dans la condition initiale": E("ci-sans-palier"),
      "constante de temps inversée": E("tau-inverse"),
      "constante C confondue avec le palier": E("palier-b"),
    },
    "ed-sm-changement": {
      "terme b recopié comme palier": E("palier-b"),
      "signe perdu en isolant y": "i",
      "signe de l’exposant inversé": E("signe-exposant"),
    },
  },
};
