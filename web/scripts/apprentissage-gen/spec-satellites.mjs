import { entete } from "./entete.mjs";
// Les étiquettes des options fausses, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour aucune, « i » pour une inattention.
// Cadre : PC 1.4.2.15 à 21 ; en SM, les mêmes capacités sont deux numéros plus loin. La 9 (référentiel) porte le même numéro.
const S = (...n) => n.flatMap((k) => [`pc-sm 1.4.2.${k === 9 ? 9 : k + 2}`, `pc-pc 1.4.2.${k}`]);
const C = (id) => `sat.${id}`;
const q = (caps, ...labs) => [caps, ...labs.map((x) => (x === "-" || x === "i" || x.includes(".") ? x : C(x)))];
export default {
  nom: "SATELLITES", matiere: "physique", entete: entete("satellites", 8, false).replace("2026-11-24", "2026-12-25"),
  nouvelles: [],
  caps: { REF: S(9), HEL: S(15), KEP: S(16), CER: S(17), GRA: S(18), LOI: S(19), CEN: S(20), DEU: S(21), CD: S(17, 21), DL: S(19, 20, 21), CL: S(16, 17), IDE: S(9, 15, 16, 20) },
  q: {
    "sav-freinet": q("DEU", "-", "acceleration-virage", "acceleration-virage"),
    referentiel: q("REF", "-", "referentiel", "referentiel"),
    gravitation: q("GRA", "-", "vers-exterieur", "i"),
    rayon: q("GRA", "-", "altitude-rayon", "altitude-rayon"),
    centripete: q("CEN", "-", "vers-exterieur", "tangentielle", "tangentielle"),
    uniforme: q("DEU", "-", "uniforme-vecteur", "uniforme-vecteur"),
    vitesse: q("DEU", "-", "racine-2pi", "racine-2pi"),
    rappel: q("DEU", "-", "constante", "masse-satellite"),
    kepler3: q("LOI", "-", "exposants", "exposants"),
    constante: q("CER", "-", "constante", "constante"),
    ellipse: q("KEP", "-", "foyer", "foyer"),
    comparer: q("CER", "-", "exposants", "exposants"),
    unites: q("CER", "-", "altitude-rayon", "unites"),
    "altitude-unique": q("CER", "-", "toute-altitude", "masse-satellite"),
    retour: q("DEU", "-", "projectile", "sans-gravite"),
    "bac25-geste": q("DEU", "-", "sans-bilan", "sans-bilan"),
    "bac25-force": q("CEN", "-", "vers-exterieur", "altitude-rayon", "vers-exterieur"),
    "bac25-copie": q("LOI", "-", "exposants", "racine-2pi"),
    "bac12-r": q("CER", "-", "exposants", "exposants"),
    q1: q("DEU", "-", "uniforme-suppose", "uniforme-suppose"),
    q2: q("CER", "-", "exposants", "altitude-rayon"),
  },
  g: {
    "sat-force": {
      "altitude et distance au centre confondues": C("altitude-rayon"), "rayon pris pour r": C("altitude-rayon"), "unités non converties": C("unites"),
      "carré de r oublié": C("carre-r"), "force vers l’extérieur": C("vers-exterieur"), "force prise pour g": "i",
    },
    "sat-vitesse": {
      "racine oubliée": C("racine-2pi"), "altitude et distance au centre confondues": C("altitude-rayon"), "accélération prise pour v²": C("racine-2pi"), "unités non converties": C("unites"),
      "2π ou son carré perdu": C("racine-2pi"), "vitesse liée à la masse": C("masse-satellite"), "sens de variation de v": C("plus-haut-plus-vite"), "rayon pris pour r": C("altitude-rayon"),
    },
    "sat-comparer": {
      "exposants de la troisième loi": C("exposants"), "altitude et distance au centre confondues": C("altitude-rayon"), "période proportionnelle au rayon": C("exposants"), "rapport retourné": C("exposants"),
    },
    "sat-masse": {
      "unités non converties": C("unites"), "2π ou son carré perdu": C("racine-2pi"), "rayon pris pour r": C("altitude-rayon"), "altitude et distance au centre confondues": C("altitude-rayon"), "carré de r oublié": C("carre-r"),
    },
    "sat-demo": {
      "force vers l’extérieur": C("vers-exterieur"), "force le long du mouvement": C("tangentielle"), "vecteur vitesse dit constant": C("uniforme-vecteur"), "uniforme sans la projection": C("uniforme-suppose"), "accélération sur n⃗ prise sur u⃗": "i", "2π ou son carré perdu": C("racine-2pi"),
      "exposants de la troisième loi": C("exposants"), "accélération prise pour v²": C("racine-2pi"), "racine oubliée": C("racine-2pi"),
    },
    "sat-droite": {
      "période proportionnelle au rayon": C("exposants"), "exposants de la troisième loi": C("exposants"), "puissances de dix oubliées": "i", "pente retournée": C("exposants"),
      "2π ou son carré perdu": C("racine-2pi"), "la constante dépend du satellite": C("constante"), "la même constante autour de tout astre": C("constante"),
    },
    "sat-jour": {
      "le satellite est arrêté": C("immobile"), "le satellite dépasse la planète": C("geo-rapide"), "unités non converties": C("unites"), "2π ou son carré perdu": C("racine-2pi"),
      "racine carrée au lieu de cubique": C("exposants"), "altitude et distance au centre confondues": C("altitude-rayon"), "toute altitude convient": C("toute-altitude"), "sens de variation de T": C("plus-haut-plus-vite"),
      "l’altitude dépend du satellite": C("masse-satellite"), "le jour de la Terre pris pour celui de la planète": "i",
    },
    "sat-idees": {
      "plus de pesanteur en orbite": C("sans-gravite"), "force qui équilibre l’attraction": C("centrifuge"), "vitesse liée à la masse": C("masse-satellite"), "la même constante autour de tout astre": C("constante"), "Soleil au centre de l’ellipse": C("foyer"),
      "référentiel mal choisi": C("referentiel"), "vitesse constante sur l’ellipse": C("aires"), "sens de variation sur l’ellipse": C("aires"), "force vers l’extérieur": C("vers-exterieur"), "force le long du mouvement": C("tangentielle"),
    },
  },
};
