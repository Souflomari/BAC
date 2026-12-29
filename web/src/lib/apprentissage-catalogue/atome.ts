/**
 * Catalogue d'apprentissage de la leçon `atome` (format v3)
 * et de ses 6 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/atome-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/atome.js` (les libellés `erreur`,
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

const FORCES = ["pc-sm 1.4.6.1", "pc-pc 1.4.6.1"];
const LIMITE = ["pc-sm 1.4.6.3", "pc-pc 1.4.6.3"];
const NIVEAUX = ["pc-sm 1.4.6.2", "pc-pc 1.4.6.2"];
const PHOTON = ["pc-sm 1.4.6.4", "pc-pc 1.4.6.4"];
const RAIES = ["pc-sm 1.4.6.5", "pc-pc 1.4.6.5"];
const TRANSITION = ["pc-sm 1.4.6.2", "pc-pc 1.4.6.2", "pc-sm 1.4.6.4", "pc-pc 1.4.6.4"];
const IDENTIFIER = ["pc-sm 1.4.6.4", "pc-pc 1.4.6.4", "pc-sm 1.4.6.5", "pc-pc 1.4.6.5"];

export const ATOME: CatalogueLecon = {
  lecon: "atome",
  matiere: "physique",
  signature:
    "raies-pari,sav-gravite,sav-lumiere,coulomb,rapport-forces,rapport-r,satellite,rampe,couleur,contradiction,raies-energies,escalier,fondamental,descente,grande-marche,planck,lambda-calc,rappel,montee,absorption,lampadaire,pc15,sm13-a,sm13-d,sm13-b,sm13-c,sm13-e,bac-redige,retour,fin",
  questions: {
    "raies-pari": { capacites: [], juste: null, options: [{ t: "la même bande, mais moins vive", e: "aucune" }, { t: "une seule couleur, assez large", e: "aucune" }, { t: "quelques traits fins, espacés", e: "aucune" }] },
    "sav-gravite": { capacites: FORCES, juste: 0, options: [{ t: "G·m·m′/r²", e: "aucune" }, { t: "G·m·m′/r", e: "ato.carre-distance" }, { t: "G·(m + m′)/r²", e: "ato.produit-somme" }] },
    "sav-lumiere": { capacites: PHOTON, juste: 1, options: [{ t: "λ plus grande, ν plus petite", e: "ato.planck-inverse" }, { t: "λ plus petite, ν plus grande", e: "aucune" }, { t: "λ plus petite, ν plus petite", e: "ato.planck-inverse" }] },
    coulomb: { capacites: FORCES, juste: 2, options: [{ t: "k·e²/r² : ils s’attirent", e: "ato.coulomb-attire" }, { t: "k·e²/r : ils se repoussent", e: "ato.carre-distance" }, { t: "k·e²/r² : ils se repoussent", e: "aucune" }] },
    "rapport-forces": { capacites: [], juste: null, options: [{ t: "109 fois", e: "aucune" }, { t: "1039 fois", e: "aucune" }, { t: "1019 fois", e: "aucune" }] },
    "rapport-r": { capacites: FORCES, juste: 1, options: [{ t: "divisé par quatre", e: "ato.rapport-distance" }, { t: "inchangé", e: "aucune" }, { t: "divisé par deux", e: "ato.rapport-distance" }] },
    satellite: { capacites: LIMITE, juste: 2, options: [{ t: "plus vite", e: "aucune" }, { t: "à la même vitesse", e: "aucune" }, { t: "moins vite", e: "aucune" }] },
    rampe: { capacites: LIMITE, juste: 1, options: [{ t: "à certaines distances seulement", e: "ato.newton-niveaux" }, { t: "à n’importe quelle distance", e: "aucune" }, { t: "à une seule distance, fixée", e: "ato.newton-niveaux" }] },
    couleur: { capacites: LIMITE, juste: 0, options: [{ t: "toutes les couleurs, sans trou", e: "aucune" }, { t: "quelques couleurs, espacées", e: "ato.newton-niveaux" }, { t: "une seule couleur, très fine", e: "aucune" }] },
    contradiction: { capacites: LIMITE, juste: 1, options: [{ t: "la mécanique de Newton, dans tou", e: "ato.newton-fausse" }, { t: "la mécanique de Newton, dans l’a", e: "aucune" }, { t: "la mesure des raies de l’hydrogè", e: "aucune" }] },
    "raies-energies": { capacites: NIVEAUX, juste: 2, options: [{ t: "prend toutes les valeurs possibl", e: "ato.energie-continue" }, { t: "garde toujours la même valeur", e: "aucune" }, { t: "ne prend que certaines valeurs", e: "aucune" }] },
    escalier: { capacites: NIVEAUX, juste: 1, options: [{ t: "descend peu à peu, en continu", e: "ato.energie-continue" }, { t: "passe d’un coup d’un niveau à l’", e: "aucune" }, { t: "s’arrête un instant à mi-chemin", e: "ato.energie-continue" }] },
    fondamental: { capacites: NIVEAUX, juste: 2, options: [{ t: "sur la ligne 0 eV", e: "ato.fondamental-haut" }, { t: "le niveau le plus proche de 0 eV", e: "ato.fondamental-haut" }, { t: "le niveau le plus loin de 0 eV", e: "aucune" }] },
    "grande-marche": { capacites: [], juste: null, options: [{ t: "à la même place, mais plus vive", e: "aucune" }, { t: "plus près du violet", e: "aucune" }, { t: "encore plus loin du violet", e: "aucune" }] },
    planck: { capacites: PHOTON, juste: 0, options: [{ t: "h·c/ΔE", e: "aucune" }, { t: "ΔE/(h·c)", e: "ato.planck-inverse" }, { t: "h·ΔE/c", e: "ato.planck-inverse" }] },
    rappel: { capacites: PHOTON, juste: 2, options: [{ t: "deux fois plus grande que celle", e: "ato.planck-inverse" }, { t: "la même que celle de B", e: "aucune" }, { t: "deux fois plus petite que celle", e: "aucune" }] },
    montee: { capacites: [], juste: null, options: [{ t: "le photon de 10,2 eV seulement", e: "aucune" }, { t: "ceux de 10,2 et de 11,0 eV", e: "aucune" }, { t: "les trois photons, l’un ou l’aut", e: "aucune" }] },
    absorption: { capacites: RAIES, juste: 1, options: [{ t: "entre les raies de la lampe", e: "ato.raies-sombres" }, { t: "aux places des raies de la lampe", e: "aucune" }, { t: "à des places dues au hasard", e: "ato.raies-sombres" }] },
    lampadaire: { capacites: IDENTIFIER, juste: 0, options: [{ t: "une transition de plus grande én", e: "aucune" }, { t: "une transition de plus petite én", e: "ato.planck-inverse" }, { t: "un plus grand nombre d’atomes de", e: "ato.couleur-nombre" }] },
    pc15: { capacites: PHOTON, juste: 1, options: [{ t: "E ≈ 1,17.10−48", e: "ato.planck-inverse" }, { t: "E ≈ 3,75.10−19", e: "aucune" }, { t: "E ≈ 35,7.10−19", e: "inattention" }, { t: "E ≈ 3,75.10−28", e: "inattention" }] },
    "sm13-a": { capacites: TRANSITION, juste: 2, options: [{ t: "la longueur d’onde du photon", e: "aucune" }, { t: "la fréquence du photon", e: "aucune" }, { t: "l’énergie qu’aurait l’atome aprè", e: "aucune" }] },
    "sm13-d": { capacites: TRANSITION, juste: 2, options: [{ t: "Le photon est absorbé, l’atome p", e: "ato.ecart" }, { t: "Le photon est absorbé, l’atome r", e: "ato.absorbe-reste" }, { t: "Le photon n’est pas absorbé, l’a", e: "aucune" }] },
    "sm13-e": { capacites: IDENTIFIER, juste: 2, options: [{ t: "m = 3 et n = 2", e: "ato.un-niveau" }, { t: "m = 2 et n = 4", e: "ato.emission-monte" }, { t: "m = 4 et n = 2", e: "aucune" }, { t: "m = 4 et n = 1", e: "ato.un-niveau" }] },
    retour: { capacites: RAIES, juste: 1, options: [{ t: "le prisme arrête les autres coul", e: "ato.prisme" }, { t: "ses écarts d’énergie sont fixés", e: "aucune" }, { t: "son électron n’a qu’une vitesse", e: "aucune" }] },
  },
  gabarits: {
    "at-cours": {
      capacites: ["pc-sm 1.4.6.1", "pc-pc 1.4.6.1", "pc-sm 1.4.6.2", "pc-pc 1.4.6.2", "pc-sm 1.4.6.3", "pc-pc 1.4.6.3"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "1/r pris pour 1/r²": "ato.carre-distance",
        "sens de la force électrostatique": "ato.coulomb-attire",
        "charges ajoutées": "ato.produit-somme",
        "charge sans son carré": "ato.produit-somme",
        "rapport des forces lié à la distance": "ato.rapport-distance",
        "mécanique de Newton jugée fausse partout": "ato.newton-fausse",
        "Newton prévoirait déjà des niveaux": "ato.newton-niveaux",
        "domaines échangés": "aucune",
        "énergie de l’atome supposée continue": "ato.energie-continue",
        "le prisme choisirait les couleurs": "ato.prisme",
      },
    },
    "at-planck": {
      capacites: ["pc-sm 1.4.6.4", "pc-pc 1.4.6.4"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "eV et J confondus": "ato.joules",
        "relation de Planck retournée": "ato.planck-inverse",
        "nm non convertis": "inattention",
        "ν et λ confondues": "ato.planck-inverse",
      },
    },
    "at-transition": {
      capacites: ["pc-sm 1.4.6.4", "pc-pc 1.4.6.4", "pc-sm 1.4.6.5", "pc-pc 1.4.6.5"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "émission et absorption échangées": "ato.emission-monte",
        "énergies ajoutées": "ato.ecart",
        "énergie d’un niveau prise pour un écart": "ato.ecart",
        "signe de l’écart": "inattention",
        "nm non convertis": "inattention",
        "eV et J confondus": "ato.joules",
        "domaine mal placé": "aucune",
      },
    },
    "at-photon": {
      capacites: ["pc-sm 1.4.6.2", "pc-pc 1.4.6.2", "pc-sm 1.4.6.4", "pc-pc 1.4.6.4"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "énergie ajoutée avec le mauvais signe": "inattention",
        "énergie du photon prise pour un niveau": "ato.ecart",
        "niveau mal lu": "inattention",
        "photon absorbé sans changer de niveau": "ato.absorbe-reste",
        "photon trop riche absorbé": "ato.photon-partiel",
        "énergies ajoutées": "ato.ecart",
        "énergie d’un niveau prise pour un écart": "ato.ecart",
        "photon trop pauvre absorbé": "aucune",
        "absorption refusée à tort": "aucune",
      },
    },
    "at-identifier": {
      capacites: ["pc-sm 1.4.6.2", "pc-pc 1.4.6.2", "pc-sm 1.4.6.4", "pc-pc 1.4.6.4", "pc-sm 1.4.6.5", "pc-pc 1.4.6.5"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "eV et J confondus": "ato.joules",
        "nm non convertis": "inattention",
        "écart voisin": "ato.un-niveau",
        "émission qui monte": "ato.emission-monte",
      },
    },
    "at-spectre": {
      capacites: ["pc-sm 1.4.6.2", "pc-pc 1.4.6.2", "pc-sm 1.4.6.4", "pc-pc 1.4.6.4", "pc-sm 1.4.6.5", "pc-pc 1.4.6.5"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "graduation mal lue": "inattention",
        "eV et J confondus": "ato.joules",
        "nm non convertis": "inattention",
        "émission et absorption échangées": "ato.emission-monte",
        "raie attribuée sans comparer les écarts": "ato.un-niveau",
      },
    },
  },
};
