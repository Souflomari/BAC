/**
 * Catalogue d'apprentissage de la leçon `ressort-incline` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/ressort-incline-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/ressort-incline.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-12-26). Aucun de ces fichiers n'est modifié.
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

const ANG = ["pc-sm 1.4.4.7", "pc-pc 1.4.4.7"];
const REPOS = ["pc-sm 1.4.4.7", "pc-pc 1.4.4.7"];
const FORCE = ["pc-sm 1.4.4.5", "pc-pc 1.4.4.5", "pc-sm 1.4.4.7", "pc-pc 1.4.4.7"];
const EQ = ["pc-sm 1.4.4.7", "pc-pc 1.4.4.7"];
const PHASE = ["pc-sm 1.4.4.6", "pc-pc 1.4.4.6", "pc-sm 1.4.4.9", "pc-pc 1.4.4.9"];
const PERIODE = ["pc-sm 1.4.4.11", "pc-pc 1.4.4.11"];
const ENERGIE = ["pc-sm 1.4.5.2", "pc-pc 1.4.5.2", "pc-sm 1.4.5.4", "pc-pc 1.4.5.4"];
const CONSERVE = ["pc-sm 1.4.5.4", "pc-pc 1.4.5.4", "pc-sm 1.4.5.5", "pc-pc 1.4.5.5"];

export const RESSORT_INCLINE: CatalogueLecon = {
  lecon: "ressort-incline",
  matiere: "physique",
  signature:
    "trois-pari,sav-pente,equilibre,ecarte,somme-forces,allongement,ed,pourquoi,mesure-k,pente,ressort-en-bas,allongement-bas,force-bas,cuvette-haute,epe-z,epp-signe,somme,reference,rappel,sm24-a,sm24-b,sm24-c,sm24-d,sm24-e,sm17,sm25-a,sm25-b,sm25-c,sm25-d,bac-redige,retour,fin",
  questions: {
    "trois-pari": { capacites: [], juste: null, options: [{ t: "plus rapide", e: "aucune" }, { t: "au même rythme", e: "aucune" }, { t: "plus lente", e: "aucune" }] },
    "sav-pente": { capacites: ANG, juste: 0, options: [{ t: "1,0 N", e: "aucune" }, { t: "1,7 N", e: "ri.angle" }, { t: "2,0 N", e: "ri.angle" }] },
    equilibre: { capacites: REPOS, juste: 0, options: [{ t: "m·g/K", e: "aucune" }, { t: "K/(m·g)", e: "ri.inverse" }, { t: "m·g·K", e: "inattention" }] },
    ecarte: { capacites: [], juste: null, options: [{ t: "plus grande que le poids", e: "aucune" }, { t: "égale au poids", e: "aucune" }, { t: "plus petite que le poids", e: "aucune" }] },
    allongement: { capacites: FORCE, juste: 0, options: [{ t: "Δℓ0 + z", e: "aucune" }, { t: "z", e: "ri.ecart" }, { t: "Δℓ0 − z", e: "ri.signe" }] },
    ed: { capacites: EQ, juste: 0, options: [{ t: "m·g − K·(Δℓ0 + z)", e: "aucune" }, { t: "m·g − K·z", e: "ri.ecart" }, { t: "−K·(Δℓ0 + z)", e: "ri.pesanteur" }] },
    pourquoi: { capacites: EQ, juste: 0, options: [{ t: "compensé, à tout instant, par un", e: "aucune" }, { t: "compensé par F⃗, au repos seulem", e: "ri.rythme" }, { t: "très petit à côté de K·z, donc n", e: "ri.rythme" }] },
    pente: { capacites: REPOS, juste: 0, options: [{ t: "m·g·sin α/K", e: "aucune" }, { t: "m·g·cos α/K", e: "ri.angle" }, { t: "m·g/K", e: "ri.angle" }] },
    "ressort-en-bas": { capacites: FORCE, juste: 0, options: [{ t: "comprimé", e: "aucune" }, { t: "étiré", e: "ri.deformation" }, { t: "à vide", e: "ri.deformation" }] },
    "allongement-bas": { capacites: FORCE, juste: 0, options: [{ t: "Δℓ0 − x", e: "aucune" }, { t: "Δℓ0 + x", e: "ri.signe" }, { t: "−x", e: "ri.ecart" }] },
    "force-bas": { capacites: FORCE, juste: 0, options: [{ t: "K·(Δℓ0 − x)", e: "aucune" }, { t: "−K·(Δℓ0 − x)", e: "ri.signe" }, { t: "−K·x", e: "ri.pesanteur" }] },
    "cuvette-haute": { capacites: [], juste: null, options: [{ t: "à l’équilibre", e: "aucune" }, { t: "là où le ressort est à vide", e: "aucune" }, { t: "au point le plus bas", e: "aucune" }] },
    "epe-z": { capacites: ENERGIE, juste: 0, options: [{ t: "½·K·(Δℓ0 + z)²", e: "aucune" }, { t: "½·K·z²", e: "ri.ecart" }, { t: "½·K·(Δℓ0² + z²)", e: "ri.carre" }] },
    "epp-signe": { capacites: ENERGIE, juste: 0, options: [{ t: "−m·g·z", e: "aucune" }, { t: "m·g·z", e: "ri.signe" }, { t: "−m·g·(Δℓ0 + z)", e: "ri.reference" }] },
    somme: { capacites: ENERGIE, juste: 0, options: [{ t: "½·K·(z² + Δℓ0²)", e: "aucune" }, { t: "½·K·(z² + Δℓ0²) + 2m·g·z", e: "ri.signe" }, { t: "½·K·(z + Δℓ0)²", e: "ri.pesanteur" }] },
    reference: { capacites: ENERGIE, juste: 0, options: [{ t: "½·K·z²", e: "aucune" }, { t: "½·K·(z² + Δℓ0²)", e: "ri.reference" }, { t: "½·K·z² − m·g·z", e: "ri.pesanteur" }] },
    rappel: { capacites: REPOS, juste: 0, options: [{ t: "3,0 cm", e: "aucune" }, { t: "5,2 cm", e: "ri.angle" }, { t: "6,0 cm", e: "ri.angle" }] },
    "sm24-a": { capacites: REPOS, juste: 0, options: [{ t: "l’équilibre des forces, selon la", e: "aucune" }, { t: "la deuxième loi, pour x quelconq", e: "aucune" }, { t: "la conservation de l’énergie méc", e: "ri.methode" }] },
    "sm24-b": { capacites: EQ, juste: 0, options: [{ t: "ẍ + (K/m)·x = 0", e: "aucune" }, { t: "ẍ + (K/m)·x = g·sin α", e: "ri.relation" }, { t: "ẍ − (K/m)·x = 0", e: "ri.signe" }] },
    "sm24-d": { capacites: PHASE, juste: 0, options: [{ t: "−π/6", e: "aucune" }, { t: "π/6", e: "inattention" }, { t: "−5π/6", e: "osc.phase-sens" }] },
    "sm25-a": { capacites: ENERGIE, juste: 0, options: [{ t: "z − L/2", e: "aucune" }, { t: "z", e: "ri.ecart" }, { t: "z + L/2", e: "ri.signe" }] },
    "sm25-b": { capacites: CONSERVE, juste: 0, options: [{ t: "½·K·d² − m·g·d", e: "aucune" }, { t: "½·K·d²", e: "ri.pesanteur" }, { t: "½·K·d² + m·g·d", e: "ri.signe" }] },
    retour: { capacites: PERIODE, juste: 0, options: [{ t: "Δℓ0 seulement", e: "aucune" }, { t: "T0 seulement", e: "ri.rythme" }, { t: "Δℓ0 et T0", e: "ri.rythme" }] },
  },
  gabarits: {
    "ri-equilibre": {
      capacites: ["pc-sm 1.4.4.7", "pc-pc 1.4.4.7"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "sens de la déformation": "ri.deformation",
        "signe de l’allongement": "ri.deformation",
        "grammes non convertis": "inattention",
        "longueur et allongement confondus": "inattention",
        "sinus et cosinus échangés": "ri.angle",
        "pente oubliée": "ri.angle",
      },
    },
    "ri-ed": {
      capacites: ["pc-sm 1.4.4.7", "pc-pc 1.4.4.7", "pc-sm 1.4.4.10", "pc-pc 1.4.4.10", "pc-sm 1.4.4.11", "pc-pc 1.4.4.11"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "écart pris pour l’allongement": "ri.ecart",
        "signe de l’écart": "ri.signe",
        "signe d’une projection": "ri.signe",
        "sinus et cosinus échangés": "ri.angle",
        "pesanteur comptée deux fois": "ri.relation",
        "fraction retournée": "osc.t0-inverse",
        "racine oubliée": "osc.racine",
        "2π oublié": "osc.deux-pi",
        "grammes non convertis": "inattention",
      },
    },
    "ri-tension": {
      capacites: ["pc-sm 1.4.4.5", "pc-pc 1.4.4.5", "pc-sm 1.4.4.7", "pc-pc 1.4.4.7"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "force toujours égale au poids": "ri.tension",
        "sens de la variation inversé": "inattention",
        "écart pris pour l’allongement": "ri.ecart",
        "signe de l’écart": "ri.signe",
        "signe d’une projection": "ri.signe",
        "somme prise pour la force du ressort": "ri.pesanteur",
      },
    },
    "ri-courbe": {
      capacites: ["pc-sm 1.4.4.6", "pc-pc 1.4.4.6", "pc-sm 1.4.4.8", "pc-pc 1.4.4.8", "pc-sm 1.4.4.9", "pc-pc 1.4.4.9", "pc-sm 1.4.4.11", "pc-pc 1.4.4.11"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "amplitude crête à crête": "osc.crete-a-creux",
        "demi-période prise pour la période": "osc.demi-periode",
        "signe de la phase": "osc.phase-sens",
        "cosinus mal lu": "osc.phase-cosinus",
        "carré oublié": "osc.racine",
        "4π² oublié": "osc.deux-pi",
        "fraction retournée": "osc.t0-inverse",
        "grammes non convertis": "inattention",
        "2π oublié": "osc.deux-pi",
        "centimètres non convertis": "inattention",
        "pesanteur dans la période": "ri.rythme",
      },
    },
    "ri-energie": {
      capacites: ["pc-sm 1.4.5.2", "pc-pc 1.4.5.2", "pc-sm 1.4.5.4", "pc-pc 1.4.5.4", "pc-sm 1.4.5.5", "pc-pc 1.4.5.5", "pc-sm 1.4.5.6", "pc-pc 1.4.5.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "fond de la cuvette non retiré": "ri.constante",
        "½ oublié": "er.demi",
        "carré oublié": "er.carre",
        "fond et bord confondus": "inattention",
        "référence mal lue": "ri.reference",
        "terme de l’équilibre oublié": "ri.reference",
        "signe de la variation": "inattention",
        "carré de la différence": "er.carre-difference",
        "énergie finale mal comprise": "ri.constante",
      },
    },
    "ri-saut": {
      capacites: ["pc-sm 1.4.5.4", "pc-pc 1.4.5.4", "pc-sm 1.4.5.5", "pc-pc 1.4.5.5"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "pesanteur oubliée": "ri.pesanteur",
        "vitesse de départ oubliée": "ri.depart",
        "équilibre pris pour le point le plus bas": "ri.methode",
        "racine oubliée": "inattention",
        "longueur à vide oubliée": "inattention",
        "taille oubliée": "inattention",
        "conclusion inversée": "inattention",
        "allongement oublié": "inattention",
      },
    },
    "ri-mesures": {
      capacites: ["pc-sm 1.4.4.7", "pc-pc 1.4.4.7", "pc-sm 1.4.4.11", "pc-pc 1.4.4.11"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "fraction retournée": "ri.inverse",
        "pente et période confondues": "inattention",
        "centimètres non convertis": "inattention",
        "grammes non convertis": "inattention",
        "racine oubliée": "osc.racine",
        "2π oublié": "osc.deux-pi",
        "sinus oublié": "ri.angle",
        "effet de g inversé": "inattention",
      },
    },
  },
};
