/**
 * Catalogue d'apprentissage de la leçon `geologie-granites` (format v3)
 * et de ses 9 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/geologie-granites-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/geologie-granites.js` (les libellés `erreur`,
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

const ROCHES = ["svt-svt 6.3.1", "svt-pc 4.3.1"];
const DOM = ["svt-svt 6.3.2", "svt-pc 4.3.2"];
const SERIE = ["svt-svt 6.3.3", "svt-pc 4.3.3"];
const TYPES = ["svt-svt 6.3.4", "svt-pc 4.3.4"];
const TRAJET = ["svt-svt 6.3.5", "svt-pc 4.3.5"];
const ANATEXIE = ["svt-svt 6.4.1", "svt-pc 4.4.1"];
const FUSION = ["svt-svt 6.4.2", "svt-pc 4.4.2"];
const CONTACT = ["svt-svt 6.4.3", "svt-pc 4.4.3"];
const CARTE = ["svt-svt 6.4.4", "svt-pc 4.4.4"];
const GRAPHIQUE = ["svt-svt 6.3.4", "svt-pc 4.3.4", "svt-svt 6.5.1", "svt-pc 4.5.1"];

export const GEOLOGIE_GRANITES: CatalogueLecon = {
  lecon: "geologie-granites",
  matiere: "svt",
  signature:
    "enigme,sav-solide,sav-epais,sav-grenue,serie,foliation,zones,lire-zones,alumine,expliquer,geothermes,trois-types,collision-type,rappel,temps-pari,franchir,trajet,migmatite,anatexie,maintenant,hutton,aureole,contact,zaer,deux-granites,bac23-tableau,bac23-expliquer,bac23-migmatite,bac23-geotherme,bac25-tableau,bac25-lire,bac25-type,bac19-indices,bac-redige,bilan,feuille,fin",
  questions: {
    enigme: { capacites: [], juste: null, options: [{ t: "Ils sont nés au même endroit, pu", e: "aucune" }, { t: "L’un a durci là où il est né, l’", e: "aucune" }, { t: "L’un est sorti par un volcan, l’", e: "aucune" }] },
    "sav-solide": { capacites: ROCHES, juste: 0, options: [{ t: "Toute solide", e: "aucune" }, { t: "Toute liquide", e: "geo.metamorphisme-fond" }, { t: "En partie liquide", e: "geo.metamorphisme-fond" }] },
    "sav-epais": { capacites: TYPES, juste: 0, options: [{ t: "La pression monte, la températur", e: "aucune" }, { t: "La pression monte, la températur", e: "geo.types-metamorphisme" }, { t: "La pression baisse, la températu", e: "geo.sens-pression" }] },
    "sav-grenue": { capacites: ANATEXIE, juste: 0, options: [{ t: "Lentement, en profondeur", e: "aucune" }, { t: "Rapidement, en surface", e: "geo.granite-lave" }, { t: "Rapidement, sous la mer", e: "geo.granite-lave" }] },
    foliation: { capacites: ROCHES, juste: 3, options: [{ t: "magmatique à schistosité.", e: "geo.metamorphisme-fond" }, { t: "magmatique à foliation.", e: "geo.metamorphisme-fond" }, { t: "métamorphique à schistosité.", e: "geo.schistosite-foliation" }, { t: "métamorphique à foliation.", e: "aucune" }] },
    zones: { capacites: [], juste: null, options: [{ t: "Des roches de plus en plus vieil", e: "aucune" }, { t: "Des roches de plus en plus chauf", e: "aucune" }, { t: "Des boues venues de mers différe", e: "aucune" }] },
    "lire-zones": { capacites: ROCHES, juste: 0, options: [{ t: "La muscovite disparaît, la silli", e: "aucune" }, { t: "La sillimanite disparaît, la mus", e: "geo.apparait-disparait" }, { t: "La chlorite disparaît, la sillim", e: "geo.apparait-disparait" }] },
    alumine: { capacites: DOM, juste: 0, options: [{ t: "Plus forte", e: "aucune" }, { t: "Plus faible", e: "geo.domaine-voisin" }, { t: "La même", e: "geo.domaine-voisin" }] },
    expliquer: { capacites: DOM, juste: 1, options: [{ t: "L’andalousite disparaît et la si", e: "geo.decrire-sans-expliquer" }, { t: "T et P ont augmenté : la roche e", e: "aucune" }, { t: "La roche a vieilli pendant des m", e: "geo.temps-cause" }] },
    geothermes: { capacites: [], juste: null, options: [{ t: "Environ 150 °C", e: "aucune" }, { t: "Environ 300 °C", e: "aucune" }, { t: "Environ 650 °C", e: "aucune" }] },
    "collision-type": { capacites: TYPES, juste: 3, options: [{ t: "basse pression et d’une basse te", e: "geo.types-metamorphisme" }, { t: "haute pression et d’une basse te", e: "geo.types-metamorphisme" }, { t: "basse pression et d’une haute te", e: "geo.types-metamorphisme" }, { t: "haute pression et d’une haute te", e: "aucune" }] },
    rappel: { capacites: TYPES, juste: 1, options: [{ t: "Dans une plaque qui plonge", e: "geo.types-metamorphisme" }, { t: "Dans une croûte épaissie", e: "aucune" }, { t: "Dans la lave d’un volcan", e: "geo.granite-lave" }] },
    "temps-pari": { capacites: [], juste: null, options: [{ t: "Il finit par fondre", e: "aucune" }, { t: "Il reste solide", e: "aucune" }, { t: "Il redevient une argile", e: "aucune" }] },
    trajet: { capacites: TRAJET, juste: 1, options: [{ t: "Au point A", e: "geo.cote-du-solidus" }, { t: "Au point B", e: "aucune" }, { t: "Au point C", e: "geo.cote-du-solidus" }] },
    migmatite: { capacites: ANATEXIE, juste: 0, options: [{ t: "le gneiss et le granite.", e: "aucune" }, { t: "le granite et le basalte.", e: "geo.granite-lave" }, { t: "le gneiss et le schiste", e: "geo.serie-ordre" }, { t: "le schiste et le micaschiste.", e: "geo.serie-ordre" }] },
    anatexie: { capacites: ANATEXIE, juste: 0, options: [{ t: "Aboutit à la formation d’un magm", e: "aucune" }, { t: "Aboutit à la fusion partielle de", e: "aucune" }, { t: "Aboutit à la formation de roches", e: "geo.metamorphisme-fond" }, { t: "Résulte d’une augmentation de la", e: "geo.types-metamorphisme" }] },
    maintenant: { capacites: FUSION, juste: 0, options: [{ t: "Elle a fondu en partie, jadis, e", e: "aucune" }, { t: "Elle a fondu en partie, jadis, s", e: "geo.granite-lave" }, { t: "Elle fond encore un peu, juste s", e: "geo.temps-cause" }] },
    hutton: { capacites: [], juste: null, options: [{ t: "Il est plus ancien que les schis", e: "aucune" }, { t: "Il est plus jeune que les schist", e: "aucune" }, { t: "Il a le même âge que les schiste", e: "aucune" }] },
    contact: { capacites: CONTACT, juste: 1, options: [{ t: "La pression", e: "geo.contact-par-pression" }, { t: "La température", e: "aucune" }, { t: "Les deux ensemble", e: "geo.contact-par-pression" }] },
    zaer: { capacites: CARTE, juste: 1, options: [{ t: "D’anatexie : ces schistes ont fo", e: "geo.granites-confondus" }, { t: "Intrusif : un magma a coupé et c", e: "aucune" }, { t: "Volcanique : une lave a recouver", e: "geo.granite-lave" }] },
    "bac23-tableau": { capacites: ROCHES, juste: 1, options: [{ t: "Disparaît : l’andalousite. Appar", e: "geo.apparait-disparait" }, { t: "Disparaissent : l’andalousite et", e: "aucune" }, { t: "Disparaissent : la sillimanite e", e: "geo.apparait-disparait" }] },
    "bac23-geotherme": { capacites: GRAPHIQUE, juste: 2, options: [{ t: "Les trois roches sont dans les P", e: "geo.paysage-pris-pour-indice" }, { t: "Les trois points tombent sur la", e: "geo.types-metamorphisme" }, { t: "Les trois points tombent sur la", e: "aucune" }] },
    "bac25-type": { capacites: TYPES, juste: 2, options: [{ t: "Un métamorphisme dynamique", e: "geo.types-metamorphisme" }, { t: "Un métamorphisme thermodynamique", e: "geo.contact-par-pression" }, { t: "Un métamorphisme thermique", e: "aucune" }] },
  },
  gabarits: {
    "serie-structure": {
      capacites: ["svt-svt 6.3.1", "svt-pc 4.3.1"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "l’ordre de la série métamorphique": "geo.serie-ordre",
        "une roche métamorphique prise pour une roche de magma": "geo.metamorphisme-fond",
        "schistosité, foliation et structure grenue confondues": "geo.schistosite-foliation",
      },
    },
    "changements": {
      capacites: ["svt-svt 6.3.1", "svt-pc 4.3.1", "svt-svt 6.3.2", "svt-pc 4.3.2"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "un minéral oublié": "geo.apparait-disparait",
        "ce qui apparaît et ce qui disparaît échangés": "geo.apparait-disparait",
        "un minéral cru changé directement en un autre": "geo.temps-cause",
        "l’axe de la pression lu à l’envers": "geo.sens-pression",
        "décrire au lieu d’expliquer": "geo.decrire-sans-expliquer",
      },
    },
    "alumine": {
      capacites: ["svt-svt 6.3.2", "svt-pc 4.3.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "un domaine pris pour son voisin": "geo.domaine-voisin",
        "l’axe de la pression lu à l’envers": "geo.sens-pression",
      },
    },
    "type-metamorphisme": {
      capacites: ["svt-svt 6.3.3", "svt-pc 4.3.3", "svt-svt 6.3.4", "svt-pc 4.3.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "la plus petite valeur donnée pour la plus grande": "inattention",
        "l’axe de la pression lu à l’envers": "geo.sens-pression",
        "un type de métamorphisme pris pour un autre": "geo.types-metamorphisme",
        "le lieu d’un métamorphisme mal choisi": "geo.types-metamorphisme",
      },
    },
    "fusion": {
      capacites: ["svt-svt 6.4.2", "svt-pc 4.4.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "le point lu à la place de la courbe": "inattention",
        "le mauvais côté de la courbe de fusion": "geo.cote-du-solidus",
        "une fusion partielle prise pour totale": "geo.fusion-totale",
        "un granite pris pour une lave": "geo.granite-lave",
      },
    },
    "quel-granite": {
      capacites: ["svt-svt 6.4.1", "svt-pc 4.4.1", "svt-svt 6.4.3", "svt-pc 4.4.3", "svt-svt 6.4.4", "svt-pc 4.4.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "un granite pris pour l’autre": "geo.granites-confondus",
        "un granite pris pour une lave": "geo.granite-lave",
        "un fait qui ne prouve rien pris pour un indice": "geo.fait-neutre",
      },
    },
    "aureole": {
      capacites: ["svt-svt 6.4.3", "svt-pc 4.4.3", "svt-svt 6.4.4", "svt-pc 4.4.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "la plus petite valeur donnée pour la plus grande": "inattention",
        "l’ordre de la série métamorphique": "geo.serie-ordre",
        "le métamorphisme de contact attribué à la pression": "geo.contact-par-pression",
        "un type de métamorphisme pris pour un autre": "geo.types-metamorphisme",
      },
    },
    "partie-un": {
      capacites: ["svt-svt 6.3.1", "svt-pc 4.3.1", "svt-svt 6.3.4", "svt-pc 4.3.4", "svt-svt 6.4.1", "svt-pc 4.4.1", "svt-svt 6.4.3", "svt-pc 4.4.3"], niveau: 1, optionsQcm: 2,
      erreurs: {
        "un item lu trop vite": "aucune",
        "le métamorphisme de contact attribué à la pression": "geo.contact-par-pression",
      },
    },
    "synthese": {
      capacites: ["svt-svt 6.4.5", "svt-pc 4.4.5", "svt-svt 6.5.1", "svt-pc 4.5.1", "svt-svt 6.5.2", "svt-pc 4.5.2"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "deux éléments du schéma échangés": "geo.place-sur-la-coupe",
        "un granite pris pour l’autre": "geo.granites-confondus",
        "les étapes dans le désordre": "geo.etapes-en-desordre",
      },
    },
  },
};
