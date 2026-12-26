import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const deux = (...L) => L.flatMap((c) => [`svt-svt ${c}`, `svt-pc 4${c.slice(1)}`]);
const ISO = deux("6.1.1"), PLAQUES = deux("6.1.2"), MIN = deux("6.3.1"), DOM = deux("6.3.2"), SERIE = deux("6.3.3"), SYNTH = deux("6.5.1");
// les libellés d'erreur des gabarits
const L = {
  "une isotherme prise pour sa voisine": "geo.isotherme-lue",
  "la plaque crue aussi chaude que le manteau": "geo.plaque-chaude",
  "un bord du domaine pris pour l’autre": "geo.axes-pression-profondeur",
  "un domaine pris pour son voisin": "geo.domaine-voisin",
  "le sens d’une variation inversé": "geo.sens-pression",
  "ce qui apparaît et ce qui disparaît échangés": "geo.apparait-disparait",
  "un minéral oublié ou ajouté": "geo.apparait-disparait",
  "GPa et MPa confondus": "geo.gpa-mpa",
  "un minéral commun donné pour preuve": "geo.mineral-commun",
  "le rôle de l’eau oublié": "geo.role-de-l-eau",
  "la plaque crue en fusion": "geo.plaque-fond",
  "le mauvais côté du solidus": "geo.cote-du-solidus",
  "une hypothèse jugée contre son résultat": "geo.hypothese-contre-resultat",
  "un maillon de l’histoire mal placé": "geo.histoire-du-magma",
  "une isotherme plate lue comme déviée": "geo.isotherme-lue",
  "une fusion partielle prise pour totale": "geo.cote-du-solidus",
  "un minéral index non reconnu": "geo.mineral-commun",
  "un item lu trop vite": "-",
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/geologie-subduction.js");
export default {
  nom: "GEOLOGIE_SUBDUCTION", matiere: "svt", entete: entete("geologie-subduction", 8, false),
  nouvelles: [],
  caps: { ISO, PLAQUES, MIN, DOM, SERIE, SYNTH },
  q: {
    "isotherme": ["ISO","-","geo.isotherme-lue","i"],
    "sav-peridotite": ["ISO","-","geo.roche-du-manteau","geo.roche-du-manteau"],
    "anomalies": ["ISO","geo.plaque-chaude","geo.plaque-chaude","geo.plaque-chaude","-"],
    "pression": ["DOM","-","geo.sens-pression","geo.sens-pression"],
    "diagramme": ["DOM","-","i","geo.axes-pression-profondeur"],
    "mineraux": ["MIN","-","geo.apparait-disparait","geo.apparait-disparait"],
    "domaine": ["DOM","-","geo.axes-pression-profondeur","geo.axes-pression-profondeur"],
    "index": ["SERIE","geo.mineral-commun","-","-"],
    "eau": ["MIN","-","geo.role-de-l-eau","geo.role-de-l-eau"],
    "rappel": ["DOM","-","geo.plaque-chaude","geo.sens-pression"],
    "solidus": ["PLAQUES","-","geo.cote-du-solidus","geo.cote-du-solidus"],
    "geotherme": ["ISO","geo.role-de-l-eau","geo.role-de-l-eau","geo.cote-du-solidus","-"],
    "deux-vitesses": ["SYNTH","-","geo.taille-des-cristaux","geo.taille-des-cristaux"],
    "bac17-lire": ["ISO","-","geo.isotherme-lue","i"],
    "deux-hypotheses": ["SERIE","geo.hypothese-contre-resultat","geo.mineral-commun","-"],
    "retour": ["SYNTH","geo.plaque-fond","-","geo.role-de-l-eau"],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
