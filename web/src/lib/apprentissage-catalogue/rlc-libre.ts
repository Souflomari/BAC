/**
 * Catalogue d'apprentissage de la leçon `rlc-libre` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/rlc-libre-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/rlc-libre.js` (les libellés `erreur`,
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

const REGIMES = ["pc-pc 1.3.3.1", "pc-sm 1.3.3.1", "pc-svt 1.3.3.1"];
const COURBES = ["pc-pc 1.3.3.2", "pc-sm 1.3.3.2", "pc-svt 1.3.3.2"];
const EDLC = ["pc-pc 1.3.3.3", "pc-sm 1.3.3.3", "pc-svt 1.3.3.3"];
const IT = ["pc-pc 1.3.3.4", "pc-sm 1.3.3.4", "pc-svt 1.3.3.4"];
const PERIODE = ["pc-pc 1.3.3.5", "pc-sm 1.3.3.5", "pc-svt 1.3.3.5"];
const ENERGREG = ["pc-pc 1.3.3.6", "pc-sm 1.3.3.6", "pc-svt 1.3.3.6"];
const DIAGR = ["pc-pc 1.3.3.7", "pc-sm 1.3.3.7", "pc-svt 1.3.3.7"];
const ETOT = ["pc-pc 1.3.3.8", "pc-sm 1.3.3.8", "pc-svt 1.3.3.8"];
const EDAMORT = ["pc-pc 1.3.3.9", "pc-sm 1.3.3.9", "pc-svt 1.3.3.9"];
const ENTRETIEN = ["pc-pc 1.3.3.10", "pc-sm 1.3.3.10", "pc-svt 1.3.3.10"];
const ENTRETIEN_ED = ["pc-pc 1.3.3.11", "pc-sm 1.3.3.11", "pc-svt 1.3.3.11"];
const DOCS = ["pc-pc 1.3.3.12", "pc-sm 1.3.3.12", "pc-svt 1.3.3.12"];
const OSC = ["pc-pc 1.3.3.13", "pc-sm 1.3.3.13", "pc-svt 1.3.3.13", "pc-pc 1.3.3.14", "pc-sm 1.3.3.14", "pc-svt 1.3.3.14"];

export const RLC_LIBRE: CatalogueLecon = {
  lecon: "rlc-libre",
  matiere: "physique",
  signature:
    "decharge-pari,savary,sav-test,quart,energie-quart,demi,isochrone,ed-maille,verif,t0-calc,phase,i-t,rappel,periode-energie,amorti-pari,pseudo-pari,regimes,ed-amortie,escalier-pari,dEdt,joule-calc,entretien-pari,entretien-ed,oscillo,retour-savary,bac,bac-ed,bac-C,bac-Em,bac-2a,bac-2b,bac-2c,bac-redige,q1,q2,fin",
  questions: {
    "decharge-pari": { capacites: [], juste: null, options: [{ t: "uC descend vers 0 et s’y arrête", e: "aucune" }, { t: "uC passe par 0 et devient négati", e: "aucune" }, { t: "uC reste à 6,0 V sans bouger", e: "aucune" }] },
    savary: { capacites: [], juste: null, options: [{ t: "deux décharges distinctes, une d", e: "aucune" }, { t: "le courant de la décharge a chan", e: "aucune" }, { t: "les aiguilles étaient aimantées", e: "aucune" }] },
    "sav-test": { capacites: [], juste: 0, options: [{ t: "égale à zéro", e: "aucune" }, { t: "égale à L·Imax", e: "rl.li-ldidt" }, { t: "égale à −L·Imax", e: "rl.li-ldidt" }] },
    quart: { capacites: [], juste: null, options: [{ t: "est nul : plus rien ne pousse le", e: "aucune" }, { t: "est le plus fort depuis le dépar", e: "aucune" }, { t: "change de sens, en même temps qu", e: "aucune" }] },
    "energie-quart": { capacites: ETOT, juste: 0, options: [{ t: "180 µJ", e: "aucune" }, { t: "90 µJ", e: "rlc.energie-perdue" }, { t: "0 µJ", e: "rlc.energie-perdue" }] },
    demi: { capacites: COURBES, juste: 0, options: [{ t: "−6,0 V", e: "aucune" }, { t: "+6,0 V", e: "rlc.courant-u-confondus" }, { t: "0,0 V", e: "rlc.courant-u-confondus" }] },
    isochrone: { capacites: [], juste: null, options: [{ t: "plus lentement : il y a deux foi", e: "aucune" }, { t: "au même instant : la charge de d", e: "aucune" }, { t: "plus vite : la tension pousse pl", e: "aucune" }] },
    "ed-maille": { capacites: EDLC, juste: 0, options: [{ t: "d2uC/dt2 + (1/(LC))·uC = 0", e: "aucune" }, { t: "d2uC/dt2 − (1/(LC))·uC = 0", e: "inattention" }, { t: "duC/dt + (1/(LC))·uC = 0", e: "rlc.rc-descente" }] },
    verif: { capacites: EDLC, juste: 0, options: [{ t: "−(2π/T0)2·uC", e: "aucune" }, { t: "+(2π/T0)2·uC", e: "inattention" }, { t: "−(2π/T0)·uC", e: "inattention" }] },
    "t0-calc": { capacites: PERIODE, juste: 0, options: [{ t: "6,3 × 10−3 s", e: "aucune" }, { t: "6,3 × 102 s", e: "rlc.t0-lc" }, { t: "6,3 s", e: "inattention" }] },
    phase: { capacites: IT, juste: 0, options: [{ t: "U0 = 6,0 V et φ = 0", e: "aucune" }, { t: "U0 = 6,0 V et φ = π/2", e: "aucune" }, { t: "U0 = 12 V et φ = 0", e: "inattention" }] },
    "i-t": { capacites: IT, juste: 0, options: [{ t: "−(2π/T0)·C·U0·sin(2πt/T0)", e: "aucune" }, { t: "+(2π/T0)·C·U0·sin(2πt/T0)", e: "inattention" }, { t: "−C·U0·sin(2πt/T0)", e: "inattention" }] },
    rappel: { capacites: DIAGR, juste: 0, options: [{ t: "0 µJ", e: "aucune" }, { t: "180 µJ", e: "rlc.maxima-ensemble" }, { t: "90 µJ", e: "aucune" }] },
    "periode-energie": { capacites: DIAGR, juste: 0, options: [{ t: "T0/2, soit 3,1 ms", e: "aucune" }, { t: "T0, soit 6,3 ms", e: "rlc.periode-energie" }, { t: "T0/4, soit 1,6 ms", e: "aucune" }] },
    "amorti-pari": { capacites: [], juste: null, options: [{ t: "la même sinusoïde, d’amplitude c", e: "aucune" }, { t: "des oscillations dont l’amplitud", e: "aucune" }, { t: "des oscillations dont l’amplitud", e: "aucune" }] },
    "pseudo-pari": { capacites: [], juste: null, options: [{ t: "voisine de T0 : R freine l’ampli", e: "aucune" }, { t: "nettement plus longue : R freine", e: "aucune" }, { t: "plus courte : plus R est grande,", e: "aucune" }] },
    "ed-amortie": { capacites: EDAMORT, juste: 0, options: [{ t: "d2uC/dt2 + ((R + r)/L)·duC/dt +", e: "aucune" }, { t: "d2uC/dt2 + (R/L)·duC/dt + uC/(LC", e: "rl.r-oubliee" }, { t: "d2uC/dt2 + (R + r)·C·duC/dt + uC", e: "aucune" }] },
    "escalier-pari": { capacites: [], juste: null, options: [{ t: "uC est extrémale", e: "aucune" }, { t: "|i| est maximal", e: "aucune" }, { t: "tout le temps, au même rythme", e: "aucune" }] },
    dEdt: { capacites: ETOT, juste: 0, options: [{ t: "−(R + r)·i2", e: "aucune" }, { t: "−R·i2", e: "rl.r-oubliee" }, { t: "−(R + r)·i", e: "aucune" }] },
    "joule-calc": { capacites: ETOT, juste: 0, options: [{ t: "1,3 × 10−4 J", e: "aucune" }, { t: "3,9 × 10−5 J", e: "rlc.energie-ecart-tensions" }, { t: "2,6 × 10−4 J", e: "inattention" }] },
    "entretien-pari": { capacites: [], juste: null, options: [{ t: "imposer au circuit sa propre fré", e: "aucune" }, { t: "rendre à chaque instant l’énergi", e: "aucune" }, { t: "charger le condensateur plus for", e: "aucune" }] },
    "entretien-ed": { capacites: ENTRETIEN_ED, juste: 0, options: [{ t: "(R + r − k)/L", e: "aucune" }, { t: "(R + r + k)/L", e: "inattention" }, { t: "(R + r)/L", e: "aucune" }] },
    oscillo: { capacites: OSC, juste: 0, options: [{ t: "du conducteur ohmique", e: "aucune" }, { t: "de la bobine", e: "aucune" }, { t: "du condensateur", e: "aucune" }] },
    bac: { capacites: EDLC, juste: 0, options: [{ t: "écrire la maille avec les flèche", e: "aucune" }, { t: "écrire uC = U0·cos(2πt/T0) et la", e: "aucune" }, { t: "lire T0 sur la courbe de la figu", e: "aucune" }] },
    "bac-C": { capacites: PERIODE, juste: 0, options: [{ t: "1,0 × 10−7 F", e: "aucune" }, { t: "2,5 × 10−8 F", e: "inattention" }, { t: "6,3 × 10−9 F", e: "inattention" }] },
    "bac-Em": { capacites: ETOT, juste: 0, options: [{ t: "1,7 × 10−6 J", e: "aucune" }, { t: "3,3 × 10−6 J", e: "aucune" }, { t: "5,0 × 10−6 J", e: "aucune" }] },
    "bac-2a": { capacites: DOCS, juste: 0, options: [{ t: "2,8 × 10−4 s", e: "aucune" }, { t: "7,0 × 10−5 s", e: "inattention" }, { t: "1,4 × 10−4 s", e: "inattention" }] },
    "bac-2b": { capacites: EDAMORT, juste: 0, options: [{ t: "uC + L·di/dt = −r·i", e: "aucune" }, { t: "uC + L·di/dt = 0", e: "rl.r-oubliee" }, { t: "uC + L·di/dt = r·i", e: "inattention" }] },
    "bac-2c": { capacites: ETOT, juste: 0, options: [{ t: "½·C0·U02 − ½·C0·uA2", e: "aucune" }, { t: "½·C0·(U0 − uA)2", e: "rlc.energie-ecart-tensions" }, { t: "½·C0·U02 − ½·C0·uA2 − ½·L·Im2", e: "aucune" }] },
    q1: { capacites: PERIODE, juste: 0, options: [{ t: "R n’est pas dans T0 : T0 = 2π√(L", e: "aucune" }, { t: "il fallait 2π√(L/C)", e: "rlc.t0-lc" }, { t: "aucune erreur : R freine, donc e", e: "rlc.t0-depend-r" }] },
    q2: { capacites: ETOT, juste: 0, options: [{ t: "il fallait l’écart des carrés de", e: "aucune" }, { t: "aucune erreur : l’énergie suit l", e: "rlc.energie-ecart-tensions" }, { t: "il manque ½·L·i2 aux deux maxima", e: "aucune" }] },
  },
  gabarits: {
    "rlc-periode": {
      capacites: ["pc-pc 1.3.3.5", "pc-sm 1.3.3.5", "pc-svt 1.3.3.5", "pc-pc 1.3.3.12", "pc-sm 1.3.3.12", "pc-svt 1.3.3.12"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "√(L/C) pris pour √(LC)": "rlc.t0-lc",
        "T₀ formée comme τ = RC": "aucune",
        "préfixe non converti": "inattention",
        "étalon de l’axe pris pour la période": "inattention",
      },
    },
    "rlc-montage": {
      capacites: ["pc-pc 1.3.3.1", "pc-sm 1.3.3.1", "pc-svt 1.3.3.1", "pc-pc 1.3.3.2", "pc-sm 1.3.3.2", "pc-svt 1.3.3.2", "pc-pc 1.3.3.12", "pc-sm 1.3.3.12", "pc-svt 1.3.3.12", "pc-pc 1.3.3.13", "pc-sm 1.3.3.13", "pc-svt 1.3.3.13", "pc-pc 1.3.3.14", "pc-sm 1.3.3.14", "pc-svt 1.3.3.14"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "montage sans deuxième position de K": "aucune",
        "condensateur en parallèle de la bobine": "aucune",
        "u_C comme en RC : une seule descente": "rlc.rc-descente",
        "amortissement non reconnu": "aucune",
        "u_L ou u_C prise pour l’image de i": "aucune",
        "bobine court-circuitée": "aucune",
      },
    },
    "rlc-equation": {
      capacites: ["pc-pc 1.3.3.3", "pc-sm 1.3.3.3", "pc-svt 1.3.3.3", "pc-pc 1.3.3.9", "pc-sm 1.3.3.9", "pc-svt 1.3.3.9", "pc-pc 1.3.3.11", "pc-sm 1.3.3.11", "pc-svt 1.3.3.11"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "(R + r)·C au lieu de (R + r)/L": "aucune",
        "r oubliée dans l’équation": "rl.r-oubliee",
        "racine prise pour le coefficient": "aucune",
        "préfixe non converti": "inattention",
        "multiplié par L au lieu de diviser": "aucune",
        "u_G oubliée dans l’équation": "aucune",
        "signe de u_G perdu": "inattention",
        "équation du premier ordre, comme en RC": "rlc.rc-descente",
        "signe perdu": "inattention",
      },
    },
    "rlc-solution": {
      capacites: ["pc-pc 1.3.3.3", "pc-sm 1.3.3.3", "pc-svt 1.3.3.3", "pc-pc 1.3.3.4", "pc-sm 1.3.3.4", "pc-svt 1.3.3.4", "pc-pc 1.3.3.5", "pc-sm 1.3.3.5", "pc-svt 1.3.3.5"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "phase mal déterminée": "aucune",
        "facteur 2π/T₀ oublié": "inattention",
        "amplitude lue de crête à crête": "inattention",
        "signe perdu en dérivant": "inattention",
      },
    },
    "rlc-energie": {
      capacites: ["pc-pc 1.3.3.6", "pc-sm 1.3.3.6", "pc-svt 1.3.3.6", "pc-pc 1.3.3.7", "pc-sm 1.3.3.7", "pc-svt 1.3.3.7", "pc-pc 1.3.3.8", "pc-sm 1.3.3.8", "pc-svt 1.3.3.8"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "période lue entre deux maxima d’énergie": "rlc.periode-energie",
        "½ oublié": "inattention",
        "U₀ au lieu de U₀²": "inattention",
        "½·C·(ΔU)² au lieu de l’écart des énergies": "rlc.energie-ecart-tensions",
        "énergies partagées à égalité": "aucune",
        "E_m et E_e maximales ensemble": "rlc.maxima-ensemble",
      },
    },
    "rlc-entretien": {
      capacites: ["pc-pc 1.3.3.10", "pc-sm 1.3.3.10", "pc-svt 1.3.3.10", "pc-pc 1.3.3.11", "pc-sm 1.3.3.11", "pc-svt 1.3.3.11"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "R seule dans k": "aucune",
        "k pris pour R + r au carré": "aucune",
        "u_G oubliée dans l’équation": "aucune",
        "signe de u_G perdu": "inattention",
        "période raccourcie par l’entretien": "rlc.entretien-impose",
        "période imposée par le générateur d’entretien": "rlc.entretien-impose",
        "√(L/C) pris pour √(LC)": "rlc.t0-lc",
        "k pris pour r": "aucune",
        "R ajoutée au lieu de retranchée": "inattention",
      },
    },
    "rlc-probleme": {
      capacites: ["pc-pc 1.3.3.1", "pc-sm 1.3.3.1", "pc-svt 1.3.3.1", "pc-pc 1.3.3.5", "pc-sm 1.3.3.5", "pc-svt 1.3.3.5", "pc-pc 1.3.3.8", "pc-sm 1.3.3.8", "pc-svt 1.3.3.8", "pc-pc 1.3.3.11", "pc-sm 1.3.3.11", "pc-svt 1.3.3.11", "pc-pc 1.3.3.12", "pc-sm 1.3.3.12", "pc-svt 1.3.3.12"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "u_C comme en RC : une seule descente": "rlc.rc-descente",
        "amortissement non reconnu": "aucune",
        "étalon de l’axe pris pour la période": "inattention",
        "demi-période lue pour la période": "inattention",
        "½ oublié": "inattention",
        "R seule dans k": "aucune",
        "pseudo-période prise nettement plus longue que T₀": "rlc.r-change-rythme",
        "pseudo-période prise nettement plus courte que T₀": "rlc.r-change-rythme",
        "C = T₀²·L au lieu de T₀²/(4π²L)": "aucune",
      },
    },
  },
};
