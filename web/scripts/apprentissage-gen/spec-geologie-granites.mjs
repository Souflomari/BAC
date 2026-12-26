import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const deux = (...L) => L.flatMap((c) => [`svt-svt ${c}`, `svt-pc 4${c.slice(1)}`]);
const ROCHES = deux("6.3.1"), DOM = deux("6.3.2"), SERIE = deux("6.3.3"), TYPES = deux("6.3.4"), TRAJET = deux("6.3.5"), ANATEXIE = deux("6.4.1"), FUSION = deux("6.4.2"), CONTACT = deux("6.4.3"), CARTE = deux("6.4.4"), GRAPHIQUE = deux("6.3.4", "6.5.1");
const FOND = "geo.metamorphisme-fond", LAVE = "geo.granite-lave", TYPE = "geo.types-metamorphisme", TEMPS = "geo.temps-cause", RANG = "geo.serie-ordre", PRESSION = "geo.contact-par-pression", DECRIRE = "geo.decrire-sans-expliquer", GRANITE = "geo.granites-confondus", CHANGE = "geo.apparait-disparait", COTE = "geo.cote-du-solidus", SENS = "geo.sens-pression";
// les libellés d'erreur des gabarits
const L = {
  "schistosité, foliation et structure grenue confondues": "geo.schistosite-foliation",
  "l’ordre de la série métamorphique": RANG,
  "une roche métamorphique prise pour une roche de magma": FOND,
  "ce qui apparaît et ce qui disparaît échangés": CHANGE,
  "un minéral oublié": CHANGE,
  "décrire au lieu d’expliquer": DECRIRE,
  "un minéral cru changé directement en un autre": TEMPS,
  "un domaine pris pour son voisin": "geo.domaine-voisin",
  "l’axe de la pression lu à l’envers": SENS,
  "un type de métamorphisme pris pour un autre": TYPE,
  "le lieu d’un métamorphisme mal choisi": TYPE,
  "la plus petite valeur donnée pour la plus grande": "i",
  "le mauvais côté de la courbe de fusion": COTE,
  "le point lu à la place de la courbe": "i",
  "une fusion partielle prise pour totale": "geo.fusion-totale",
  "un granite pris pour l’autre": GRANITE,
  "un fait qui ne prouve rien pris pour un indice": "geo.fait-neutre",
  "le métamorphisme de contact attribué à la pression": PRESSION,
  "deux éléments du schéma échangés": "geo.place-sur-la-coupe",
  "les étapes dans le désordre": "geo.etapes-en-desordre",
  "un granite pris pour une lave": LAVE,
  "un item lu trop vite": "-",
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/geologie-granites.js");
export default {
  nom: "GEOLOGIE_GRANITES", matiere: "svt", entete: entete("geologie-granites", 9, false),
  nouvelles: [FOND, LAVE, TYPE, TEMPS, RANG, PRESSION, DECRIRE, GRANITE, "geo.schistosite-foliation", "geo.fusion-totale", "geo.fait-neutre", "geo.place-sur-la-coupe"],
  caps: { ROCHES, DOM, SERIE, TYPES, TRAJET, ANATEXIE, FUSION, CONTACT, CARTE, GRAPHIQUE },
  q: {
    "sav-solide": ["ROCHES","-",FOND,FOND],
    "sav-epais": ["TYPES","-",TYPE,SENS],
    "sav-grenue": ["ANATEXIE","-",LAVE,LAVE],
    "foliation": ["ROCHES",FOND,FOND,"geo.schistosite-foliation","-"],
    "lire-zones": ["ROCHES","-",CHANGE,CHANGE],
    "alumine": ["DOM","-","geo.domaine-voisin","geo.domaine-voisin"],
    "expliquer": ["DOM",DECRIRE,"-",TEMPS],
    "collision-type": ["TYPES",TYPE,TYPE,TYPE,"-"],
    "rappel": ["TYPES",TYPE,"-",LAVE],
    "trajet": ["TRAJET",COTE,"-",COTE],
    "migmatite": ["ANATEXIE","-",LAVE,RANG,RANG],
    "anatexie": ["ANATEXIE","-","-",FOND,TYPE],
    "maintenant": ["FUSION","-",LAVE,TEMPS],
    "contact": ["CONTACT",PRESSION,"-",PRESSION],
    "zaer": ["CARTE",GRANITE,"-",LAVE],
    "bac23-tableau": ["ROCHES",CHANGE,"-",CHANGE],
    "bac23-geotherme": ["GRAPHIQUE","geo.paysage-pris-pour-indice",TYPE,"-"],
    "bac25-type": ["TYPES",TYPE,PRESSION,"-"],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
