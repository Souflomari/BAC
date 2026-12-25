/**
 * Catalogue d'apprentissage de la leçon `modulation` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/modulation-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/modulation.js` (les libellés `erreur`,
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

const C_FREQ = ["pc-pc 1.3.4.6", "pc-sm 1.3.4.6"];
const C_LC = ["pc-pc 1.3.4.18", "pc-sm 1.3.4.18"];
const C_MEME = ["pc-pc 1.3.4.4", "pc-sm 1.3.4.4", "pc-pc 1.3.4.5", "pc-sm 1.3.4.5", "pc-pc 1.3.4.8", "pc-sm 1.3.4.8"];
const C_CELERITE = ["pc-pc 1.3.4.2", "pc-sm 1.3.4.2"];
const C_LUMIERE = ["pc-pc 1.3.4.3", "pc-sm 1.3.4.3"];
const C_SINUS = ["pc-pc 1.3.4.6", "pc-sm 1.3.4.6"];
const C_MULT = ["pc-pc 1.3.4.9", "pc-sm 1.3.4.9", "pc-pc 1.3.4.11", "pc-sm 1.3.4.11"];
const C_U0 = ["pc-pc 1.3.4.11", "pc-sm 1.3.4.11"];
const C_LIRE = ["pc-pc 1.3.4.12", "pc-sm 1.3.4.12"];
const C_TAUX = ["pc-pc 1.3.4.12", "pc-sm 1.3.4.12"];
const C_SURMOD = ["pc-pc 1.3.4.10", "pc-sm 1.3.4.10", "pc-pc 1.3.4.17", "pc-sm 1.3.4.17"];
const C_SPECTRE = ["pc-pc 1.3.4.15", "pc-sm 1.3.4.15"];
const C_ACCORD = ["pc-pc 1.3.4.18", "pc-sm 1.3.4.18"];
const C_DIODE = ["pc-pc 1.3.4.16", "pc-sm 1.3.4.16", "pc-pc 1.3.4.19", "pc-sm 1.3.4.19"];
const C_DETECTEUR = ["pc-pc 1.3.4.17", "pc-sm 1.3.4.17", "pc-pc 1.3.4.19", "pc-sm 1.3.4.19"];
const C_ETAGES = ["pc-pc 1.3.4.13", "pc-sm 1.3.4.13", "pc-pc 1.3.4.14", "pc-sm 1.3.4.14", "pc-pc 1.3.4.19", "pc-sm 1.3.4.19"];
const C_CHAINE = ["pc-pc 1.3.4.1", "pc-sm 1.3.4.1", "pc-pc 1.3.4.11", "pc-sm 1.3.4.11", "pc-pc 1.3.4.16", "pc-sm 1.3.4.16"];
const C_BAC_ROLE = ["pc-pc 1.3.4.13", "pc-sm 1.3.4.13", "pc-pc 1.3.4.16", "pc-sm 1.3.4.16"];
const C_BAC_RC = ["pc-pc 1.3.4.17", "pc-sm 1.3.4.17", "pc-pc 1.3.4.19", "pc-sm 1.3.4.19"];
const C_COPIE_Q4 = ["pc-pc 1.3.4.17", "pc-sm 1.3.4.17"];
const C_EM = ["pc-pc 1.3.4.2", "pc-sm 1.3.4.2", "pc-pc 1.3.4.3", "pc-sm 1.3.4.3", "pc-pc 1.3.4.4", "pc-sm 1.3.4.4", "pc-pc 1.3.4.5", "pc-sm 1.3.4.5", "pc-pc 1.3.4.7", "pc-sm 1.3.4.7", "pc-pc 1.3.4.8", "pc-sm 1.3.4.8"];
const C_EXPR = ["pc-pc 1.3.4.6", "pc-sm 1.3.4.6", "pc-pc 1.3.4.9", "pc-sm 1.3.4.9", "pc-pc 1.3.4.10", "pc-sm 1.3.4.10", "pc-pc 1.3.4.11", "pc-sm 1.3.4.11"];
const C_OSCILLO = ["pc-pc 1.3.4.12", "pc-sm 1.3.4.12", "pc-pc 1.3.4.10", "pc-sm 1.3.4.10", "pc-pc 1.3.4.17", "pc-sm 1.3.4.17"];
const C_ACC = ["pc-pc 1.3.4.18", "pc-sm 1.3.4.18", "pc-pc 1.3.4.14", "pc-sm 1.3.4.14"];
const C_DET = ["pc-pc 1.3.4.17", "pc-sm 1.3.4.17", "pc-pc 1.3.4.19", "pc-sm 1.3.4.19", "pc-pc 1.3.4.16", "pc-sm 1.3.4.16", "pc-pc 1.3.4.12", "pc-sm 1.3.4.12"];
const C_REC = ["pc-pc 1.3.4.1", "pc-sm 1.3.4.1", "pc-pc 1.3.4.11", "pc-sm 1.3.4.11", "pc-pc 1.3.4.13", "pc-sm 1.3.4.13", "pc-pc 1.3.4.14", "pc-sm 1.3.4.14", "pc-pc 1.3.4.16", "pc-sm 1.3.4.16", "pc-pc 1.3.4.19", "pc-sm 1.3.4.19", "pc-pc 1.3.4.12", "pc-sm 1.3.4.12"];

export const MODULATION: CatalogueLecon = {
  lecon: "modulation",
  matiere: "physique",
  signature:
    "cadran-pari,sav-f,sav-lc,hertz-pari,meme-frequence,vide-pari,celerite-em,lumiere,sinus,melange-pari,enveloppe-pari,multiplieur,role-U0,lire-F,entrees,porteuse-pari,taux,taux-num,rappel,surmod-pari,conditions,F-grand-pari,trois-raies,spectre-pari,stations,bouchon-pari,accord,diode,condensateur,rc-pari,rc-glisse,rc-condition,continue-pari,etages,chaine,retour,bac,bac-ed,bac2-role,bac2-c1,bac2-rc,bac-redige,q1,q2,q3,q4,fin",
  questions: {
    "cadran-pari": { capacites: [], juste: null, options: [{ t: "de 540 kHz", e: "aucune" }, { t: "de quelques centaines de hertz", e: "aucune" }, { t: "qui dépend de la distance à la s", e: "aucune" }] },
    "sav-f": { capacites: C_FREQ, juste: 0, options: [{ t: "5,0 kHz", e: "aucune" }, { t: "5,0 Hz", e: "modulation.conversions" }, { t: "200 Hz", e: "modulation.lecture-oscillogramme" }] },
    "sav-lc": { capacites: C_LC, juste: 0, options: [{ t: "1,6 × 103 Hz", e: "aucune" }, { t: "6,3 × 10−4 Hz", e: "modulation.t0-n0-confondus" }, { t: "1,6 × 107 Hz", e: "modulation.t0-n0-confondus" }] },
    "hertz-pari": { capacites: [], juste: null, options: [{ t: "il ne se passe rien", e: "aucune" }, { t: "passe un courant, sans étincelle", e: "aucune" }, { t: "jaillit une étincelle", e: "aucune" }] },
    "meme-frequence": { capacites: C_MEME, juste: 0, options: [{ t: "540 kHz, puis 540 kHz", e: "aucune" }, { t: "540 kHz, puis moins en s’éloigna", e: "modulation.frequence-amplitude-confondues" }, { t: "540 kHz, puis la fréquence propr", e: "modulation.antenne-impose-frequence" }] },
    "vide-pari": { capacites: [], juste: null, options: [{ t: "n’arrive pas au téléphone", e: "aucune" }, { t: "arrive au téléphone, aussitôt", e: "aucune" }, { t: "arrive, mais avec du retard", e: "aucune" }] },
    "celerite-em": { capacites: C_CELERITE, juste: 0, options: [{ t: "1,0 × 10−5 s", e: "aucune" }, { t: "1,0 × 10−8 s", e: "modulation.conversions" }, { t: "1,0 × 105 s", e: "modulation.relation-renversee" }] },
    lumiere: { capacites: C_LUMIERE, juste: 0, options: [{ t: "3,8 × 1014 à 7,5 × 1014 Hz", e: "aucune" }, { t: "3,8 × 1011 à 7,5 × 1011 Hz", e: "modulation.conversions" }, { t: "1,2 × 102 à 2,4 × 102 Hz", e: "modulation.lambda-relation" }] },
    sinus: { capacites: C_SINUS, juste: 0, options: [{ t: "u(t) = 3,0 cos(2π·2,0 × 104 t)", e: "aucune" }, { t: "u(t) = 3,0 cos(2π·5,0 × 10−5 t)", e: "modulation.periode-pour-frequence" }, { t: "u(t) = 6,0 cos(2π·2,0 × 104 t)", e: "modulation.lecture-oscillogramme" }] },
    "melange-pari": { capacites: [], juste: null, options: [{ t: "en gardant la plus forte", e: "aucune" }, { t: "en filtrant ses fréquences", e: "aucune" }, { t: "en aucun cas, ici", e: "aucune" }] },
    "enveloppe-pari": { capacites: [], juste: null, options: [{ t: "d’oscillations rapides, plus hau", e: "aucune" }, { t: "d’oscillations rapides, plus ser", e: "aucune" }, { t: "de la courbe u(t), avec de petit", e: "aucune" }] },
    multiplieur: { capacites: C_MULT, juste: 0, options: [{ t: "k·Pm·U0[1 + (Sm/U0) cos(2π fs t)", e: "aucune" }, { t: "k·Pm·U0[1 + (U0/Sm) cos(2π fs t)", e: "modulation.taux-calcul" }, { t: "k·Pm·U0[1 + Sm cos(2π fs t)] cos", e: "modulation.taux-calcul" }] },
    "role-U0": { capacites: C_U0, juste: 0, options: [{ t: "prend la forme de |s(t)|", e: "aucune" }, { t: "garde la forme de s(t)", e: "modulation.amplitude-negative" }, { t: "devient plate, nulle", e: "modulation.amplitude-negative" }] },
    "lire-F": { capacites: C_LIRE, juste: 0, options: [{ t: "Fp = 8,0 kHz et fs = 400 Hz", e: "aucune" }, { t: "Fp = 400 Hz et fs = 8,0 kHz", e: "modulation.porteuse-signal-confondus" }, { t: "Fp = 4,0 kHz et fs = 200 Hz", e: "modulation.lecture-oscillogramme" }] },
    entrees: { capacites: C_LIRE, juste: 0, options: [{ t: "U0 = 4,0 V et Sm = 3,0 V", e: "aucune" }, { t: "U0 = 4,0 V et Sm = 6,0 V", e: "modulation.lecture-oscillogramme" }, { t: "U0 = 8,0 V et Sm = 6,0 V", e: "modulation.lecture-oscillogramme" }] },
    "porteuse-pari": { capacites: [], juste: null, options: [{ t: "garde sa forme et sa période", e: "aucune" }, { t: "s’étire : sa période double", e: "aucune" }, { t: "se resserre : sa période est div", e: "aucune" }] },
    taux: { capacites: C_TAUX, juste: 0, options: [{ t: "(Umax − Umin)/(Umax + Umin)", e: "aucune" }, { t: "(Umax − Umin)/Umax", e: "modulation.taux-calcul" }, { t: "(Umax + Umin)/(Umax − Umin)", e: "modulation.taux-calcul" }] },
    "taux-num": { capacites: C_TAUX, juste: 0, options: [{ t: "A = 2,0 V et m = 0,75", e: "aucune" }, { t: "A = 4,0 V et m = 0,75", e: "modulation.a-egal-u0" }, { t: "A = 4,0 V et m = 0,86", e: "modulation.a-egal-u0" }] },
    rappel: { capacites: C_TAUX, juste: 0, options: [{ t: "m = 0,50 ; 2,0 kHz", e: "aucune" }, { t: "m = 0,50 ; 1,0 MHz", e: "modulation.porteuse-signal-confondus" }, { t: "m = 2,0 ; 1,0 MHz", e: "modulation.taux-calcul" }] },
    "surmod-pari": { capacites: [], juste: null, options: [{ t: "suit s(t), plus marquée encore", e: "aucune" }, { t: "suit s(t), avec des creux sous z", e: "aucune" }, { t: "suit s(t) jusqu’à zéro, puis se", e: "aucune" }] },
    conditions: { capacites: C_SURMOD, juste: 0, options: [{ t: "1,2 V", e: "aucune" }, { t: "2,4 V", e: "modulation.lecture-oscillogramme" }, { t: "0,60 V", e: "modulation.a-egal-u0" }] },
    "F-grand-pari": { capacites: [], juste: null, options: [{ t: "dessinent toujours la forme de s", e: "aucune" }, { t: "sont trop peu nombreux pour dess", e: "aucune" }, { t: "dessinent s(t) avec une période", e: "aucune" }] },
    "trois-raies": { capacites: C_SPECTRE, juste: 0, options: [{ t: "Fp − fs, Fp et Fp + fs", e: "aucune" }, { t: "fs et Fp", e: "modulation.raies-mal-placees" }, { t: "Fp et Fp + fs", e: "modulation.raies-mal-placees" }] },
    "spectre-pari": { capacites: [], juste: null, options: [{ t: "celle du milieu glisse ; les deu", e: "aucune" }, { t: "celle du milieu reste ; les deux", e: "aucune" }, { t: "celle du milieu glisse ; les deu", e: "aucune" }] },
    stations: { capacites: C_SPECTRE, juste: 0, options: [{ t: "4,5 kHz", e: "aucune" }, { t: "9,0 kHz", e: "modulation.raies-mal-placees" }, { t: "18 kHz", e: "modulation.isolation-fausse" }] },
    "bouchon-pari": { capacites: [], juste: null, options: [{ t: "la station de 540 kHz", e: "aucune" }, { t: "la station de 162 kHz", e: "aucune" }, { t: "les trois stations, comme reçues", e: "aucune" }] },
    accord: { capacites: C_ACCORD, juste: 0, options: [{ t: "1/(4π2·L·N02)", e: "aucune" }, { t: "4π2·L·N02", e: "modulation.isolation-fausse" }, { t: "1/(2π·L·N02)", e: "modulation.isolation-fausse" }] },
    diode: { capacites: C_DIODE, juste: 0, options: [{ t: "les alternances positives seules", e: "aucune" }, { t: "les alternances négatives seules", e: "modulation.diode-sens" }, { t: "us entière, inchangée", e: "modulation.detecteur-role" }] },
    condensateur: { capacites: C_DIODE, juste: 0, options: [{ t: "se décharge dans R", e: "aucune" }, { t: "se décharge à travers la diode", e: "modulation.diode-sens" }, { t: "garde toute sa charge", e: "modulation.detecteur-role" }] },
    "rc-pari": { capacites: [], juste: null, options: [{ t: "suit l’enveloppe, en plus lisse", e: "aucune" }, { t: "suit chaque oscillation rapide", e: "aucune" }, { t: "reste haute et rate les creux", e: "aucune" }] },
    "rc-condition": { capacites: C_DETECTEUR, juste: 0, options: [{ t: "Tp ≪ τ Ts", e: "aucune" }, { t: "τ ≪ Tp Ts", e: "modulation.detecteur-role" }, { t: "Tp Ts ≪ τ", e: "modulation.detecteur-role" }] },
    "continue-pari": { capacites: [], juste: null, options: [{ t: "la même forme, centrée sur zéro", e: "aucune" }, { t: "une tension nulle : C2 bloque to", e: "aucune" }, { t: "la seule valeur moyenne, environ", e: "aucune" }] },
    etages: { capacites: C_ETAGES, juste: 0, options: [{ t: "sélectionner, détecter l’envelop", e: "aucune" }, { t: "sélectionner, ôter la continue,", e: "modulation.etage-role-confondu" }, { t: "détecter l’enveloppe, ôter la co", e: "modulation.etage-role-confondu" }] },
    chaine: { capacites: C_CHAINE, juste: 0, options: [{ t: "micro, modulation, antenne, acco", e: "aucune" }, { t: "micro, antenne, modulation, acco", e: "modulation.etage-role-confondu" }, { t: "micro, antenne, modulation, déte", e: "modulation.etage-role-confondu" }] },
    bac: { capacites: C_LIRE, juste: 0, options: [{ t: "lire l’échelle du repère, 1 ms e", e: "aucune" }, { t: "lire Ts = 1 ms sur la flèche « 1", e: "modulation.lecture-oscillogramme" }, { t: "lire fs et fp dans l’expression", e: "modulation.lecture-dans-enonce" }] },
    "bac2-role": { capacites: C_BAC_ROLE, juste: 0, options: [{ t: "démoduler : garder l’enveloppe,", e: "aucune" }, { t: "sélectionner : garder l’onde de", e: "modulation.etage-role-confondu" }, { t: "moduler : multiplier le signal p", e: "modulation.etage-role-confondu" }] },
    "bac2-c1": { capacites: C_ACCORD, juste: 0, options: [{ t: "4,8 × 10−10 F", e: "aucune" }, { t: "1,9 × 10−8 F", e: "modulation.isolation-fausse" }, { t: "7,7 × 10−5 F", e: "modulation.isolation-fausse" }] },
    "bac2-rc": { capacites: C_BAC_RC, juste: 0, options: [{ t: "Ts = 2,0 × 10−4 s ; non : τ dépa", e: "aucune" }, { t: "Ts = 0,2 s ; oui : τ reste sous", e: "modulation.conversions" }, { t: "Ts = 2,0 × 10−4 s ; oui : τ ≫ Tp", e: "modulation.detecteur-role" }] },
    q1: { capacites: C_TAUX, juste: 0, options: [{ t: "le dénominateur : m = 3,0/6,0 =", e: "aucune" }, { t: "le rapport : m = Umin/Umax = 0,3", e: "modulation.taux-calcul" }, { t: "aucune : m compare l’écart à Uma", e: "modulation.taux-calcul" }] },
    q2: { capacites: C_LIRE, juste: 0, options: [{ t: "les rôles : fp = 10 kHz et fs =", e: "aucune" }, { t: "la période : 2,5 divisions prise", e: "modulation.lecture-oscillogramme" }, { t: "aucune : la porteuse se lit sur", e: "modulation.porteuse-signal-confondus" }] },
    q3: { capacites: C_ACCORD, juste: 0, options: [{ t: "fp : son carré manque, C = 8,0 ×", e: "aucune" }, { t: "4π2 : il est en trop, C = 8,0 ×", e: "modulation.isolation-fausse" }, { t: "aucune : c’est la formule de l’a", e: "modulation.isolation-fausse" }] },
    q4: { capacites: C_COPIE_Q4, juste: 0, options: [{ t: "aucune : RC vaut 50 Tp et reste", e: "aucune" }, { t: "le sens : RC doit dépasser Ts =", e: "modulation.detecteur-role" }, { t: "la condition : RC doit rester so", e: "modulation.detecteur-role" }] },
  },
  gabarits: {
    "em-onde": {
      capacites: ["pc-pc 1.3.4.2", "pc-sm 1.3.4.2", "pc-pc 1.3.4.3", "pc-sm 1.3.4.3", "pc-pc 1.3.4.4", "pc-sm 1.3.4.4", "pc-pc 1.3.4.5", "pc-sm 1.3.4.5", "pc-pc 1.3.4.7", "pc-sm 1.3.4.7", "pc-pc 1.3.4.8", "pc-sm 1.3.4.8"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "antenne supposée seulement émettrice ou réceptrice": "modulation.antenne-un-sens",
        "l’onde électromagnétique supposée sans énergie, ou porteuse de matière": "modulation.onde-energie-matiere",
        "λ = c·F au lieu de c/F": "modulation.lambda-relation",
        "km, kHz ou MHz non convertis": "modulation.conversions",
        "célérité du son prise pour celle d’une onde électromagnétique": "modulation.celerite-son",
        "relation du retard renversée (c/d)": "modulation.relation-renversee",
        "fréquence et amplitude confondues": "modulation.frequence-amplitude-confondues",
        "le récepteur ou l’antenne supposé imposer sa fréquence": "modulation.antenne-impose-frequence",
        "le son supposé se propager dans le vide": "modulation.son-dans-le-vide",
        "c écrite en km·s⁻¹ au lieu de m·s⁻¹": "inattention",
        "la lumière supposée non électromagnétique": "modulation.lumiere-non-em",
        "l’onde électromagnétique supposée avoir besoin d’un milieu": "modulation.onde-besoin-milieu",
      },
    },
    "am-expression": {
      capacites: ["pc-pc 1.3.4.6", "pc-sm 1.3.4.6", "pc-pc 1.3.4.9", "pc-sm 1.3.4.9", "pc-pc 1.3.4.10", "pc-sm 1.3.4.10", "pc-pc 1.3.4.11", "pc-sm 1.3.4.11"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "S_m non divisé par U₀": "modulation.taux-calcul",
        "m = U₀/S_m": "modulation.taux-calcul",
        "A pris pour U₀": "modulation.a-egal-u0",
        "constante k oubliée": "modulation.a-egal-u0",
        "m = S_m/P_m": "modulation.taux-calcul",
        "surmodulation jugée bonne ou réparable": "modulation.surmodulation-nature",
        "condition F_p ≫ f_s mal jugée": "modulation.porteuse-signal-confondus",
        "pulsation prise pour fréquence": "inattention",
        "définition de la modulation avec la fréquence": "modulation.porteuse-signal-confondus",
        "définition de la modulation avec une amplitude proportionnelle": "modulation.amplitude-negative",
      },
    },
    "am-oscillo": {
      capacites: ["pc-pc 1.3.4.12", "pc-sm 1.3.4.12", "pc-pc 1.3.4.10", "pc-sm 1.3.4.10", "pc-pc 1.3.4.17", "pc-sm 1.3.4.17"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "fréquence de la porteuse et du message échangées": "modulation.porteuse-signal-confondus",
        "demi-période prise pour la période": "modulation.lecture-oscillogramme",
        "une division prise pour la période": "modulation.lecture-oscillogramme",
        "écart crête à crête pris pour l’amplitude": "modulation.lecture-oscillogramme",
        "m avec U_max seul au dénominateur": "modulation.taux-calcul",
        "m inversé ou rapport des extrema": "modulation.taux-calcul",
        "enveloppe juste lue comme une enveloppe repliée": "modulation.surmodulation-nature",
        "condition F_p ≫ f_s mal jugée": "modulation.porteuse-signal-confondus",
        "sensibilité verticale ou base de temps oubliée": "modulation.lecture-oscillogramme",
        "enveloppe repliée lue comme une enveloppe juste": "modulation.surmodulation-nature",
        "maximum pris pour la valeur moyenne": "modulation.lecture-oscillogramme",
      },
    },
    "am-spectre": {
      capacites: ["pc-pc 1.3.4.15", "pc-sm 1.3.4.15"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "raies à F_p ± 2 f_s": "modulation.raies-mal-placees",
        "raie lue à f_s au lieu de F_p ± f_s": "modulation.raies-mal-placees",
        "A·m au lieu de A·m/2 sur les côtés": "modulation.raies-mal-placees",
        "A(1 + m) au centre": "modulation.raies-mal-placees",
        "demi-largeur prise pour la largeur": "modulation.raies-mal-placees",
        "f_s ≤ écart des porteuses au lieu de la moitié": "modulation.raies-mal-placees",
        "facteur 2 du mauvais côté": "modulation.isolation-fausse",
        "raie latérale prise pour la porteuse": "modulation.raies-mal-placees",
      },
    },
    "accord": {
      capacites: ["pc-pc 1.3.4.18", "pc-sm 1.3.4.18", "pc-pc 1.3.4.14", "pc-sm 1.3.4.14"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "4π² oublié dans la formule de l’accord": "modulation.isolation-fausse",
        "fréquence non élevée au carré": "modulation.isolation-fausse",
        "pF, nF, kHz ou mH non convertis": "modulation.conversions",
        "le circuit bouchon supposé démoduler ou garder la plus forte": "modulation.circuit-accorde-selection",
        "C et L multipliés au lieu d’être inversés": "modulation.isolation-fausse",
        "C₁ et C₂ échangés": "modulation.isolation-fausse",
        "comparaison à la plage inversée": "modulation.circuit-accorde-selection",
        "capacité nécessaire non comparée à la plage": "modulation.circuit-accorde-selection",
      },
    },
    "detection": {
      capacites: ["pc-pc 1.3.4.17", "pc-sm 1.3.4.17", "pc-pc 1.3.4.19", "pc-sm 1.3.4.19", "pc-pc 1.3.4.16", "pc-sm 1.3.4.16", "pc-pc 1.3.4.12", "pc-sm 1.3.4.12"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "plus grand, c’est mieux : τ ≥ T_s": "modulation.detecteur-role",
        "condition inversée : τ ≪ T_p": "modulation.detecteur-role",
        "tracé de u_C associé au mauvais τ": "modulation.detecteur-role",
        "kΩ, nF, kHz ou µF non convertis": "modulation.conversions",
        "T_p et T_s échangés": "modulation.porteuse-signal-confondus",
      },
    },
    "recepteur": {
      capacites: ["pc-pc 1.3.4.1", "pc-sm 1.3.4.1", "pc-pc 1.3.4.11", "pc-sm 1.3.4.11", "pc-pc 1.3.4.13", "pc-sm 1.3.4.13", "pc-pc 1.3.4.14", "pc-sm 1.3.4.14", "pc-pc 1.3.4.16", "pc-sm 1.3.4.16", "pc-pc 1.3.4.19", "pc-sm 1.3.4.19", "pc-pc 1.3.4.12", "pc-sm 1.3.4.12"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "les rôles de la diode et du condensateur en série échangés": "modulation.etage-role-confondu",
        "le circuit bouchon supposé démoduler": "modulation.etage-role-confondu",
        "la composante continue prise pour le message": "modulation.etage-role-confondu",
        "l’accord et la détection échangés": "modulation.etage-role-confondu",
        "la modulation placée après l’émission": "modulation.etage-role-confondu",
        "rôle du condensateur en série donné au circuit bouchon": "modulation.etage-role-confondu",
        "diode bloquée supposée conduire": "modulation.diode-sens",
        "un condensateur en série supposé bloquer toute tension": "modulation.condensateur-serie-bloque",
        "tracés de tensions mal associés": "modulation.etage-role-confondu",
      },
    },
  },
};
