/**
 * Catalogue d'apprentissage de la leçon `oscillateur-elastique` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/oscillateur-elastique-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/oscillateur-elastique.js` (les libellés `erreur`,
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

const RAPPEL = ["pc-sm 1.4.4.5", "pc-pc 1.4.4.5", "pc-svt 1.4.3.5"];
const LIRE = ["pc-sm 1.4.4.6", "pc-pc 1.4.4.6", "pc-svt 1.4.3.6", "pc-sm 1.4.4.9", "pc-pc 1.4.4.9", "pc-svt 1.4.3.9"];
const EQ = ["pc-sm 1.4.4.7", "pc-pc 1.4.4.7", "pc-svt 1.4.3.7"];
const SOLUTION = ["pc-sm 1.4.4.7", "pc-pc 1.4.4.7", "pc-svt 1.4.3.7", "pc-sm 1.4.4.8", "pc-pc 1.4.4.8", "pc-svt 1.4.3.8"];
const T0 = ["pc-sm 1.4.4.10", "pc-pc 1.4.4.10", "pc-svt 1.4.3.10"];
const PERIODE = ["pc-sm 1.4.4.11", "pc-pc 1.4.4.11", "pc-svt 1.4.3.11"];
const DERIVER = ["pc-sm 1.4.4.8", "pc-pc 1.4.4.8", "pc-svt 1.4.3.8"];
const PHASE = ["pc-sm 1.4.4.9", "pc-pc 1.4.4.9", "pc-svt 1.4.3.9"];
const COURBE = ["pc-sm 1.4.4.6", "pc-pc 1.4.4.6", "pc-svt 1.4.3.6", "pc-sm 1.4.4.8", "pc-pc 1.4.4.8", "pc-svt 1.4.3.8"];
const REGIME = ["pc-sm 1.4.4.3", "pc-pc 1.4.4.3", "pc-svt 1.4.3.3"];
const TYPE = ["pc-sm 1.4.4.12", "pc-pc 1.4.4.12", "pc-svt 1.4.3.12"];
const FORCE = ["pc-sm 1.4.4.29", "pc-pc 1.4.4.29", "pc-svt 1.4.3.13"];
const AMORTI = ["pc-sm 1.4.4.30", "pc-pc 1.4.4.30", "pc-svt 1.4.3.14"];
const LIBRE = ["pc-sm 1.4.4.2", "pc-pc 1.4.4.2", "pc-svt 1.4.3.2", "pc-sm 1.4.4.3", "pc-pc 1.4.4.3", "pc-svt 1.4.3.3"];
const CALCUL = ["pc-sm 1.4.4.6", "pc-pc 1.4.4.6", "pc-svt 1.4.3.6", "pc-sm 1.4.4.8", "pc-pc 1.4.4.8", "pc-svt 1.4.3.8", "pc-sm 1.4.4.11", "pc-pc 1.4.4.11", "pc-svt 1.4.3.11"];

export const OSCILLATEUR_ELASTIQUE: CatalogueLecon = {
  lecon: "oscillateur-elastique",
  matiere: "physique",
  signature:
    "station-pari,sav-ressort,sens-rappel,milieu-pari,raideur-pari,lire-courbe,lire-periode,amplitude-pari,bilan,signe,ed,verif,t0,masse,trois-reglages,rappel,v-t,phase,vitesse-courbe,accel-courbe,lire-v,raideur,amorti-pari,regimes,types,excitateur,resonance-pari,resonance-amorti,svt19-geste,svt19-a,svt19-b,svt19-c,pc23,sm22,bac-redige,retour,fin",
  questions: {
    "station-pari": { capacites: [], juste: null, options: [{ t: "plus grande", e: "aucune" }, { t: "la même", e: "aucune" }, { t: "plus petite", e: "aucune" }] },
    "sav-ressort": { capacites: RAPPEL, juste: 0, options: [{ t: "1,0 N", e: "aucune" }, { t: "100 N", e: "inattention" }, { t: "4,0 N", e: "aucune" }] },
    "sens-rappel": { capacites: RAPPEL, juste: 0, options: [{ t: "dirigée vers la gauche", e: "aucune" }, { t: "dirigée vers la droite", e: "osc.signe-rappel" }, { t: "nulle à cet instant", e: "osc.force-nulle-immobile" }] },
    "milieu-pari": { capacites: [], juste: null, options: [{ t: "s’arrête en O", e: "aucune" }, { t: "dépasse O", e: "aucune" }, { t: "repart vers la droite", e: "aucune" }] },
    "raideur-pari": { capacites: [], juste: null, options: [{ t: "plus lentement", e: "aucune" }, { t: "plus vite", e: "aucune" }, { t: "au même rythme", e: "aucune" }] },
    "lire-courbe": { capacites: LIRE, juste: 0, options: [{ t: "5,0 cm", e: "aucune" }, { t: "10,0 cm", e: "osc.crete-a-creux" }, { t: "2,5 cm", e: "inattention" }] },
    "lire-periode": { capacites: LIRE, juste: 0, options: [{ t: "1,0 s", e: "aucune" }, { t: "0,5 s", e: "osc.demi-periode" }, { t: "2,0 s", e: "inattention" }] },
    "amplitude-pari": { capacites: [], juste: null, options: [{ t: "après l’autre", e: "aucune" }, { t: "en même temps", e: "aucune" }, { t: "avant l’autre", e: "aucune" }] },
    bilan: { capacites: EQ, juste: 0, options: [{ t: "F⃗ seule", e: "aucune" }, { t: "F⃗ et R⃗", e: "osc.verticales-sur-axe" }, { t: "F⃗ et P⃗", e: "osc.verticales-sur-axe" }] },
    signe: { capacites: EQ, juste: 0, options: [{ t: "Fx = −K·x", e: "aucune" }, { t: "Fx = K·x", e: "osc.signe-rappel" }, { t: "Fx = K·Xm", e: "osc.x-xm" }] },
    ed: { capacites: EQ, juste: 0, options: [{ t: "ẍ + (K/m)·x = 0", e: "aucune" }, { t: "ẍ − (K/m)·x = 0", e: "osc.signe-rappel" }, { t: "ẍ + (m/K)·x = 0", e: "osc.t0-inverse" }] },
    verif: { capacites: SOLUTION, juste: 0, options: [{ t: "−(2π/T0)²·x", e: "aucune" }, { t: "(2π/T0)²·x", e: "inattention" }, { t: "−(2π/T0)·x", e: "osc.facteur-derivation" }] },
    t0: { capacites: T0, juste: 0, options: [{ t: "2π·√(m/K)", e: "aucune" }, { t: "2π·√(K/m)", e: "osc.t0-inverse" }, { t: "√(K/m)/(2π)", e: "inattention" }] },
    masse: { capacites: PERIODE, juste: 0, options: [{ t: "deux fois plus grande", e: "aucune" }, { t: "quatre fois plus grande", e: "osc.racine" }, { t: "la même que l’autre", e: "osc.masse-sans-effet" }] },
    rappel: { capacites: PERIODE, juste: 0, options: [{ t: "1,3 s", e: "aucune" }, { t: "31 s", e: "osc.t0-inverse" }, { t: "0,20 s", e: "osc.deux-pi" }] },
    "v-t": { capacites: DERIVER, juste: 0, options: [{ t: "−(2π/T0)·Xm·sin(2πt/T0 + φ)", e: "aucune" }, { t: "(2π/T0)·Xm·sin(2πt/T0 + φ)", e: "inattention" }, { t: "−(T0/2π)·Xm·sin(2πt/T0 + φ)", e: "osc.facteur-derivation" }] },
    phase: { capacites: PHASE, juste: 0, options: [{ t: "−π/3", e: "aucune" }, { t: "+π/3", e: "osc.phase-sens" }, { t: "+π/6", e: "osc.phase-cosinus" }] },
    "vitesse-courbe": { capacites: COURBE, juste: 0, options: [{ t: "négative", e: "aucune" }, { t: "nulle", e: "osc.vitesse-hauteur" }, { t: "positive", e: "osc.vitesse-hauteur" }] },
    "accel-courbe": { capacites: COURBE, juste: 0, options: [{ t: "négative", e: "aucune" }, { t: "nulle", e: "osc.acceleration-extremite" }, { t: "positive", e: "osc.acceleration-signe" }] },
    "lire-v": { capacites: CALCUL, juste: 0, options: [{ t: "6,4 cm", e: "aucune" }, { t: "20,0 cm", e: "osc.hauteur-longueur" }, { t: "62,8 cm", e: "osc.facteur-derivation" }] },
    raideur: { capacites: PERIODE, juste: 0, options: [{ t: "32 N·m⁻¹", e: "aucune" }, { t: "2,5 N·m⁻¹", e: "osc.racine" }, { t: "32 000 N·m⁻¹", e: "inattention" }] },
    "amorti-pari": { capacites: [], juste: null, options: [{ t: "l’amplitude diminue, la durée re", e: "aucune" }, { t: "l’amplitude et la durée diminuen", e: "aucune" }, { t: "la durée diminue, l’amplitude re", e: "aucune" }] },
    regimes: { capacites: REGIME, juste: 0, options: [{ t: "revient sans osciller", e: "aucune" }, { t: "oscille en décroissant", e: "osc.regimes-confondus" }, { t: "garde son amplitude", e: "osc.regimes-confondus" }] },
    types: { capacites: TYPE, juste: 0, options: [{ t: "la courbe I", e: "aucune" }, { t: "la courbe II", e: "osc.enveloppe" }, { t: "les deux : l’amplitude diminue", e: "osc.enveloppe" }] },
    excitateur: { capacites: FORCE, juste: 0, options: [{ t: "autant qu’un tour de moteur", e: "aucune" }, { t: "autant que s’il était seul", e: "osc.periode-propre-forcee" }, { t: "une durée entre les deux", e: "osc.periode-propre-forcee" }] },
    "resonance-pari": { capacites: [], juste: null, options: [{ t: "0,2 s", e: "aucune" }, { t: "1,0 s", e: "aucune" }, { t: "5,0 s", e: "aucune" }] },
    "resonance-amorti": { capacites: AMORTI, juste: 0, options: [{ t: "plus basse et plus large", e: "aucune" }, { t: "plus haute et plus étroite", e: "osc.resonance-amortissement" }, { t: "aussi haute et plus large", e: "osc.resonance-amortissement" }] },
    "svt19-geste": { capacites: EQ, juste: 0, options: [{ t: "choisir le système et ses forces", e: "aucune" }, { t: "écrire x(t) avec un cosinus", e: "aucune" }, { t: "lire les valeurs sur la figure", e: "aucune" }] },
    "svt19-a": { capacites: DERIVER, juste: 0, options: [{ t: "−(4π²/T0²)·Xm·cos(2πt/T0)", e: "aucune" }, { t: "−(2π/T0)·Xm·sin(2πt/T0)", e: "osc.facteur-derivation" }, { t: "(4π²/T0²)·Xm·cos(2πt/T0)", e: "osc.acceleration-signe" }] },
    "svt19-b": { capacites: CALCUL, juste: 0, options: [{ t: "4 cm", e: "aucune" }, { t: "40 cm", e: "osc.hauteur-longueur" }, { t: "13 cm", e: "osc.facteur-derivation" }] },
    "svt19-c": { capacites: COURBE, juste: 0, options: [{ t: "ẍ est nulle", e: "aucune" }, { t: "ẍ est maximale", e: "osc.vitesse-hauteur" }, { t: "ẍ est minimale", e: "osc.vitesse-hauteur" }] },
    pc23: { capacites: PHASE, juste: 0, options: [{ t: "+π/3", e: "aucune" }, { t: "−π/3", e: "osc.phase-sens" }, { t: "+π/6", e: "osc.phase-cosinus" }] },
    sm22: { capacites: LIBRE, juste: 0, options: [{ t: "c : elles sont libres", e: "aucune" }, { t: "b : elles sont forcées", e: "osc.libres-forcees" }, { t: "d : elles sont apériodiques", e: "osc.regimes-confondus" }] },
    retour: { capacites: PERIODE, juste: 0, options: [{ t: "K·T0²/(4π²)", e: "aucune" }, { t: "4π²·T0²/K", e: "osc.t0-inverse" }, { t: "4π²·K/T0²", e: "osc.t0-inverse" }] },
  },
  gabarits: {
    "oe-periode": {
      capacites: ["pc-sm 1.4.4.11", "pc-pc 1.4.4.11", "pc-svt 1.4.3.11"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "durée totale prise pour T₀": "inattention",
        "fréquence et période confondues": "inattention",
        "carrés oubliés": "osc.racine",
        "grammes non convertis": "inattention",
        "2π oublié": "osc.deux-pi",
        "facteur du mauvais côté": "osc.t0-inverse",
        "fraction retournée": "osc.t0-inverse",
        "racine oubliée": "osc.racine",
      },
    },
    "oe-facteur": {
      capacites: ["pc-sm 1.4.4.11", "pc-pc 1.4.4.11", "pc-svt 1.4.3.11"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "plus raide, plus lent": "osc.raide-lent",
        "racine oubliée": "osc.racine",
        "plus d’écart, période plus courte": "osc.amplitude-periode",
        "la période suit l’amplitude": "osc.amplitude-periode",
        "sens inversé": "osc.t0-inverse",
      },
    },
    "oe-lire-x": {
      capacites: ["pc-sm 1.4.4.6", "pc-pc 1.4.4.6", "pc-svt 1.4.3.6", "pc-sm 1.4.4.9", "pc-pc 1.4.4.9", "pc-svt 1.4.3.9"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "crête à creux pris pour Xₘ": "osc.crete-a-creux",
        "demi-période prise pour T₀": "osc.demi-periode",
        "cosinus mal lu": "osc.phase-cosinus",
        "φ sans le sens du départ": "osc.phase-sens",
        "cm non convertis": "inattention",
        "2π oublié dans la vitesse": "osc.deux-pi",
        "carré de trop": "osc.facteur-derivation",
      },
    },
    "oe-ed": {
      capacites: ["pc-sm 1.4.4.7", "pc-pc 1.4.4.7", "pc-svt 1.4.3.7", "pc-sm 1.4.4.5", "pc-pc 1.4.4.5", "pc-svt 1.4.3.5", "pc-sm 1.4.4.10", "pc-pc 1.4.4.10", "pc-svt 1.4.3.10"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "P⃗ ou R⃗ gardé sur l’axe": "osc.verticales-sur-axe",
        "signe de la force de rappel": "osc.signe-rappel",
        "cm non convertis": "inattention",
        "m et K permutés": "osc.t0-inverse",
        "facteur 2π mal placé": "osc.deux-pi",
        "carré oublié": "osc.racine",
        "signe perdu dans l’équation": "osc.signe-rappel",
        "x confondu avec Xₘ": "osc.x-xm",
      },
    },
    "oe-lire-va": {
      capacites: ["pc-sm 1.4.4.6", "pc-pc 1.4.4.6", "pc-svt 1.4.3.6", "pc-sm 1.4.4.8", "pc-pc 1.4.4.8", "pc-svt 1.4.3.8", "pc-sm 1.4.4.11", "pc-pc 1.4.4.11", "pc-svt 1.4.3.11"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "demi-période prise pour T₀": "osc.demi-periode",
        "hauteur de la courbe prise pour Xₘ": "osc.hauteur-longueur",
        "facteur du mauvais côté": "osc.facteur-derivation",
        "2π oublié": "osc.deux-pi",
        "mètres au lieu de centimètres": "inattention",
        "grammes non convertis": "inattention",
        "carrés oubliés": "osc.racine",
        "vitesse mal reliée à la position": "osc.vitesse-hauteur",
        "un seul facteur 2π/T₀": "osc.facteur-derivation",
        "accélération maximale placée en O": "osc.acceleration-extremite",
        "accélération du signe de x": "osc.acceleration-signe",
      },
    },
    "oe-mesures": {
      capacites: ["pc-sm 1.4.4.11", "pc-pc 1.4.4.11", "pc-svt 1.4.3.11"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "durée totale prise pour T₀": "inattention",
        "carrés oubliés": "osc.racine",
        "grammes non convertis": "inattention",
        "2π oublié": "osc.deux-pi",
        "période proportionnelle à la masse": "osc.racine",
      },
    },
    "oe-amorti": {
      capacites: ["pc-sm 1.4.4.3", "pc-pc 1.4.4.3", "pc-svt 1.4.3.3", "pc-sm 1.4.4.4", "pc-pc 1.4.4.4", "pc-svt 1.4.3.4", "pc-sm 1.4.4.12", "pc-pc 1.4.4.12", "pc-svt 1.4.3.12"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "le frottement oublié": "osc.regimes-confondus",
        "régime apériodique mal reconnu": "osc.regimes-confondus",
        "demi-pseudo-période": "osc.demi-periode",
        "durée totale prise pour T": "inattention",
        "solide et fluide permutés": "osc.enveloppe",
        "la pseudo-période suit l’amplitude": "osc.amplitude-periode",
      },
    },
    "oe-resonance": {
      capacites: ["pc-sm 1.4.4.29", "pc-pc 1.4.4.29", "pc-svt 1.4.3.13", "pc-sm 1.4.4.30", "pc-pc 1.4.4.30", "pc-svt 1.4.3.14"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "excitateur et résonateur confondus": "osc.excitateur-resonateur",
        "le système garde sa période propre": "osc.periode-propre-forcee",
        "les deux périodes ajoutées": "osc.periode-propre-forcee",
        "un moteur rapide secoue plus": "osc.condition-resonance",
        "un moteur lent donne plus d’amplitude": "osc.condition-resonance",
        "l’amortissement sans effet sur la hauteur": "osc.resonance-amortissement",
        "l’amortissement agrandit la résonance": "osc.resonance-amortissement",
      },
    },
  },
};
