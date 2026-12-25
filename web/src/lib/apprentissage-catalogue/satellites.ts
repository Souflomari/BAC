/**
 * Catalogue d'apprentissage de la leçon `satellites` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/satellites-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/satellites.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-12-25). Aucun de ces fichiers n'est modifié.
 * Le contrôle `web/scripts/apprentissage-catalogue.mjs` vérifie que chaque `cle`, chaque option
 * (nombre, ordre, début du texte, option juste), chaque gabarit et chaque libellé d'erreur existe
 * encore : si la leçon change, ce catalogue échoue au lieu de dériver
 * en silence.
 *
 * Étiquettes : mêmes règles que `logarithme.ts`. Une option fausse reçoit un identifiant de
 * conception (registre dans `graphe-transversal.ts`) seulement quand son texte et son `fb` montrent
 * sans ambiguïté cette erreur de raisonnement ; « inattention » pour un compte, une lecture ou un
 * signe isolé ; « aucune » sinon (on préfère ne rien dire que d'attribuer une idée fausse au
 * hasard), et pour l'option juste. Les paris sans bonne réponse (`juste: null`) ne sont jamais notés.
 * Capacités : celles des gabarits de la leçon qui exercent le même geste ; les paris de découverte
 * (posés avant que la leçon enseigne la règle) n'en portent aucune.
 */
import type { CatalogueLecon } from "../apprentissage";

const REF = ["pc-sm 1.4.2.9", "pc-pc 1.4.2.9"];
const HEL = ["pc-sm 1.4.2.17", "pc-pc 1.4.2.15"];
const KEP = ["pc-sm 1.4.2.18", "pc-pc 1.4.2.16"];
const CER = ["pc-sm 1.4.2.19", "pc-pc 1.4.2.17"];
const GRA = ["pc-sm 1.4.2.20", "pc-pc 1.4.2.18"];
const LOI = ["pc-sm 1.4.2.21", "pc-pc 1.4.2.19"];
const CEN = ["pc-sm 1.4.2.22", "pc-pc 1.4.2.20"];
const DEU = ["pc-sm 1.4.2.23", "pc-pc 1.4.2.21"];
const CD = ["pc-sm 1.4.2.19", "pc-pc 1.4.2.17", "pc-sm 1.4.2.23", "pc-pc 1.4.2.21"];
const DL = ["pc-sm 1.4.2.21", "pc-pc 1.4.2.19", "pc-sm 1.4.2.22", "pc-pc 1.4.2.20", "pc-sm 1.4.2.23", "pc-pc 1.4.2.21"];
const CL = ["pc-sm 1.4.2.18", "pc-pc 1.4.2.16", "pc-sm 1.4.2.19", "pc-pc 1.4.2.17"];
const IDE = ["pc-sm 1.4.2.9", "pc-pc 1.4.2.9", "pc-sm 1.4.2.17", "pc-pc 1.4.2.15", "pc-sm 1.4.2.18", "pc-pc 1.4.2.16", "pc-sm 1.4.2.22", "pc-pc 1.4.2.20"];

