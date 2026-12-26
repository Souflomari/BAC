/**
 * Catalogue d'apprentissage de la leçon `pendules` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/pendules-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/pendules.js` (les libellés `erreur`,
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

const COUPLE = ["pc-sm 1.4.4.13", "pc-pc 1.4.4.13"];
const EDTOR = ["pc-sm 1.4.4.14", "pc-pc 1.4.4.14"];
const T0TOR = ["pc-sm 1.4.4.17", "pc-pc 1.4.4.17", "pc-sm 1.4.4.18", "pc-pc 1.4.4.18"];
const PERTOR = ["pc-sm 1.4.4.18", "pc-pc 1.4.4.18"];
const PHASE = ["pc-sm 1.4.4.15", "pc-pc 1.4.4.15", "pc-sm 1.4.4.16", "pc-pc 1.4.4.16"];
const LIRETOR = ["pc-sm 1.4.4.15", "pc-pc 1.4.4.15", "pc-sm 1.4.4.19", "pc-pc 1.4.4.19"];
const TYPES = ["pc-sm 1.4.4.20", "pc-pc 1.4.4.20"];
const EDPES = ["pc-sm 1.4.4.21", "pc-pc 1.4.4.21"];
const HORPES = ["pc-sm 1.4.4.22", "pc-pc 1.4.4.22", "pc-sm 1.4.4.23", "pc-pc 1.4.4.23"];
const T0PES = ["pc-sm 1.4.4.24", "pc-pc 1.4.4.24", "pc-sm 1.4.4.25", "pc-pc 1.4.4.25"];
const PERPES = ["pc-sm 1.4.4.25", "pc-pc 1.4.4.25"];
const SYNC = ["pc-sm 1.4.4.27", "pc-pc 1.4.4.27"];
const SIMPLE = ["pc-sm 1.4.4.28", "pc-pc 1.4.4.28"];
const COMPOSE = ["pc-sm 1.4.4.31", "pc-pc 1.4.4.31"];
const LIRESIM = ["pc-sm 1.4.4.26", "pc-pc 1.4.4.26", "pc-sm 1.4.4.28", "pc-pc 1.4.4.28"];

export const PENDULES: CatalogueLecon = {
  lecon: "pendules",
  matiere: "physique",
  signature:
    "barre-pari,sav-equation,couple,unite-c,ed-torsion,t0-torsion,inertie,lire-theta,bras,ed-pesant,petit-angle,ed-petit,t0-pesant,grand-angle,barre-t0,masse-pari,simple,synchrone,rappel,trois-reglages,homogene,types,compose-pari,compose,spirale,pc13-a,pc13-b,pc13-c,pc14-a,pc14-b,pc25-a,pc25-b,pc25-c,sm12-a,sm12-b,bac-redige,retour,fin",
  questions: {
    "barre-pari": { capacites: [], juste: null, options: [{ t: "30 cm", e: "aucune" }, { t: "40 cm", e: "aucune" }, { t: "60 cm", e: "aucune" }] },
    "sav-equation": { capacites: PERTOR, juste: 0, options: [{ t: "0,63 s", e: "aucune" }, { t: "0,063 s", e: "pen.racine" }, { t: "63 s", e: "pen.inverse" }] },
    couple: { capacites: COUPLE, juste: 0, options: [{ t: "dans le sens négatif", e: "aucune" }, { t: "dans le sens positif", e: "pen.signe" }, { t: "dans aucun sens", e: "aucune" }] },
    "unite-c": { capacites: COUPLE, juste: 0, options: [{ t: "N·m·rad⁻¹", e: "aucune" }, { t: "N·m·rad", e: "pen.unite" }, { t: "N·m⁻¹", e: "pen.unite" }] },
    "ed-torsion": { capacites: EDTOR, juste: 0, options: [{ t: "θ̈ + (C/JΔ)·θ = 0", e: "aucune" }, { t: "θ̈ + (JΔ/C)·θ = 0", e: "pen.inverse" }, { t: "θ̈ − (C/JΔ)·θ = 0", e: "pen.signe" }] },
    "t0-torsion": { capacites: T0TOR, juste: 0, options: [{ t: "2π·√(JΔ/C)", e: "aucune" }, { t: "2π·√(C/JΔ)", e: "pen.inverse" }, { t: "2π·√(m/C)", e: "pen.translation" }] },
    inertie: { capacites: PERTOR, juste: 0, options: [{ t: "deux fois plus grande", e: "aucune" }, { t: "quatre fois plus grande", e: "pen.racine" }, { t: "deux fois plus petite", e: "pen.effet" }] },
    "lire-theta": { capacites: PHASE, juste: 0, options: [{ t: "−π/2", e: "aucune" }, { t: "+π/2", e: "pen.phase" }, { t: "0", e: "pen.phase" }] },
    bras: { capacites: EDPES, juste: 0, options: [{ t: "d·sin θ", e: "aucune" }, { t: "d", e: "pen.bras" }, { t: "d·cos θ", e: "pen.bras" }] },
    "ed-pesant": { capacites: EDPES, juste: 0, options: [{ t: "JΔ·θ̈ = −m·g·d·sin θ", e: "aucune" }, { t: "m·θ̈ = −m·g·sin θ", e: "pen.translation" }, { t: "JΔ·θ̈ = m·g·d·sin θ", e: "pen.signe" }] },
    "petit-angle": { capacites: [], juste: null, options: [{ t: "de moins de 1 %", e: "aucune" }, { t: "d’environ 10 %", e: "aucune" }, { t: "d’environ 19 %, comme à 1 rad", e: "aucune" }] },
    "ed-petit": { capacites: EDPES, juste: 0, options: [{ t: "θ̈ + (m·g·d/JΔ)·θ = 0", e: "aucune" }, { t: "θ̈ + (g/d)·θ = 0", e: "pen.tout-en-g" }, { t: "θ̈ + (JΔ/(m·g·d))·θ = 0", e: "pen.inverse" }] },
    "t0-pesant": { capacites: T0PES, juste: 0, options: [{ t: "2π·√(JΔ/(m·g·d))", e: "aucune" }, { t: "2π·√(d/g)", e: "pen.tout-en-g" }, { t: "2π·√(m·g·d/JΔ)", e: "pen.inverse" }] },
    "grand-angle": { capacites: PERPES, juste: 0, options: [{ t: "plus longue", e: "aucune" }, { t: "la même", e: "pen.petit-angle" }, { t: "plus courte", e: "pen.effet" }] },
    "barre-t0": { capacites: PERPES, juste: 0, options: [{ t: "2π·√(2ℓ/(3g))", e: "aucune" }, { t: "2π·√(ℓ/g)", e: "pen.longueur" }, { t: "2π·√(ℓ/(2g))", e: "pen.tout-en-g" }] },
    "masse-pari": { capacites: [], juste: null, options: [{ t: "plus vite", e: "aucune" }, { t: "plus lentement", e: "aucune" }, { t: "au même rythme", e: "aucune" }] },
    simple: { capacites: SIMPLE, juste: 0, options: [{ t: "2π·√(L/g)", e: "aucune" }, { t: "2π·√(g/L)", e: "pen.inverse" }, { t: "2π·√(1/g)", e: "inattention" }] },
    synchrone: { capacites: SYNC, juste: 0, options: [{ t: "JΔ/(m·d)", e: "aucune" }, { t: "m·d/JΔ", e: "pen.inverse" }, { t: "JΔ/(m·g·d)", e: "inattention" }] },
    rappel: { capacites: PERTOR, juste: 0, options: [{ t: "0,99 s", e: "aucune" }, { t: "40 s", e: "pen.inverse" }, { t: "0,16 s", e: "pen.deux-pi" }] },
    homogene: { capacites: SIMPLE, juste: 0, options: [{ t: "s⁻¹", e: "aucune" }, { t: "s", e: "pen.unite" }, { t: "m·s⁻¹", e: "pen.unite" }] },
    types: { capacites: TYPES, juste: 0, options: [{ t: "la courbe I", e: "aucune" }, { t: "la courbe II", e: "pen.types" }, { t: "les deux courbes", e: "pen.types" }] },
    "compose-pari": { capacites: [], juste: null, options: [{ t: "plus lentement", e: "aucune" }, { t: "au même rythme", e: "aucune" }, { t: "plus vite", e: "aucune" }] },
    compose: { capacites: COMPOSE, juste: 0, options: [{ t: "(T2 − T1)·R = JΔ·z̈/R", e: "aucune" }, { t: "(T1 − T2)·R = JΔ·z̈/R", e: "pen.signe" }, { t: "(T2 − T1)·R = m·z̈/R", e: "pen.translation" }] },
    spirale: { capacites: EDTOR, juste: 0, options: [{ t: "si C > m·g·L", e: "aucune" }, { t: "si C m·g·L", e: "pen.signe" }, { t: "si C > 0", e: "pen.deux-rappels" }] },
    "pc13-a": { capacites: EDPES, juste: 0, options: [{ t: "les moments du poids et de l’axe", e: "aucune" }, { t: "la formule de T0 pour un fil", e: "pen.longueur" }, { t: "la deuxième loi, ΣF⃗ = m·a⃗", e: "pen.translation" }] },
    "pc13-b": { capacites: HORPES, juste: 0, options: [{ t: "θm·cos(2πt/T0)", e: "aucune" }, { t: "θm·sin(2πt/T0)", e: "pen.phase" }, { t: "−θm·cos(2πt/T0)", e: "pen.phase" }] },
    "pc14-a": { capacites: LIRESIM, juste: 0, options: [{ t: "2 s", e: "aucune" }, { t: "1 s", e: "pen.demi-periode" }, { t: "4 s", e: "pen.demi-periode" }] },
    "pc25-a": { capacites: EDTOR, juste: 0, options: [{ t: "−C·θ = JΔ·θ̈", e: "aucune" }, { t: "C·θ = JΔ·θ̈", e: "pen.signe" }, { t: "−C·θ = m·θ̈", e: "pen.translation" }] },
    "pc25-b": { capacites: LIRETOR, juste: 0, options: [{ t: "0,16 rad", e: "aucune" }, { t: "0,25 rad", e: "pen.lecture-vitesse" }, { t: "0,39 rad", e: "pen.lecture-vitesse" }] },
    "sm12-a": { capacites: EDTOR, juste: 0, options: [{ t: "−(C1 + C2)·θ", e: "aucune" }, { t: "−(C1 − C2)·θ", e: "pen.deux-rappels" }, { t: "−C1·C2·θ", e: "inattention" }] },
    retour: { capacites: SYNC, juste: 0, options: [{ t: "53 cm", e: "aucune" }, { t: "40 cm", e: "aucune" }, { t: "60 cm", e: "pen.longueur" }] },
  },
  gabarits: {
    "pen-torsion": {
      capacites: ["pc-sm 1.4.4.13", "pc-pc 1.4.4.13", "pc-sm 1.4.4.17", "pc-pc 1.4.4.17", "pc-sm 1.4.4.18", "pc-pc 1.4.4.18"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "carré oublié": "pen.racine",
        "4π² oublié": "pen.deux-pi",
        "fraction retournée": "pen.inverse",
        "signe d’un moment": "pen.signe",
        "moment non proportionnel à l’angle": "aucune",
        "période liée à l’amplitude": "pen.amplitude",
        "effet inversé": "pen.effet",
        "racine oubliée": "pen.racine",
        "2π oublié": "pen.deux-pi",
        "période et fréquence confondues": "inattention",
      },
    },
    "pen-simple": {
      capacites: ["pc-sm 1.4.4.28", "pc-pc 1.4.4.28"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "durée totale prise pour la période": "pen.demi-periode",
        "fraction retournée": "pen.inverse",
        "carré oublié": "pen.racine",
        "4π² oublié": "pen.deux-pi",
        "période liée à la masse": "pen.masse",
        "période liée à l’amplitude": "pen.amplitude",
        "effet inversé": "pen.effet",
        "racine oubliée": "pen.racine",
        "2π oublié": "pen.deux-pi",
      },
    },
    "pen-mesures": {
      capacites: ["pc-sm 1.4.4.18", "pc-pc 1.4.4.18", "pc-sm 1.4.4.25", "pc-pc 1.4.4.25"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "carré oublié": "pen.racine",
        "durée totale prise pour la période": "pen.demi-periode",
        "4π² oublié": "pen.deux-pi",
        "fraction retournée": "pen.inverse",
        "effet inversé": "pen.effet",
        "grand angle traité comme un petit": "pen.petit-angle",
        "puissance de 10 oubliée": "inattention",
        "période liée à l’amplitude": "pen.amplitude",
      },
    },
    "pen-lire": {
      capacites: ["pc-sm 1.4.4.16", "pc-pc 1.4.4.16", "pc-sm 1.4.4.15", "pc-pc 1.4.4.15", "pc-sm 1.4.4.19", "pc-pc 1.4.4.19", "pc-sm 1.4.4.20", "pc-pc 1.4.4.20", "pc-sm 1.4.4.22", "pc-pc 1.4.4.22", "pc-sm 1.4.4.23", "pc-pc 1.4.4.23", "pc-sm 1.4.4.26", "pc-pc 1.4.4.26"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "demi-période prise pour la période": "pen.demi-periode",
        "vitesse maximale prise pour l’amplitude": "pen.lecture-vitesse",
        "fraction retournée": "pen.inverse",
        "2π oublié": "pen.deux-pi",
        "signe de la phase": "pen.phase",
        "carré oublié": "pen.racine",
        "4π² oublié": "pen.deux-pi",
        "amplitude crête à crête": "inattention",
        "racine oubliée": "pen.racine",
        "facteur oublié": "inattention",
        "type de frottement": "pen.types",
      },
    },
    "pen-synchrone": {
      capacites: ["pc-sm 1.4.4.25", "pc-pc 1.4.4.25", "pc-sm 1.4.4.27", "pc-pc 1.4.4.27"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "carré oublié": "inattention",
        "coefficient de J_Δ oublié": "inattention",
        "masse oubliée": "inattention",
        "toute la masse placée en G": "pen.tout-en-g",
        "fraction retournée": "pen.inverse",
        "2π oublié": "pen.deux-pi",
        "racine oubliée": "pen.racine",
        "g gardé en trop": "inattention",
        "période liée à la masse": "pen.masse",
        "effet inversé": "pen.effet",
        "dimension du corps prise pour L": "pen.longueur",
      },
    },
    "pen-spiral": {
      capacites: ["pc-sm 1.4.4.14", "pc-pc 1.4.4.14", "pc-sm 1.4.4.21", "pc-pc 1.4.4.21"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "rappel du poids oublié": "pen.deux-rappels",
        "signe d’un moment": "pen.signe",
        "longueur oubliée": "pen.bras",
        "racine oubliée": "pen.racine",
        "2π oublié": "pen.deux-pi",
        "fraction retournée": "pen.inverse",
        "dimension mal lue": "pen.unite",
      },
    },
    "pen-compose": {
      capacites: ["pc-sm 1.4.4.31", "pc-pc 1.4.4.31"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "raideur retournée": "inattention",
        "poids oublié": "inattention",
        "cm non convertis": "inattention",
        "R mal placé": "inattention",
        "signe en regroupant": "pen.signe",
        "inertie de la poulie oubliée": "pen.poulie",
        "2π oublié": "pen.deux-pi",
        "racine oubliée": "pen.racine",
        "fraction retournée": "pen.inverse",
        "effet inversé": "pen.effet",
      },
    },
    "pen-pesant-ed": {
      capacites: ["pc-sm 1.4.4.21", "pc-pc 1.4.4.21", "pc-sm 1.4.4.24", "pc-pc 1.4.4.24"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "bras de levier faux": "pen.bras",
        "grand angle traité comme un petit": "pen.petit-angle",
        "toute la masse placée en G": "pen.tout-en-g",
        "fraction retournée": "pen.inverse",
        "toute la masse placée au bout": "pen.longueur",
        "racine oubliée": "pen.racine",
        "2π oublié": "pen.deux-pi",
        "signe d’un moment": "pen.signe",
      },
    },
  },
};
