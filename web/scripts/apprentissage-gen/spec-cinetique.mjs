import { entete } from "./entete.mjs";
export default {
  nom: "CINETIQUE", matiere: "physique", entete: entete("cinetique", 8, false),
  nouvelles: [],
  caps: {
    "C_REDOX": [
      "pc-pc 2.1.1.1",
      "pc-sm 2.1.1.1",
      "pc-svt 2.1.1.1"
    ],
    "C_FACT": [
      "pc-pc 2.1.1.2",
      "pc-sm 2.1.1.2",
      "pc-svt 2.1.1.2",
      "pc-pc 2.1.2.6",
      "pc-sm 2.1.2.6",
      "pc-svt 2.1.2.7"
    ],
    "C_DEUXV": [
      "pc-pc 2.1.1.2",
      "pc-sm 2.1.1.2",
      "pc-svt 2.1.1.2"
    ],
    "C_TREMPE": [
      "pc-pc 2.1.2.1",
      "pc-sm 2.1.2.1",
      "pc-svt 2.1.2.1"
    ],
    "C_TABLEAU": [
      "pc-pc 2.1.2.4",
      "pc-sm 2.1.2.4",
      "pc-svt 2.1.2.4"
    ],
    "C_EQUIV": [
      "pc-pc 2.1.2.1",
      "pc-sm 2.1.2.1",
      "pc-svt 2.1.2.1",
      "pc-pc 2.1.2.2",
      "pc-sm 2.1.2.2",
      "pc-svt 2.1.2.2"
    ],
    "C_DOSAGE": [
      "pc-pc 2.1.2.2",
      "pc-sm 2.1.2.2",
      "pc-svt 2.1.2.2"
    ],
    "C_VDEF": [
      "pc-pc 2.1.2.5",
      "pc-sm 2.1.2.5",
      "pc-svt 2.1.2.5"
    ],
    "C_TANG": [
      "pc-pc 2.1.2.8",
      "pc-sm 2.1.2.8",
      "pc-svt 2.1.2.9"
    ],
    "C_VT": [
      "pc-pc 2.1.2.5",
      "pc-sm 2.1.2.5",
      "pc-svt 2.1.2.5",
      "pc-pc 2.1.2.8",
      "pc-sm 2.1.2.8",
      "pc-svt 2.1.2.9"
    ],
    "C_RALENTIT": [
      "pc-pc 2.1.2.7",
      "pc-sm 2.1.2.7",
      "pc-svt 2.1.2.8"
    ],
    "C_DEMI": [
      "pc-pc 2.1.2.9",
      "pc-sm 2.1.2.9",
      "pc-svt 2.1.2.10",
      "pc-pc 2.1.2.10",
      "pc-sm 2.1.2.10",
      "pc-svt 2.1.2.11"
    ],
    "C_DEMIN": [
      "pc-pc 2.1.2.3",
      "pc-sm 2.1.2.3",
      "pc-svt 2.1.2.3",
      "pc-pc 2.1.2.10",
      "pc-sm 2.1.2.10",
      "pc-svt 2.1.2.11"
    ],
    "C_CHAUD": [
      "pc-pc 2.1.2.6",
      "pc-sm 2.1.2.6",
      "pc-svt 2.1.2.7",
      "pc-pc 2.1.2.10",
      "pc-sm 2.1.2.10",
      "pc-svt 2.1.2.11"
    ],
    "C_CHOCS": [
      "pc-pc 2.1.2.11",
      "pc-sm 2.1.2.11"
    ],
    "C_METHODE": [
      "pc-pc 2.1.2.3",
      "pc-sm 2.1.2.3"
    ],
    "C_SIGMA": [
      "pc-pc 2.1.2.3",
      "pc-sm 2.1.2.3",
      "pc-pc 2.1.2.10",
      "pc-sm 2.1.2.10"
    ],
    "C_LIRE": [
      "pc-pc 2.1.2.10",
      "pc-sm 2.1.2.10",
      "pc-svt 2.1.2.11"
    ],
    "C_VF": [
      "pc-pc 2.1.1.2",
      "pc-sm 2.1.1.2",
      "pc-svt 2.1.1.2"
    ],
    "C_DEF": [
      "pc-pc 2.1.2.9",
      "pc-sm 2.1.2.9",
      "pc-svt 2.1.2.10"
    ]
  },
  q: {
    "sav-test": [
      "C_REDOX",
      "-",
      "cin.electrons-non-egalises",
      "cin.electrons-cote"
    ],
    "demi-h2o2": [
      "C_REDOX",
      "-",
      "cin.h3o-oublie",
      "cin.electrons-cote"
    ],
    "bilan": [
      "C_REDOX",
      "-",
      "cin.roles-inverses",
      "cin.electrons-cote"
    ],
    "deux-vitesses": [
      "C_DEUXV",
      "-",
      "cin.critere-temps-inverse",
      "cin.famille-fixe-vitesse"
    ],
    "facteurs": [
      "C_FACT",
      "-",
      "cin.variable-non-isolee",
      "cin.facteur-confondu"
    ],
    "chocs-chaud": [
      "C_CHOCS",
      "-",
      "cin.temperature-concentration-confondues",
      "cin.temperature-concentration-confondues"
    ],
    "trempe": [
      "C_TREMPE",
      "-",
      "cin.froid-detruit",
      "cin.lente-arretee"
    ],
    "tableau": [
      "C_TABLEAU",
      "-",
      "cin.coefficient-oublie",
      "cin.coefficient-oublie"
    ],
    "equivalence": [
      "C_EQUIV",
      "-",
      "cin.demi-thiosulfate-oublie",
      "cin.demi-thiosulfate-inverse"
    ],
    "rappel": [
      "C_DOSAGE",
      "-",
      "cin.dosage-reaction-lente",
      "cin.dosage-reaction-lente"
    ],
    "v-def": [
      "C_VDEF",
      "-",
      "cin.vitesse-sans-volume",
      "i"
    ],
    "tangente-0": [
      "C_TANG",
      "-",
      "cin.vitesse-hauteur",
      "cin.vitesse-moyenne"
    ],
    "tangente-t1": [
      "C_TANG",
      "-",
      "cin.vitesse-sans-volume",
      "cin.vitesse-moyenne"
    ],
    "ralentit": [
      "C_RALENTIT",
      "-",
      "cin.ralentissement-cause",
      "cin.ralentissement-cause"
    ],
    "demi": [
      "C_DEMI",
      "-",
      "cin.demi-moitie-axe",
      "cin.demi-moitie-duree"
    ],
    "demi-n": [
      "C_DEMIN",
      "-",
      "cin.demi-n0",
      "cin.coefficient-oublie"
    ],
    "chaud-demi": [
      "C_CHAUD",
      "-",
      "cin.facteur-sans-effet",
      "cin.facteur-mauvais-sens"
    ],
    "methode": [
      "C_METHODE",
      "-",
      "cin.methode-inadaptee",
      "cin.methode-inadaptee"
    ],
    "sigma": [
      "C_SIGMA",
      "-",
      "cin.g0-sur-2",
      "cin.xf-non-divise"
    ],
    "bac": [
      "C_LIRE",
      "-",
      "cin.point-tangence",
      "cin.demi-moitie-duree"
    ],
    "bac-vf": [
      "C_VF",
      "-",
      "cin.deux-demi-termine",
      "cin.deux-demi-termine"
    ],
    "bac-demi": [
      "C_LIRE",
      "cin.echelle-carreau",
      "-",
      "cin.demi-moitie-duree"
    ],
    "bac-v": [
      "C_VT",
      "-",
      "cin.vitesse-sans-volume",
      "cin.vitesse-moyenne"
    ],
    "bac-2a": [
      "C_TABLEAU",
      "-",
      "cin.concentration-quantite",
      "cin.coefficient-oublie"
    ],
    "bac-2b": [
      "C_DEF",
      "-",
      "cin.demi-moitie-duree",
      "cin.demi-demivie"
    ],
    "bac-2c": [
      "C_SIGMA",
      "-",
      "cin.g0-sur-2",
      "cin.variation-seule"
    ],
    "q1": [
      "C_DEF",
      "-",
      "cin.demi-moitie-duree",
      "cin.demi-demivie"
    ],
    "q2": [
      "C_VDEF",
      "-",
      "cin.vitesse-hauteur",
      "cin.vitesse-sans-volume"
    ]
  },
  g: {
    "cin-redox": {
      "électrons non égalisés": "cin.electrons-non-egalises",
      "électrons non annulés": "cin.electrons-non-annules",
      "H₃O⁺ oublié": "cin.h3o-oublie",
      "rôles inversés": "cin.roles-inverses",
      "électrons du mauvais côté": "cin.electrons-cote",
      "coefficient stœchiométrique oublié": "cin.coefficient-oublie"
    },
    "cin-facteurs": {
      "variable non isolée": "cin.variable-non-isolee",
      "facteur confondu": "cin.facteur-confondu",
      "facteur actionné dans le mauvais sens": "cin.facteur-mauvais-sens",
      "facteur sans effet": "cin.facteur-sans-effet",
      "x_max d’une transformation totale changé par la température": "cin.xmax-temperature",
    },
    "cin-suivi": {
      "le froid détruit les réactifs": "cin.froid-detruit",
      "lente prise pour arrêtée": "cin.lente-arretee",
      "½ du thiosulfate oublié": "cin.demi-thiosulfate-oublie",
      "½ du thiosulfate inversé": "cin.demi-thiosulfate-inverse",
      "volumes en mL non convertis": "cin.unites-volume",
      "rapport $V/V_p$ oublié ou inversé": "cin.rapport-v-vp"
    },
    "cin-vitesse": {
      "1/V oublié": "cin.vitesse-sans-volume",
      "vitesse moyenne prise pour la vitesse à t₁": "cin.vitesse-moyenne",
      "v(0) rendue pour v(t₁)": "cin.v0-pour-vt1",
      "vitesse maximale placée plus tard": "cin.v0-pour-vt1",
      "tangente tracée prise pour la plus pentue": "cin.allure-vitesse",
      "min et h confondues": "cin.unites-temps",
      "ralentissement attribué au temps": "cin.ralentissement-cause",
      "ralentissement attribué aux produits": "cin.ralentissement-cause"
    },
    "cin-demi": {
      "moitié de la fenêtre": "cin.demi-moitie-duree",
      "moitié de l’axe vertical": "cin.demi-moitie-axe",
      "n₀/2 pour un réactif en excès": "cin.demi-n0",
      "coefficient oublié": "cin.coefficient-oublie",
      "transformation jugée terminée à 2 t½": "cin.deux-demi-termine",
      "avancement à 2 t½ pris pour 50 %": "cin.deux-demi-termine"
    },
    "cin-grandeur": {
      "σ₀/2 lu à la place de σ(t½)": "cin.g0-sur-2",
      "x_f pris à la place de x_f/2": "cin.xf-non-divise",
      "variation seule prise pour σ": "cin.variation-seule",
      "V₀ oublié": "cin.vitesse-sans-volume",
      "L et m³ confondus": "cin.unites-volume",
      "conductance liée au seul nombre d’ions": "cin.conductance-nombre-ions",
      "volume supposé variable": "cin.conductance-nombre-ions"
    },
    "cin-probleme": {
      "transformation jugée terminée à 2 t½": "cin.deux-demi-termine",
      "concentration niée comme facteur cinétique": "cin.facteur-sans-effet",
      "température niée comme facteur cinétique": "cin.facteur-sans-effet",
      "point marqué de la tangente pris pour un repère": "cin.point-tangence",
      "moitié de la fenêtre": "cin.demi-moitie-duree",
      "1/V oublié": "cin.vitesse-sans-volume",
      "vitesse moyenne prise pour la vitesse à t₁": "cin.vitesse-moyenne",
      "t½ lu au double": "cin.echelle-carreau"
    },
    "cin-chocs": {
      "température et concentration confondues": "cin.temperature-concentration-confondues",
      "tout choc fait réagir": "cin.tout-choc",
      "trop rapides, les entités ne réagiraient plus": "cin.trop-vite",
      "choc efficace lié au froid": "cin.choc-froid"
    }
  },
};
