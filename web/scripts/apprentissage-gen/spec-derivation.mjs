import { entete } from "./entete.mjs";

const D = (id) => `der.${id}`;
const q = (caps, ...labs) => [caps, ...labs.map((x) => (x === "-" || x === "i" ? x : D(x)))];

export default {
  nom: "DERIVATION", matiere: "maths", entete: entete("derivation", 7, false),
  nouvelles: [],
  caps: {
    PT: ["maths-sexp 1.2.5", "maths-sm 1.3.1"],
    PT_ET: ["maths-sexp 1.2.5", "maths-sexp 1.2.22", "maths-sm 1.3.1", "maths-sm 1.3.16"],
    DER: ["maths-sexp 1.2.6", "maths-sm 1.3.2"],
    DOM: ["maths-sexp 1.2.5", "maths-sexp 1.2.6", "maths-sm 1.3.2"],
    VAR: ["maths-sexp 1.2.7", "maths-sm 1.3.3"],
    SIG: ["maths-sexp 1.2.8", "maths-sexp 1.2.13", "maths-sm 1.3.4", "maths-sm 1.3.6"],
    GR: ["maths-sexp 1.2.9", "maths-sexp 1.2.10", "maths-sm 1.3.5"],
    INF: ["maths-sexp 1.2.13", "maths-sexp 1.2.22", "maths-sm 1.3.6", "maths-sm 1.3.16"],
    OPT: ["maths-sexp 1.2.12"],
    BR: ["maths-sexp 1.2.22", "maths-sm 1.3.16"],
  },
  q: {
    "sav-test": q("DER", "-", "puissance-mal-derivee", "puissance-mal-derivee"),
    bille: q("PT", "-", "valeur-et-derivee", "valeur-et-derivee"),
    "tangente-eq": q("PT_ET", "-", "valeur-et-derivee", "tangente-sans-a"),
    verticale: q("PT_ET", "-", "verticale-asymptote", "verticale-asymptote"),
    produit: q("DER", "-", "produit-uv", "produit-uv"),
    quotient: q("DER", "-", "quotient-signe", "quotient-ordre"),
    "composee-puiss": q("DER", "-", "composee-sans-u", "puissance-mal-derivee"),
    "composee-racine": q("DER", "-", "composee-sans-u", "racine-sans-2"),
    "domaine-deriv": q("DOM", "-", "domaine-confondu", "domaine-confondu"),
    "signe-monotonie": q("VAR", "-", "trinome-inverse", "trinome-inverse"),
    rappel: q("DER", "-", "composee-sans-u", "puissance-mal-derivee"),
    reunion: q("VAR", "-", "reunion-intervalles", "-"),
    "signe-tableau": q("SIG", "-", "decroissance-negative", "decroissance-negative"),
    "graphique-ineq": q("GR", "-", "ineq-confondue", "ineq-inversee"),
    concavite: q("INF", "-", "concavite-inversee", "inflexion-critere"),
    "inflexion-piege": q("INF", "-", "inflexion-critere", "concavite-inversee"),
    optimisation: q("OPT", "-", "extremum-sans-signe", "optim-milieu"),
    "branche-axes": q("BR", "-", "branches-ox-oy", "fxs-et-f"),
    "oblique-calc": q("BR", "-", "ineq-inversee", "domaine-confondu"),
    "retour-bille": q("PT", "-", "valeur-et-derivee", "-"),
    bac: q("PT", "-", "-", "-"),
    "bac-calc": q("PT", "-", "-", "-"),
    "bac-2": q("VAR", "-", "extremum-sans-signe", "i"),
    "bac-2-inflexion": q("INF", "-", "composee-sans-u", "i"),
    q1: q("DER", "-", "composee-sans-u", "puissance-mal-derivee"),
    q2: q("VAR", "-", "extremum-sans-signe", "inflexion-critere"),
    q3: q("BR", "-", "oblique-sans-second", "fxs-et-f"),
  },
  g: {
    "der-point-tangente": {
      "valeur f(a) et nombre dérivé f′(a) confondus": D("valeur-et-derivee"),
      "facteur (x − a) oublié dans l’équation de la tangente": D("tangente-sans-a"),
      "continuité prise pour une preuve de dérivabilité": D("continue-donc-derivable"),
      "demi-tangente verticale confondue avec une asymptote": D("verticale-asymptote"),
    },
    "der-produit-quotient": {
      "dérivée d’un produit prise pour u′v′": D("produit-uv"),
      "signe plus au numérateur d’un quotient": D("quotient-signe"),
      "ordre uv′ − u′v inversé au quotient": D("quotient-ordre"),
    },
    "der-composee": {
      "facteur intérieur u′ oublié": D("composee-sans-u"),
      "exposant non abaissé dans (uⁿ)′": D("puissance-mal-derivee"),
      "facteur 2 oublié dans (√u)′": D("racine-sans-2"),
    },
    "der-variations-signe": {
      "signe du trinôme inversé": D("trinome-inverse"),
      "f′(a) = 0 pris pour un extremum sans changement de signe": D("extremum-sans-signe"),
      "décroissance confondue avec un signe négatif": D("decroissance-negative"),
      "monotonie conclue sur une réunion d’intervalles": D("reunion-intervalles"),
    },
    "der-graphique": {
      "sens de l’inéquation graphique inversé": D("ineq-inversee"),
      "f(x) ≤ g(x) confondue avec f(x) ≤ 0": D("ineq-confondue"),
    },
    "der-concavite-inflexion": {
      "convexe et concave inversés": D("concavite-inversee"),
      "f″(a) = 0 pris pour un point d’inflexion sans changement de signe": D("inflexion-critere"),
      "point hors du domaine pris pour un point d’inflexion": D("inflexion-hors-domaine"),
    },
    "der-branches-optim": {
      "asymptote oblique conclue sans le second calcul": D("oblique-sans-second"),
      "directions asymptotiques (Ox) et (Oy) inversées": D("branches-ox-oy"),
      "lim f(x)/x confondue avec lim f(x)": D("fxs-et-f"),
      "maximum placé au milieu sans dériver": D("optim-milieu"),
    },
  },
};