export const SATELLITES: CatalogueLecon = {
  lecon: "satellites",
  matiere: "physique",
  signature:
    "station-pari,canon-pari,sav-freinet,seconde,referentiel,gravitation,rayon,inverse-carre,flotte-pari,centripete,moteur-pari,uniforme,masse-pari,vitesse,altitude-pari,periode,rappel,kepler3,constante,ellipse,aires-pari,comparer,droite,unites,immobile-pari,altitude-unique,retour,bac25-geste,bac25-force,bac25-copie,bac25-masse,bac12-r,bac12-v,bac12-mj,bac-redige,q1,q2,fin",
  questions: {
    "station-pari": { capacites: [], juste: null, options: [{ t: "plus du tout", e: "aucune" }, { t: "dix fois moins qu’au sol", e: "aucune" }, { t: "presque autant qu’au sol", e: "aucune" }] },
    "canon-pari": { capacites: [], juste: null, options: [{ t: "finit toujours par toucher le so", e: "aucune" }, { t: "revient derrière le canon", e: "aucune" }, { t: "s’éloigne tout droit de la Terre", e: "aucune" }] },
    "sav-freinet": { capacites: DEU, juste: 0, options: [{ t: "2,0 m·s⁻²", e: "aucune" }, { t: "0,20 m·s⁻²", e: "sat.acceleration-virage" }, { t: "5,0 m·s⁻²", e: "sat.acceleration-virage" }] },
    referentiel: { capacites: REF, juste: 0, options: [{ t: "le référentiel géocentrique", e: "aucune" }, { t: "le référentiel terrestre", e: "sat.referentiel" }, { t: "le référentiel héliocentrique", e: "sat.referentiel" }] },
    gravitation: { capacites: GRA, juste: 0, options: [{ t: "−G·MT·m/r²·e⃗", e: "aucune" }, { t: "G·MT·m/r²·e⃗", e: "sat.vers-exterieur" }, { t: "G·MT·m/r²", e: "inattention" }] },
    rayon: { capacites: GRA, juste: 0, options: [{ t: "6 780 km", e: "aucune" }, { t: "400 km", e: "sat.altitude-rayon" }, { t: "5 980 km", e: "sat.altitude-rayon" }] },
    "flotte-pari": { capacites: [], juste: null, options: [{ t: "une force vers l’extérieur l’équ", e: "aucune" }, { t: "la cabine tombe avec lui", e: "aucune" }, { t: "il est trop léger pour tomber", e: "aucune" }] },
    centripete: { capacites: CEN, juste: 0, options: [{ t: "F·n⃗", e: "aucune" }, { t: "−F·n⃗", e: "sat.vers-exterieur" }, { t: "F·u⃗", e: "sat.tangentielle" }, { t: "−F·u⃗", e: "sat.tangentielle" }] },
    "moteur-pari": { capacites: [], juste: null, options: [{ t: "ralentit, puis tombe", e: "aucune" }, { t: "quitte le cercle, tout droit", e: "aucune" }, { t: "garde la même vitesse", e: "aucune" }] },
    uniforme: { capacites: DEU, juste: 0, options: [{ t: "la valeur v est constante", e: "aucune" }, { t: "le vecteur v⃗ est constant", e: "sat.uniforme-vecteur" }, { t: "l’accélération est nulle", e: "sat.uniforme-vecteur" }] },
    "masse-pari": { capacites: [], juste: null, options: [{ t: "plus vite", e: "aucune" }, { t: "à la même vitesse", e: "aucune" }, { t: "plus lentement", e: "aucune" }] },
    vitesse: { capacites: DEU, juste: 0, options: [{ t: "√(G·MT/r)", e: "aucune" }, { t: "G·MT/r", e: "sat.racine-2pi" }, { t: "G·MT/r²", e: "sat.racine-2pi" }] },
    "altitude-pari": { capacites: [], juste: null, options: [{ t: "plus lentement", e: "aucune" }, { t: "à la même vitesse", e: "aucune" }, { t: "plus vite", e: "aucune" }] },
    rappel: { capacites: DEU, juste: 0, options: [{ t: "√(G·MMars/r)", e: "aucune" }, { t: "√(G·MT/r)", e: "sat.constante" }, { t: "√(G·m/r)", e: "sat.masse-satellite" }] },
    kepler3: { capacites: LOI, juste: 0, options: [{ t: "4π²/(G·M)", e: "aucune" }, { t: "G·M/(4π²)", e: "sat.exposants" }, { t: "G·M/(2π)", e: "sat.exposants" }] },
    constante: { capacites: CER, juste: 0, options: [{ t: "la Lune et la station, mais pas", e: "aucune" }, { t: "la Lune, la station et Mars", e: "sat.constante" }, { t: "aucun : chacun a sa propre valeu", e: "sat.constante" }] },
    ellipse: { capacites: KEP, juste: 0, options: [{ t: "à l’un des foyers", e: "aucune" }, { t: "au centre de l’ellipse", e: "sat.foyer" }, { t: "sur l’ellipse", e: "sat.foyer" }] },
    "aires-pari": { capacites: [], juste: null, options: [{ t: "plus vite", e: "aucune" }, { t: "à la même vitesse", e: "aucune" }, { t: "plus lentement", e: "aucune" }] },
    comparer: { capacites: CER, juste: 0, options: [{ t: "8·T1", e: "aucune" }, { t: "4·T1", e: "sat.exposants" }, { t: "2,5·T1", e: "sat.exposants" }] },
    unites: { capacites: CER, juste: 0, options: [{ t: "6 060 s et 7,18 × 106 m", e: "aucune" }, { t: "6 060 s et 8,00 × 105 m", e: "sat.altitude-rayon" }, { t: "101 min et 800 km", e: "sat.unites" }] },
    "immobile-pari": { capacites: [], juste: null, options: [{ t: "est immobile", e: "aucune" }, { t: "fait un tour par jour", e: "aucune" }, { t: "fait plusieurs tours par jour", e: "aucune" }] },
    "altitude-unique": { capacites: CER, juste: 0, options: [{ t: "à la même altitude, tous les deu", e: "aucune" }, { t: "à deux altitudes, au choix de ch", e: "sat.toute-altitude" }, { t: "à deux altitudes, le plus lourd", e: "sat.masse-satellite" }] },
    retour: { capacites: DEU, juste: 0, options: [{ t: "reste près de la station", e: "aucune" }, { t: "tombe droit vers la Terre", e: "sat.projectile" }, { t: "s’éloigne vers l’espace", e: "sat.sans-gravite" }] },
    "bac25-geste": { capacites: DEU, juste: 0, options: [{ t: "nommer le système, puis les forc", e: "aucune" }, { t: "écrire que T²/r³ est une constan", e: "sat.sans-bilan" }, { t: "calculer la vitesse avec T et l’", e: "sat.sans-bilan" }] },
    "bac25-force": { capacites: CEN, juste: 0, options: [{ t: "G·mT·mS/(RT + h)²·n⃗", e: "aucune" }, { t: "−G·mT·mS/(RT + h)²·n⃗", e: "sat.vers-exterieur" }, { t: "G·mT·mS/h²·n⃗", e: "sat.altitude-rayon" }, { t: "−G·mT·mS/h²·n⃗", e: "sat.vers-exterieur" }] },
    "bac25-copie": { capacites: LOI, juste: 0, options: [{ t: "4π²·(RT + h)³/(G·mT)", e: "aucune" }, { t: "4π²·(RT + h)²/(G·mT)", e: "sat.exposants" }, { t: "2π·(RT + h)²/(G·mT)", e: "sat.racine-2pi" }] },
    "bac12-r": { capacites: CER, juste: 0, options: [{ t: "r = ∛(G·MS·TJ²/(4π²))", e: "aucune" }, { t: "r = √(G·MS·TJ²/(4π²))", e: "sat.exposants" }, { t: "r = √(4π²/(G·MS·TJ²))", e: "sat.exposants" }] },
    q1: { capacites: DEU, juste: 0, options: [{ t: "la projection de la deuxième loi", e: "aucune" }, { t: "la valeur de v, calculée avec le", e: "sat.uniforme-suppose" }, { t: "rien : un cercle est toujours un", e: "sat.uniforme-suppose" }] },
    q2: { capacites: CER, juste: 0, options: [{ t: "la distance : il faut partir du", e: "aucune" }, { t: "les exposants : il faut T³ et h²", e: "sat.exposants" }, { t: "aucune : les deux astres centrau", e: "sat.altitude-rayon" }] },
  },
  gabarits: {
    "sat-force": {
      capacites: ["pc-sm 1.4.2.20", "pc-pc 1.4.2.18"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "altitude et distance au centre confondues": "sat.altitude-rayon",
        "rayon pris pour r": "sat.altitude-rayon",
        "unités non converties": "sat.unites",
        "carré de r oublié": "sat.carre-r",
        "force vers l’extérieur": "sat.vers-exterieur",
        "force prise pour g": "inattention",
      },
    },
    "sat-vitesse": {
      capacites: ["pc-sm 1.4.2.23", "pc-pc 1.4.2.21"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "racine oubliée": "sat.racine-2pi",
        "altitude et distance au centre confondues": "sat.altitude-rayon",
        "rayon pris pour r": "sat.altitude-rayon",
        "accélération prise pour v²": "sat.racine-2pi",
        "unités non converties": "sat.unites",
        "2π ou son carré perdu": "sat.racine-2pi",
        "vitesse liée à la masse": "sat.masse-satellite",
        "sens de variation de v": "sat.plus-haut-plus-vite",
      },
    },
    "sat-comparer": {
      capacites: ["pc-sm 1.4.2.19", "pc-pc 1.4.2.17"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "altitude et distance au centre confondues": "sat.altitude-rayon",
        "exposants de la troisième loi": "sat.exposants",
        "période proportionnelle au rayon": "sat.exposants",
        "rapport retourné": "sat.exposants",
      },
    },
    "sat-masse": {
      capacites: ["pc-sm 1.4.2.19", "pc-pc 1.4.2.17", "pc-sm 1.4.2.23", "pc-pc 1.4.2.21"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "unités non converties": "sat.unites",
        "2π ou son carré perdu": "sat.racine-2pi",
        "rayon pris pour r": "sat.altitude-rayon",
        "altitude et distance au centre confondues": "sat.altitude-rayon",
        "carré de r oublié": "sat.carre-r",
      },
    },
    "sat-demo": {
      capacites: ["pc-sm 1.4.2.21", "pc-pc 1.4.2.19", "pc-sm 1.4.2.22", "pc-pc 1.4.2.20", "pc-sm 1.4.2.23", "pc-pc 1.4.2.21"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "force vers l’extérieur": "sat.vers-exterieur",
        "force le long du mouvement": "sat.tangentielle",
        "accélération sur n⃗ prise sur u⃗": "inattention",
        "uniforme sans la projection": "sat.uniforme-suppose",
        "vecteur vitesse dit constant": "sat.uniforme-vecteur",
        "accélération prise pour v²": "sat.racine-2pi",
        "racine oubliée": "sat.racine-2pi",
        "2π ou son carré perdu": "sat.racine-2pi",
        "exposants de la troisième loi": "sat.exposants",
      },
    },
    "sat-droite": {
      capacites: ["pc-sm 1.4.2.18", "pc-pc 1.4.2.16", "pc-sm 1.4.2.19", "pc-pc 1.4.2.17"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "période proportionnelle au rayon": "sat.exposants",
        "exposants de la troisième loi": "sat.exposants",
        "puissances de dix oubliées": "inattention",
        "pente retournée": "sat.exposants",
        "2π ou son carré perdu": "sat.racine-2pi",
        "la même constante autour de tout astre": "sat.constante",
        "la constante dépend du satellite": "sat.constante",
      },
    },
    "sat-jour": {
      capacites: ["pc-sm 1.4.2.19", "pc-pc 1.4.2.17"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "le satellite est arrêté": "sat.immobile",
        "le satellite dépasse la planète": "sat.geo-rapide",
        "unités non converties": "sat.unites",
        "le jour de la Terre pris pour celui de la planète": "inattention",
        "2π ou son carré perdu": "sat.racine-2pi",
        "racine carrée au lieu de cubique": "sat.exposants",
        "altitude et distance au centre confondues": "sat.altitude-rayon",
        "toute altitude convient": "sat.toute-altitude",
        "sens de variation de T": "sat.plus-haut-plus-vite",
        "l’altitude dépend du satellite": "sat.masse-satellite",
      },
    },
    "sat-idees": {
      capacites: ["pc-sm 1.4.2.9", "pc-pc 1.4.2.9", "pc-sm 1.4.2.17", "pc-pc 1.4.2.15", "pc-sm 1.4.2.18", "pc-pc 1.4.2.16", "pc-sm 1.4.2.22", "pc-pc 1.4.2.20"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "force qui équilibre l’attraction": "sat.centrifuge",
        "plus de pesanteur en orbite": "sat.sans-gravite",
        "vitesse liée à la masse": "sat.masse-satellite",
        "la même constante autour de tout astre": "sat.constante",
        "Soleil au centre de l’ellipse": "sat.foyer",
        "référentiel mal choisi": "sat.referentiel",
        "sens de variation sur l’ellipse": "sat.aires",
        "vitesse constante sur l’ellipse": "sat.aires",
        "force vers l’extérieur": "sat.vers-exterieur",
        "force le long du mouvement": "sat.tangentielle",
      },
    },
  },
};
