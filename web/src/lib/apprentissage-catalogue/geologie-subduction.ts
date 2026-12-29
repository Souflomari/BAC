/**
 * Catalogue d'apprentissage de la leçon `geologie-subduction` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/geologie-subduction-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/geologie-subduction.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-11-24). Aucun de ces fichiers n'est modifié.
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

const ISO = ["svt-svt 6.1.1", "svt-pc 4.1.1"];
const PLAQUES = ["svt-svt 6.1.2", "svt-pc 4.1.2"];
const MIN = ["svt-svt 6.3.1", "svt-pc 4.3.1"];
const DOM = ["svt-svt 6.3.2", "svt-pc 4.3.2"];
const SERIE = ["svt-svt 6.3.3", "svt-pc 4.3.3"];
const SYNTH = ["svt-svt 6.5.1", "svt-pc 4.5.1"];

export const GEOLOGIE_SUBDUCTION: CatalogueLecon = {
  lecon: "geologie-subduction",
  matiere: "svt",
  signature:
    "enigme,sav-plonge,sav-peridotite,foyers,isotherme,froide,anomalies,pression,diagramme,gabbro-pari,mineraux,domaine,index,dynamique,eau,rappel,eau-monte,solidus,eau-pari,geotherme,verdict,deux-vitesses,bac17-lire,bac17-tester,bac17-eau,bac26-mineraux,bac26-trajet,deux-hypotheses,bac-redige,retour,fin",
  questions: {
    enigme: { capacites: [], juste: null, options: [{ t: "La croûte de l’océan, dans la pl", e: "aucune" }, { t: "Le manteau, juste au-dessus de l", e: "aucune" }, { t: "La croûte du continent, au pied", e: "aucune" }] },
    "sav-peridotite": { capacites: ISO, juste: 0, options: [{ t: "De la péridotite", e: "aucune" }, { t: "Du gabbro", e: "geo.roche-du-manteau" }, { t: "Du basalte", e: "geo.roche-du-manteau" }] },
    foyers: { capacites: [], juste: null, options: [{ t: "De plus en plus profonds", e: "aucune" }, { t: "De moins en moins profonds", e: "aucune" }, { t: "Toujours à la même profondeur", e: "aucune" }] },
    isotherme: { capacites: ISO, juste: 0, options: [{ t: "À 70 km, et à 800 °C", e: "aucune" }, { t: "À 70 km, et à 1 000 °C", e: "geo.isotherme-lue" }, { t: "À 40 km, et à 800 °C", e: "inattention" }] },
    froide: { capacites: [], juste: null, options: [{ t: "Environ 1 000 °C, comme à côté", e: "aucune" }, { t: "Moins de 500 °C", e: "aucune" }, { t: "Plus de 1 300 °C, à cause du fro", e: "aucune" }] },
    anomalies: { capacites: ISO, juste: 3, options: [{ t: "positives selon le plan de Bénio", e: "geo.plaque-chaude" }, { t: "positives selon le plan de Bénio", e: "geo.plaque-chaude" }, { t: "négatives selon le plan de Bénio", e: "geo.plaque-chaude" }, { t: "négatives selon le plan de Bénio", e: "aucune" }] },
    pression: { capacites: DOM, juste: 0, options: [{ t: "Elle est deux fois plus grande", e: "aucune" }, { t: "Elle est encore la même", e: "geo.sens-pression" }, { t: "Elle est deux fois plus petite", e: "geo.sens-pression" }] },
    diagramme: { capacites: DOM, juste: 0, options: [{ t: "300 °C et 1,0 GPa", e: "aucune" }, { t: "200 °C et 1,0 GPa", e: "inattention" }, { t: "300 °C et 32 GPa", e: "geo.axes-pression-profondeur" }] },
    "gabbro-pari": { capacites: [], juste: null, options: [{ t: "Les mêmes minéraux, plus serrés", e: "aucune" }, { t: "D’autres minéraux, sans avoir fo", e: "aucune" }, { t: "Un liquide, car elle a fondu", e: "aucune" }] },
    mineraux: { capacites: MIN, juste: 0, options: [{ t: "La chlorite et l’actinote dispar", e: "aucune" }, { t: "La chlorite et le plagioclase di", e: "geo.apparait-disparait" }, { t: "La chlorite et l’actinote dispar", e: "geo.apparait-disparait" }] },
    domaine: { capacites: DOM, juste: 0, options: [{ t: "Environ 0,5 GPa", e: "aucune" }, { t: "Environ 1,4 GPa", e: "geo.axes-pression-profondeur" }, { t: "Environ 16 GPa", e: "geo.axes-pression-profondeur" }] },
    index: { capacites: SERIE, juste: 1, options: [{ t: "La roche A, avec son plagioclase", e: "geo.mineral-commun" }, { t: "La roche B, avec son glaucophane", e: "aucune" }, { t: "La roche C, avec sa couleur somb", e: "aucune" }] },
    eau: { capacites: MIN, juste: 0, options: [{ t: "Elle quitte la roche", e: "aucune" }, { t: "Elle passe dans le grenat", e: "geo.role-de-l-eau" }, { t: "Elle reste dans la roche", e: "geo.role-de-l-eau" }] },
    rappel: { capacites: DOM, juste: 0, options: [{ t: "Elle est descendue, et elle est", e: "aucune" }, { t: "Elle est descendue, et elle a ch", e: "geo.plaque-chaude" }, { t: "Elle est restée près de la surfa", e: "geo.sens-pression" }] },
    "eau-monte": { capacites: [], juste: null, options: [{ t: "Vers le haut, dans le manteau du", e: "aucune" }, { t: "Vers le bas, au fond de la plaqu", e: "aucune" }, { t: "Vers la gauche, jusque dans l’oc", e: "aucune" }] },
    solidus: { capacites: PLAQUES, juste: 0, options: [{ t: "Toute solide", e: "aucune" }, { t: "Toute liquide", e: "geo.cote-du-solidus" }, { t: "En partie liquide", e: "geo.cote-du-solidus" }] },
    "eau-pari": { capacites: [], juste: null, options: [{ t: "Elle durcit, car l’eau la refroi", e: "aucune" }, { t: "Elle commence à fondre", e: "aucune" }, { t: "Elle ne change pas, il faudrait", e: "aucune" }] },
    geotherme: { capacites: ISO, juste: 3, options: [{ t: "Sans eau, à toutes les profondeu", e: "geo.role-de-l-eau" }, { t: "Sans eau, de 85 à 160 km environ", e: "geo.role-de-l-eau" }, { t: "Avec de l’eau, à toutes les prof", e: "geo.cote-du-solidus" }, { t: "Avec de l’eau, de 85 à 160 km en", e: "aucune" }] },
    "deux-vitesses": { capacites: SYNTH, juste: 0, options: [{ t: "Petits, la plupart invisibles à", e: "aucune" }, { t: "Gros, la plupart visibles à l’œi", e: "geo.taille-des-cristaux" }, { t: "Gros au milieu, et petits vers l", e: "geo.taille-des-cristaux" }] },
    "bac17-lire": { capacites: ISO, juste: 0, options: [{ t: "Environ 140 km et 400 °C", e: "aucune" }, { t: "Environ 140 km et 800 °C", e: "geo.isotherme-lue" }, { t: "Environ 180 km et 400 °C", e: "inattention" }] },
    "deux-hypotheses": { capacites: SERIE, juste: 2, options: [{ t: "Le Chenaillet a plongé. Queyras", e: "geo.hypothese-contre-resultat" }, { t: "Les trois ont plongé, car ils on", e: "geo.mineral-commun" }, { t: "Queyras et Viso ont plongé. Le C", e: "aucune" }] },
    retour: { capacites: SYNTH, juste: 1, options: [{ t: "La plaque plongée a fini de fond", e: "geo.plaque-fond" }, { t: "Le manteau ne reçoit plus d’eau", e: "aucune" }, { t: "Le manteau est devenu trop profo", e: "geo.role-de-l-eau" }] },
  },
  gabarits: {
    "isothermes": {
      capacites: ["svt-svt 6.1.1", "svt-pc 4.1.1", "svt-svt 6.3.6", "svt-pc 4.3.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "une isotherme prise pour sa voisine": "geo.isotherme-lue",
        "une isotherme plate lue comme déviée": "geo.isotherme-lue",
        "le sens d’une variation inversé": "geo.sens-pression",
        "la plaque crue aussi chaude que le manteau": "geo.plaque-chaude",
      },
    },
    "domaine-mineraux": {
      capacites: ["svt-svt 6.3.2", "svt-pc 4.3.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "un bord du domaine pris pour l’autre": "geo.axes-pression-profondeur",
        "un domaine pris pour son voisin": "geo.domaine-voisin",
      },
    },
    "trajet": {
      capacites: ["svt-svt 6.3.1", "svt-pc 4.3.1", "svt-svt 6.3.5", "svt-pc 4.3.5"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "ce qui apparaît et ce qui disparaît échangés": "geo.apparait-disparait",
        "un minéral oublié ou ajouté": "geo.apparait-disparait",
        "le sens d’une variation inversé": "geo.sens-pression",
        "GPa et MPa confondus": "geo.gpa-mpa",
      },
    },
    "tester-hypothese": {
      capacites: ["svt-svt 6.5.1", "svt-pc 4.5.1", "svt-svt 6.1.2", "svt-pc 4.1.2"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "le mauvais côté du solidus": "geo.cote-du-solidus",
        "une fusion partielle prise pour totale": "geo.cote-du-solidus",
        "une hypothèse jugée contre son résultat": "geo.hypothese-contre-resultat",
      },
    },
    "eau-et-magma": {
      capacites: ["svt-svt 6.3.1", "svt-pc 4.3.1", "svt-svt 6.5.1", "svt-pc 4.5.1"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "un maillon de l’histoire mal placé": "geo.histoire-du-magma",
        "la plaque crue en fusion": "geo.plaque-fond",
        "le rôle de l’eau oublié": "geo.role-de-l-eau",
        "une fusion partielle prise pour totale": "geo.cote-du-solidus",
        "le sens d’une variation inversé": "geo.sens-pression",
      },
    },
    "conditions": {
      capacites: ["svt-svt 6.5.1", "svt-pc 4.5.1", "svt-svt 6.1.2", "svt-pc 4.1.2"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "un bord du domaine pris pour l’autre": "geo.axes-pression-profondeur",
        "le mauvais côté du solidus": "geo.cote-du-solidus",
        "le rôle de l’eau oublié": "geo.role-de-l-eau",
      },
    },
    "plonge-ou-non": {
      capacites: ["svt-svt 6.3.3", "svt-pc 4.3.3", "svt-svt 6.3.6", "svt-pc 4.3.6"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "un minéral commun donné pour preuve": "geo.mineral-commun",
        "un minéral index non reconnu": "geo.mineral-commun",
        "une hypothèse jugée contre son résultat": "geo.hypothese-contre-resultat",
      },
    },
    "partie-un": {
      capacites: ["svt-svt 6.1.1", "svt-pc 4.1.1", "svt-svt 6.3.1", "svt-pc 4.3.1"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "la plaque crue en fusion": "geo.plaque-fond",
        "le rôle de l’eau oublié": "geo.role-de-l-eau",
        "un item lu trop vite": "aucune",
      },
    },
  },
};
