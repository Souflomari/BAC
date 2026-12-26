/**
 * Catalogue d'apprentissage de la leçon `rotation` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/rotation-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/rotation.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-12-24). Aucun de ces fichiers n'est modifié.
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

const ANGLE = ["pc-sm 1.4.3.1", "pc-pc 1.4.3.1"];
const ACCANG = ["pc-sm 1.4.3.2", "pc-pc 1.4.3.2"];
const POINT = ["pc-sm 1.4.3.3", "pc-pc 1.4.3.3"];
const RFD = ["pc-sm 1.4.3.4", "pc-pc 1.4.3.4"];
const INERTIE = ["pc-sm 1.4.3.4", "pc-pc 1.4.3.4", "pc-sm 1.4.3.5", "pc-pc 1.4.3.5"];
const VARIE = ["pc-sm 1.4.3.6", "pc-pc 1.4.3.6"];
const HORAIRE = ["pc-sm 1.4.3.2", "pc-pc 1.4.3.2", "pc-sm 1.4.3.6", "pc-pc 1.4.3.6"];
const DEUX = ["pc-sm 1.4.3.7", "pc-pc 1.4.3.7"];
const DEUXJ = ["pc-sm 1.4.3.5", "pc-pc 1.4.3.5", "pc-sm 1.4.3.7", "pc-pc 1.4.3.7"];
const AIR = ["pc-sm 1.4.3.4", "pc-pc 1.4.3.4", "pc-sm 1.4.3.7", "pc-pc 1.4.3.7"];
const LIEN = ["pc-sm 1.4.3.3", "pc-pc 1.4.3.3", "pc-sm 1.4.3.7", "pc-pc 1.4.3.7"];

export const ROTATION: CatalogueLecon = {
  lecon: "rotation",
  matiere: "physique",
  signature:
    "cylindres-pari,sav-moment,deux-points,theta-pp,acceleration,a-calc,ou-pousser,axe-pari,inertie-pari,rfd,rfd-calc,sans-moment,mruv,tours,rappel,tension-pari,deux-lois,lien,acc,deux-reglages,pc24-a,pc24-geste,pc24-b,sm24-a,sm24-b,sm24-c,sm22-a,sm22-b,sm22-c,pc11-a,pc11-b,bac-redige,retour,fin",
  questions: {
    "cylindres-pari": { capacites: [], juste: null, options: [{ t: "la charge du cylindre plein", e: "aucune" }, { t: "la charge du cylindre creux", e: "aucune" }, { t: "aucune, elles arrivent ensemble", e: "aucune" }] },
    "sav-moment": { capacites: RFD, juste: 0, options: [{ t: "2 N·m", e: "aucune" }, { t: "50 N·m", e: "rot.moment-quotient" }, { t: "10 N·m", e: "rot.bras" }] },
    "deux-points": { capacites: ANGLE, juste: 0, options: [{ t: "l’angle balayé", e: "aucune" }, { t: "la distance parcourue", e: "rot.omega-v" }, { t: "la vitesse en m·s⁻¹", e: "rot.omega-v" }] },
    "theta-pp": { capacites: ACCANG, juste: 0, options: [{ t: "2,0 rad·s⁻²", e: "aucune" }, { t: "3,3 rad·s⁻²", e: "rot.depart-oublie" }, { t: "0,50 rad·s⁻²", e: "rot.pente-inversee" }] },
    acceleration: { capacites: POINT, juste: 0, options: [{ t: "R·θ̇2", e: "aucune" }, { t: "θ̇2/R", e: "rot.composantes" }, { t: "R²·θ̇2", e: "rot.composantes" }] },
    "a-calc": { capacites: POINT, juste: 0, options: [{ t: "2,5 m·s⁻²", e: "aucune" }, { t: "0 m·s⁻²", e: "rot.uniforme-sans-a" }, { t: "0,50 m·s⁻²", e: "rot.composantes" }] },
    "ou-pousser": { capacites: [], juste: null, options: [{ t: "avec A", e: "aucune" }, { t: "avec B", e: "aucune" }, { t: "avec A ou B, autant", e: "aucune" }] },
    "axe-pari": { capacites: RFD, juste: 0, options: [{ t: "le fil seul", e: "aucune" }, { t: "le fil et le poids", e: "rot.force-axe" }, { t: "les trois forces", e: "rot.force-axe" }] },
    "inertie-pari": { capacites: [], juste: null, options: [{ t: "doubler les masses", e: "aucune" }, { t: "doubler les distances", e: "aucune" }, { t: "l’un ou l’autre, autant", e: "aucune" }] },
    rfd: { capacites: INERTIE, juste: 0, options: [{ t: "ΣMΔ = JΔ·θ̈", e: "aucune" }, { t: "ΣF = JΔ·θ̈", e: "rot.bras" }, { t: "ΣMΔ = m·θ̈", e: "rot.masse" }, { t: "ΣF = m·θ̈", e: "rot.bras" }] },
    "rfd-calc": { capacites: RFD, juste: 0, options: [{ t: "15 rad·s⁻²", e: "aucune" }, { t: "20 rad·s⁻²", e: "rot.resistant-oublie" }, { t: "25 rad·s⁻²", e: "rot.signe-moment" }] },
    "sans-moment": { capacites: VARIE, juste: 0, options: [{ t: "garde sa vitesse angulaire", e: "aucune" }, { t: "garde son accélération angulaire", e: "rot.moment-entretient" }, { t: "ralentit, puis s’arrête", e: "rot.moment-entretient" }] },
    mruv: { capacites: VARIE, juste: 0, options: [{ t: "½·θ̈·t² + θ̇0·t + θ0", e: "aucune" }, { t: "θ̈·t² + θ̇0·t + θ0", e: "rot.demi" }, { t: "θ̈·t + θ̇0", e: "rot.derivees" }] },
    tours: { capacites: VARIE, juste: 0, options: [{ t: "16", e: "aucune" }, { t: "100", e: "rot.tours-radians" }, { t: "32", e: "rot.demi" }] },
    rappel: { capacites: RFD, juste: 0, options: [{ t: "8,0 rad·s⁻²", e: "aucune" }, { t: "12 rad·s⁻²", e: "rot.resistant-oublie" }, { t: "0,13 rad·s⁻²", e: "rot.pente-inversee" }] },
    "tension-pari": { capacites: [], juste: null, options: [{ t: "égale au poids", e: "aucune" }, { t: "plus petite que le poids", e: "aucune" }, { t: "plus grande que le poids", e: "aucune" }] },
    "deux-lois": { capacites: DEUX, juste: 0, options: [{ t: "T·R = JΔ·θ̈", e: "aucune" }, { t: "m·g·R = JΔ·θ̈", e: "rot.tension-poids" }, { t: "(m·g − T)·R = JΔ·θ̈", e: "rot.tension-poids" }] },
    lien: { capacites: LIEN, juste: 0, options: [{ t: "a = R·θ̈", e: "aucune" }, { t: "a = θ̈", e: "rot.a-theta" }, { t: "a = θ̈/R", e: "rot.a-theta" }] },
    acc: { capacites: DEUX, juste: 0, options: [{ t: "m·g / (m + JΔ/R²)", e: "aucune" }, { t: "m·g / (m − JΔ/R²)", e: "rot.signe-moment" }, { t: "(m·g − JΔ/R²) / m", e: "inattention" }] },
    "pc24-a": { capacites: HORAIRE, juste: 0, options: [{ t: "40 rad·s⁻²", e: "aucune" }, { t: "20 rad·s⁻²", e: "rot.demi" }, { t: "40·t rad·s⁻²", e: "rot.derivees" }, { t: "20·t rad·s⁻²", e: "rot.derivees" }] },
    "pc24-geste": { capacites: DEUX, juste: 0, options: [{ t: "la tension du câble", e: "aucune" }, { t: "la masse du cylindre", e: "rot.masse" }, { t: "le poids de la charge", e: "rot.tension-poids" }] },
    "pc24-b": { capacites: DEUX, juste: 0, options: [{ t: "T − m·g·sin α = m·aG", e: "aucune" }, { t: "T + m·g·sin α = m·aG", e: "rot.signe-moment" }, { t: "T = m·aG", e: "rot.resistant-oublie" }] },
    "sm24-a": { capacites: HORAIRE, juste: 0, options: [{ t: "130 rad·s⁻¹", e: "aucune" }, { t: "120 rad·s⁻¹", e: "rot.depart-oublie" }, { t: "250 rad·s⁻¹", e: "rot.depart-oublie" }] },
    "sm24-b": { capacites: POINT, juste: 0, options: [{ t: "845 m·s⁻²", e: "aucune" }, { t: "6,5 m·s⁻²", e: "rot.composantes" }, { t: "2,0 m·s⁻²", e: "rot.composantes" }] },
    "sm24-c": { capacites: DEUX, juste: 0, options: [{ t: "0,80 N", e: "aucune" }, { t: "1,0 N", e: "rot.tension-poids" }, { t: "1,2 N", e: "rot.tension-grande" }] },
    "sm22-a": { capacites: VARIE, juste: 0, options: [{ t: "637", e: "aucune" }, { t: "4 000", e: "rot.tours-radians" }, { t: "1 273", e: "rot.demi" }] },
    "sm22-b": { capacites: AIR, juste: 0, options: [{ t: "(JΔ + m·R²)·θ̈", e: "aucune" }, { t: "JΔ·θ̈", e: "rot.charge-oubliee" }, { t: "(JΔ − m·R²)·θ̈", e: "rot.signe-moment" }] },
    "sm22-c": { capacites: AIR, juste: 0, options: [{ t: "m·g·R / k", e: "aucune" }, { t: "m·g·R / (JΔ + m·R²)", e: "rot.derivees" }, { t: "k / (JΔ + m·R²)", e: "rot.derivees" }] },
    "pc11-a": { capacites: DEUX, juste: 0, options: [{ t: "JΔ·a/r", e: "aucune" }, { t: "JΔ·a", e: "rot.a-theta" }, { t: "JΔ·a·r", e: "rot.a-theta" }] },
    "pc11-b": { capacites: DEUXJ, juste: 0, options: [{ t: "0,10 kg·m²", e: "aucune" }, { t: "2,2 kg·m²", e: "rot.demi" }, { t: "0,50 kg·m²", e: "rot.a-theta" }] },
    retour: { capacites: DEUX, juste: 0, options: [{ t: "3,3 m·s⁻²", e: "aucune" }, { t: "5,0 m·s⁻²", e: "inattention" }, { t: "10 m·s⁻²", e: "rot.poulie-sans-inertie" }] },
  },
  gabarits: {
    "rot-cinematique": {
      capacites: ["pc-sm 1.4.3.1", "pc-pc 1.4.3.1", "pc-sm 1.4.3.2", "pc-pc 1.4.3.2", "pc-sm 1.4.3.6", "pc-pc 1.4.3.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "½ mal compté": "rot.demi",
        "θ, θ̇ et θ̈ confondues": "rot.derivees",
        "radians comptés comme des tours": "rot.tours-radians",
        "vitesse de départ oubliée": "rot.depart-oublie",
      },
    },
    "rot-acceleration": {
      capacites: ["pc-sm 1.4.3.3", "pc-pc 1.4.3.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "cm non convertis": "inattention",
        "vitesse angulaire prise pour la vitesse": "rot.omega-v",
        "vitesse prise pour l’accélération": "rot.composantes",
        "a_T et a_N échangées": "rot.composantes",
        "rayon oublié": "rot.a-theta",
        "carré oublié": "rot.composantes",
        "carré sur le rayon": "rot.composantes",
        "même valeur en tout point": "rot.omega-v",
      },
    },
    "rot-moments": {
      capacites: ["pc-sm 1.4.3.4", "pc-pc 1.4.3.4", "pc-sm 1.4.3.5", "pc-pc 1.4.3.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "masselotte ou disque oublié": "rot.additivite",
        "carré de la distance oublié": "rot.carre-distance",
        "seule la masse compte": "rot.masse",
        "relation inversée": "rot.pente-inversee",
        "moment d’une force qui passe par l’axe": "rot.force-axe",
        "frottement oublié": "rot.resistant-oublie",
        "signe d’un moment": "rot.signe-moment",
        "cm non convertis": "inattention",
        "force prise pour un moment": "rot.bras",
        "unité de J_Δ": "rot.unite-j",
      },
    },
    "rot-frein": {
      capacites: ["pc-sm 1.4.3.4", "pc-pc 1.4.3.4", "pc-sm 1.4.3.6", "pc-pc 1.4.3.6"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "pente inversée": "rot.pente-inversee",
        "variation mal lue": "inattention",
        "signe d’un moment": "rot.signe-moment",
        "frottement oublié": "rot.resistant-oublie",
        "expérience mal conçue": "aucune",
        "½ mal compté": "rot.demi",
        "radians comptés comme des tours": "rot.tours-radians",
      },
    },
    "rot-charge": {
      capacites: ["pc-sm 1.4.3.6", "pc-pc 1.4.3.6", "pc-sm 1.4.3.7", "pc-pc 1.4.3.7"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "pente inversée": "rot.pente-inversee",
        "tension prise égale au poids": "rot.tension-poids",
        "signe dans la loi de la charge": "rot.tension-grande",
        "résultante prise pour la tension": "inattention",
        "a et θ̈ confondues": "rot.a-theta",
        "cm non convertis": "inattention",
        "R mal placé": "inattention",
        "départ non nul oublié": "rot.depart-oublie",
        "inertie du cylindre oubliée": "rot.poulie-sans-inertie",
        "inertie de la charge oubliée": "rot.charge-oubliee",
        "signe en regroupant": "rot.signe-moment",
        "½ mal compté": "rot.demi",
        "racine oubliée": "inattention",
      },
    },
    "rot-treuil": {
      capacites: ["pc-sm 1.4.3.7", "pc-pc 1.4.3.7"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "½ mal compté": "rot.demi",
        "signe dans la loi de la charge": "rot.signe-moment",
        "tension prise égale au poids": "rot.tension-poids",
        "inertie du cylindre oubliée": "rot.poulie-sans-inertie",
        "a et θ̈ confondues": "rot.a-theta",
        "inertie de la charge oubliée": "rot.charge-oubliee",
        "pente mal projetée": "inattention",
      },
    },
    "rot-air": {
      capacites: ["pc-sm 1.4.3.4", "pc-pc 1.4.3.4", "pc-sm 1.4.3.7", "pc-pc 1.4.3.7"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "inertie du cylindre oubliée": "rot.poulie-sans-inertie",
        "inertie de la charge oubliée": "rot.charge-oubliee",
        "signe en regroupant": "rot.signe-moment",
        "τ inversé": "inattention",
        "R mal placé": "inattention",
        "régime permanent mal posé": "rot.derivees",
        "tension prise égale au poids": "rot.tension-poids",
        "tension supposée plus grande que le poids": "rot.tension-grande",
      },
    },
  },
};
