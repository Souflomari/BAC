/**
 * Catalogue d'apprentissage de la leçon `rlc-force` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/rlc-force-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/rlc-force.js` (les libellés `erreur`,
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

const PERIODE = ["pc-sm 1.3.3.5"];
const REGIMES = ["pc-sm 1.3.3.15", "pc-sm 1.3.3.16"];
const EFFICACE = ["pc-sm 1.3.3.18"];
const PHASE = ["pc-sm 1.3.3.17"];
const IMPEDANCE = ["pc-sm 1.3.3.18", "pc-sm 1.3.3.19"];
const RESONANCE = ["pc-sm 1.3.3.20"];
const RAPPEL = ["pc-sm 1.3.3.18", "pc-sm 1.3.3.20"];
const BANDE = ["pc-sm 1.3.3.22"];
const QUALITE = ["pc-sm 1.3.3.21"];
const QR = ["pc-sm 1.3.3.21", "pc-sm 1.3.3.22"];
const PINST = ["pc-sm 1.3.3.24"];
const PMOY = ["pc-sm 1.3.3.25"];
const FACTEUR = ["pc-sm 1.3.3.25", "pc-sm 1.3.3.26"];
const ZR = ["pc-sm 1.3.3.18", "pc-sm 1.3.3.25", "pc-sm 1.3.3.26"];
const DEMI = ["pc-sm 1.3.3.22", "pc-sm 1.3.3.25"];
const MONTAGE = ["pc-sm 1.3.3.22"];
const BAC_N0 = ["pc-sm 1.3.3.20"];
const BAC_N2 = ["pc-sm 1.3.3.21"];
const BAC_P = ["pc-sm 1.3.3.25"];
const COPIE_Z = ["pc-sm 1.3.3.18"];

export const RLC_FORCE: CatalogueLecon = {
  lecon: "rlc-force",
  matiere: "physique",
  signature:
    "sav-test,gbf-pari,lodge-pari,libre-force,efficace,decalage-pari,phase,impedance,i0-pari,phase-pari,balayage-pari,resonance,rappel,r-pari,aigu-pari,bande,facteur-q,q-r,curseurs,surtension-pari,p-inst,p-moy,facteur-puissance,z-r,demi-puissance,montage,retour,bac,bac-ed,bac2-n0,bac2-n2,bac2-p,q1,q2,q3,fin",
  questions: {
    "sav-test": { capacites: PERIODE, juste: 0, options: [{ t: "6,3 ms", e: "aucune" }, { t: "628 s", e: "rlc.t0-lc" }, { t: "6,3 s", e: "inattention" }] },
    "gbf-pari": { capacites: [], juste: null, options: [{ t: "à 159 Hz", e: "aucune" }, { t: "à 50 Hz", e: "aucune" }, { t: "à 50 Hz et à 159 Hz mêlés", e: "aucune" }] },
    "lodge-pari": { capacites: [], juste: null, options: [{ t: "pour toutes les positions du cur", e: "aucune" }, { t: "pour une seule position du curse", e: "aucune" }, { t: "d’autant plus que le curseur va", e: "aucune" }] },
    "libre-force": { capacites: REGIMES, juste: 0, options: [{ t: "à sa fréquence propre N0", e: "aucune" }, { t: "à une fréquence que le générateu", e: "rlcf.entretien-regime-force" }, { t: "à une fréquence fixée par k", e: "rlcf.entretien-regime-force" }] },
    efficace: { capacites: EFFICACE, juste: 0, options: [{ t: "2,0 V", e: "aucune" }, { t: "2,8 V", e: "rlcf.efficace-maximum" }, { t: "1,4 V", e: "rlcf.efficace-maximum" }] },
    "decalage-pari": { capacites: [], juste: null, options: [{ t: "au même instant", e: "aucune" }, { t: "à une demi-période d’écart", e: "aucune" }, { t: "à moins d’une demi-période d’éca", e: "aucune" }] },
    phase: { capacites: PHASE, juste: 0, options: [{ t: "3π/8 rad", e: "aucune" }, { t: "5π/4 rad", e: "rlcf.tau-constante-temps" }, { t: "3/16 rad", e: "rlcf.deux-pi-oublie" }] },
    impedance: { capacites: IMPEDANCE, juste: 0, options: [{ t: "53 Ω", e: "aucune" }, { t: "20 Ω", e: "rlcf.z-egale-rt" }, { t: "74 Ω", e: "rlcf.max-efficace-meles" }] },
    "i0-pari": { capacites: [], juste: null, options: [{ t: "grandit sans limite", e: "aucune" }, { t: "grandit, puis se stabilise", e: "aucune" }, { t: "grandit, puis s’éteint", e: "aucune" }] },
    "phase-pari": { capacites: [], juste: null, options: [{ t: "s’annule", e: "aucune" }, { t: "vaut un quart de période", e: "aucune" }, { t: "est le plus grand", e: "aucune" }] },
    "balayage-pari": { capacites: [], juste: null, options: [{ t: "continue d’augmenter", e: "aucune" }, { t: "diminue", e: "aucune" }, { t: "reste égale à I0", e: "aucune" }] },
    resonance: { capacites: RESONANCE, juste: 0, options: [{ t: "80 Hz", e: "aucune" }, { t: "40 Hz", e: "rlcf.n0-mal-formee" }, { t: "318 Hz", e: "rlcf.n0-mal-formee" }] },
    rappel: { capacites: RAPPEL, juste: 0, options: [{ t: "20 Ω", e: "aucune" }, { t: "53 Ω", e: "rlcf.z-independante-n" }, { t: "0 Ω", e: "rlcf.intensite-infinie" }] },
    "r-pari": { capacites: [], juste: null, options: [{ t: "à N0", e: "aucune" }, { t: "à une fréquence plus basse", e: "aucune" }, { t: "à une fréquence plus haute", e: "aucune" }] },
    "aigu-pari": { capacites: [], juste: null, options: [{ t: "plus étroite", e: "aucune" }, { t: "aussi étroite", e: "aucune" }, { t: "plus large", e: "aucune" }] },
    bande: { capacites: BANDE, juste: 0, options: [{ t: "32 Hz", e: "aucune" }, { t: "55 Hz", e: "rlcf.bande-i0-sur-2" }, { t: "17 Hz", e: "rlcf.demi-bande" }] },
    "facteur-q": { capacites: QUALITE, juste: 0, options: [{ t: "5,0", e: "aucune" }, { t: "0,20", e: "rlcf.q-inverse" }, { t: "31", e: "rlcf.deux-pi-q" }] },
    "q-r": { capacites: QR, juste: 0, options: [{ t: "2,0", e: "aucune" }, { t: "5,0", e: "rlcf.q-independant-r" }, { t: "0,50", e: "rlcf.q-inverse" }] },
    "surtension-pari": { capacites: [], juste: null, options: [{ t: "inférieure à 2,0 V", e: "aucune" }, { t: "égale à 2,0 V", e: "aucune" }, { t: "supérieure à 2,0 V", e: "aucune" }] },
    "p-inst": { capacites: PINST, juste: 0, options: [{ t: "p(t) = u(t)·i(t)", e: "aucune" }, { t: "p(t) = (R + r)·i(t)2", e: "rlcf.p-instantanee-joule" }, { t: "p(t) = U·I", e: "rlcf.cos-phi-oublie" }] },
    "p-moy": { capacites: PMOY, juste: 0, options: [{ t: "U·I·cos φ + U·I·cos(4πN·t + φ)", e: "aucune" }, { t: "2U·I·cos φ + 2U·I·cos(4πN·t + φ)", e: "rlcf.demi-oublie" }, { t: "U·I + U·I·cos(4πN·t + φ)", e: "rlcf.cos-phi-oublie" }] },
    "facteur-puissance": { capacites: FACTEUR, juste: 0, options: [{ t: "29 mW", e: "aucune" }, { t: "76 mW", e: "rlcf.cos-phi-oublie" }, { t: "−3,4 mW", e: "rlcf.degres-radians" }] },
    "z-r": { capacites: ZR, juste: 0, options: [{ t: "(R + r)·I2", e: "aucune" }, { t: "R·I2", e: "rl.r-oubliee" }, { t: "0", e: "rlcf.intensite-infinie" }] },
    "demi-puissance": { capacites: DEMI, juste: 0, options: [{ t: "0,10 W", e: "aucune" }, { t: "0,14 W", e: "rlcf.demi-puissance-mal-appliquee" }, { t: "0,050 W", e: "rlcf.bande-i0-sur-2" }] },
    montage: { capacites: MONTAGE, juste: 0, options: [{ t: "je ramène U à sa valeur de dépar", e: "aucune" }, { t: "je garde le bouton du GBF au mêm", e: "rlcf.u-gbf-derive" }, { t: "je lis I et je note U = 2,0 V", e: "rlcf.u-gbf-derive" }] },
    bac: { capacites: BAC_N0, juste: 0, options: [{ t: "les valeurs de L et de C", e: "aucune" }, { t: "les valeurs de L, de C et de R +", e: "rlcf.n0-depend-r" }, { t: "la position du sommet du documen", e: "rlcf.calculer-lu" }] },
    "bac2-n0": { capacites: BAC_N0, juste: 0, options: [{ t: "9,2 kHz", e: "aucune" }, { t: "4,6 kHz", e: "rlcf.n0-depend-r" }, { t: "18 kHz", e: "rlcf.n0-depend-r" }] },
    "bac2-n2": { capacites: BAC_N2, juste: 0, options: [{ t: "10,0 kHz", e: "aucune" }, { t: "1,6 kHz", e: "rlcf.n2-pris-pour-dn" }, { t: "10,8 kHz", e: "rlcf.n2-pris-pour-dn" }] },
    "bac2-p": { capacites: BAC_P, juste: 0, options: [{ t: "1,0 W", e: "aucune" }, { t: "2,0 W", e: "rlcf.max-efficace-meles" }, { t: "0,71 W", e: "rlcf.cos-phi-racine2" }] },
    q1: { capacites: BANDE, juste: 0, options: [{ t: "la droite : I0/√2 = 57 mA, pas I", e: "aucune" }, { t: "la lecture : ΔN va de N0 à N2", e: "rlcf.demi-bande" }, { t: "aucune : −3 dB, c’est la moitié", e: "rlcf.bande-i0-sur-2" }] },
    q2: { capacites: RAPPEL, juste: 0, options: [{ t: "R et r restent : Z0 = R + r", e: "aucune" }, { t: "il reste R seule : Z0 = R", e: "rl.r-oubliee" }, { t: "aucune : rien ne limite le coura", e: "rlcf.intensite-infinie" }] },
    q3: { capacites: COPIE_Z, juste: 0, options: [{ t: "aucune : les deux valeurs sont e", e: "aucune" }, { t: "une erreur : il faut Um au numér", e: "rlcf.max-efficace-meles" }, { t: "une erreur : Z est toujours égal", e: "rlcf.z-egale-rt" }] },
  },
  gabarits: {
    "force-n0": {
      capacites: ["pc-sm 1.3.3.20"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "préfixe non converti": "inattention",
        "π² oublié": "inattention",
        "N₀ croissante avec L": "rlcf.n0-mal-formee",
        "N₀ ne dépend pas de L": "rlcf.n0-mal-formee",
        "N₀ prise proportionnelle à 1/L": "rlcf.n0-mal-formee",
        "ω₀ pris pour N₀": "rlcf.deux-pi-q",
        "√(L/C) pris pour √(LC)": "rlc.t0-lc",
        "N₀ prise proportionnelle à 1/(LC)": "rlcf.n0-mal-formee",
        "N₀ calculée avec R": "rlcf.n0-depend-r",
      },
    },
    "force-phase": {
      capacites: ["pc-sm 1.3.3.17"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "période lue sur une demi-période": "inattention",
        "période non convertie": "inattention",
        "2π oublié": "rlcf.deux-pi-oublie",
        "τ/T inversé": "aucune",
        "constante de temps prise pour le décalage horaire": "rlcf.tau-constante-temps",
        "décalage ignoré": "aucune",
        "avance et retard confondus": "aucune",
      },
    },
    "force-impedance": {
      capacites: ["pc-sm 1.3.3.18", "pc-sm 1.3.3.19"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "valeurs maximale et efficace mêlées": "rlcf.max-efficace-meles",
        "Z = R + r hors résonance": "rlcf.z-egale-rt",
        "unité de l’impédance": "aucune",
        "impédance nulle à la résonance": "rlcf.intensite-infinie",
        "résistance de la bobine oubliée": "rl.r-oubliee",
        "Z hors résonance reprise à la résonance": "rlcf.z-independante-n",
        "tension donnée pour l’impédance": "aucune",
      },
    },
    "force-resonance": {
      capacites: ["pc-sm 1.3.3.15", "pc-sm 1.3.3.16", "pc-sm 1.3.3.20", "pc-sm 1.3.3.23"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "les deux fréquences mêlées": "rlcf.freq-propre-courant",
        "fréquence propre prise pour celle du courant": "rlcf.freq-propre-courant",
        "excitateur et résonateur échangés": "aucune",
        "N₀ prise pour dépendante de R": "rlcf.n0-depend-r",
        "opposition de phase à la résonance": "aucune",
        "u et i en quadrature à la résonance": "rlcf.quadrature-resonance",
        "intensité infinie à la résonance": "rlcf.intensite-infinie",
        "intensité nulle à la résonance": "aucune",
        "surtension prise pour une erreur de mesure": "aucune",
        "tensions efficaces additionnées": "rlcf.tensions-additionnees",
      },
    },
    "force-bande": {
      capacites: ["pc-sm 1.3.3.20", "pc-sm 1.3.3.21", "pc-sm 1.3.3.22"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "I₀ lue au mauvais endroit": "inattention",
        "bande lue à I₀/2": "rlcf.bande-i0-sur-2",
        "demi-bande prise pour ΔN": "rlcf.demi-bande",
        "Q = ΔN/N₀": "rlcf.q-inverse",
        "résistance forte prise pour une résonance aiguë": "rlcf.r-grande-aigue",
        "Q prise indépendante de R": "rlcf.q-independant-r",
      },
    },
    "force-puissance": {
      capacites: ["pc-sm 1.3.3.24", "pc-sm 1.3.3.25", "pc-sm 1.3.3.26"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "puissance moyenne prise pour nulle": "aucune",
        "½ du produit des cosinus oublié": "rlcf.demi-oublie",
        "valeurs maximales mêlées": "rlcf.max-efficace-meles",
        "cos φ = 1/√2 pris à la résonance": "rlcf.cos-phi-racine2",
        "cos φ oublié": "rlcf.cos-phi-oublie",
        "p(t) prise égale à U·I": "rlcf.cos-phi-oublie",
        "p(t) prise égale à (R + r)·i²": "rlcf.p-instantanee-joule",
        "degrés et radians confondus": "rlcf.degres-radians",
        "intensité d’une autre fréquence reprise": "aucune",
      },
    },
    "force-probleme": {
      capacites: ["pc-sm 1.3.3.18", "pc-sm 1.3.3.20", "pc-sm 1.3.3.21", "pc-sm 1.3.3.22", "pc-sm 1.3.3.25"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "√(L/C) pris pour √(LC)": "rlc.t0-lc",
        "Z = R + r lue hors résonance": "rlcf.z-egale-rt",
        "valeurs maximales mêlées": "rlcf.max-efficace-meles",
        "bande lue à I₀/2": "rlcf.bande-i0-sur-2",
        "Q = ΔN/N₀": "rlcf.q-inverse",
        "N₂ prise égale à ΔN": "rlcf.n2-pris-pour-dn",
        "N₀ prise pour N₁": "rlcf.n2-pris-pour-dn",
        "cos φ = 1/√2 pris à la résonance": "rlcf.cos-phi-racine2",
      },
    },
    "force-bobine": {
      capacites: ["pc-sm 1.3.3.17", "pc-sm 1.3.3.18", "pc-sm 1.3.3.20", "pc-sm 1.3.3.21"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "préfixe non converti": "inattention",
        "π² oublié": "inattention",
        "résistance de la bobine oubliée": "rl.r-oubliee",
        "I₀ lue au mauvais endroit": "inattention",
        "déphasage maximal à la résonance": "rlcf.quadrature-resonance",
        "u et i en quadrature à la résonance": "rlcf.quadrature-resonance",
        "Q = ΔN/N₀": "rlcf.q-inverse",
        "Q prise indépendante de R": "rlcf.q-independant-r",
        "résistance forte prise pour une résonance aiguë": "rlcf.r-grande-aigue",
      },
    },
  },
};
