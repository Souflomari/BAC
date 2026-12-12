/**
 * Catalogue d'apprentissage de la leçon `ondes-periodiques` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/ondes-periodiques-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/ondes-periodiques.js` (les libellés `erreur`,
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

const C_RETARD_PREC = ["pc-pc 1.1.1.5", "pc-sm 1.1.1.5", "pc-svt 1.1.1.5"];
const C_PERIODE = ["pc-pc 1.1.2.1", "pc-sm 1.1.2.1", "pc-svt 1.1.2.1", "pc-pc 1.1.2.2", "pc-sm 1.1.2.2", "pc-svt 1.1.2.2"];
const C_FREQUENCE = ["pc-pc 1.1.2.2", "pc-sm 1.1.2.2", "pc-svt 1.1.2.2"];
const C_LAMBDA = ["pc-pc 1.1.2.2", "pc-sm 1.1.2.2", "pc-svt 1.1.2.2"];
const C_RELATION = ["pc-pc 1.1.2.3", "pc-sm 1.1.2.3", "pc-svt 1.1.2.3", "pc-pc 1.1.2.2", "pc-sm 1.1.2.2", "pc-svt 1.1.2.2"];
const C_RETARD = ["pc-pc 1.1.2.3", "pc-sm 1.1.2.3", "pc-svt 1.1.2.3", "pc-pc 1.1.1.5", "pc-sm 1.1.1.5", "pc-svt 1.1.1.5"];
const C_PHASE = ["pc-svt 1.1.1.6"];
const C_RAPPEL = ["pc-pc 1.1.2.3", "pc-sm 1.1.2.3", "pc-svt 1.1.2.3", "pc-pc 1.1.2.2", "pc-sm 1.1.2.2", "pc-svt 1.1.2.2"];
const C_CUVE = ["pc-pc 1.1.2.2", "pc-sm 1.1.2.2", "pc-svt 1.1.2.2", "pc-pc 1.1.1.6", "pc-sm 1.1.1.6", "pc-svt 1.1.1.6"];
const C_DIFF = ["pc-pc 1.1.2.4", "pc-sm 1.1.2.4", "pc-svt 1.1.2.4"];
const C_MONTAGE = ["pc-pc 1.1.2.8", "pc-sm 1.1.2.8", "pc-svt 1.1.2.8", "pc-pc 1.1.2.4", "pc-sm 1.1.2.4", "pc-svt 1.1.2.4"];
const C_DOC = ["pc-pc 1.1.2.7", "pc-sm 1.1.2.7", "pc-svt 1.1.2.7"];
const C_DISP = ["pc-pc 1.1.2.6", "pc-sm 1.1.2.6", "pc-svt 1.1.2.6"];
const C_BAC = ["pc-pc 1.1.2.3", "pc-sm 1.1.2.3", "pc-svt 1.1.2.3", "pc-pc 1.1.1.6", "pc-sm 1.1.1.6", "pc-svt 1.1.1.6"];
const C_BAC_N = ["pc-pc 1.1.2.1", "pc-sm 1.1.2.1", "pc-svt 1.1.2.1", "pc-pc 1.1.2.2", "pc-sm 1.1.2.2", "pc-svt 1.1.2.2"];
const C_BAC_V = ["pc-pc 1.1.1.5", "pc-sm 1.1.1.5", "pc-svt 1.1.1.5", "pc-pc 1.1.2.3", "pc-sm 1.1.2.3", "pc-svt 1.1.2.3"];
const C_BAC_L = ["pc-pc 1.1.2.3", "pc-sm 1.1.2.3", "pc-svt 1.1.2.3"];
const C_DIFFUSEE = ["pc-pc 1.1.2.5", "pc-sm 1.1.2.5", "pc-svt 1.1.2.5"];

export const ONDES_PERIODIQUES: CatalogueLecon = {
  lecon: "ondes-periodiques",
  matiere: "physique",
  signature:
    "sav-test,serre-pari,motif,sinus,frequence,heritage-pari,photo-periodique,crete-pari,lambda-vt,glisse-N,rappel,retard-T,phase-pari,phase-q,strobo-pari,cuve,fente-large-pari,glisse-a,meme-fente-pari,diffractee-pari,montage-us,doc-diffraction,retour,dispersif,bac,bac-ed,bac2-n,bac2-v,bac2-l,q1,q2,q3,fin",
  questions: {
    "sav-test": { capacites: C_RETARD_PREC, juste: 0, options: [{ t: "0,30 s", e: "aucune" }, { t: "3,3 s", e: "ondes.retard-relation-fausse" }, { t: "1,2 s", e: "ondes.retard-relation-fausse" }] },
    "serre-pari": { capacites: [], juste: null, options: [{ t: "2,0 m", e: "aucune" }, { t: "1,0 m", e: "aucune" }, { t: "4,0 m", e: "aucune" }] },
    motif: { capacites: C_PERIODE, juste: 0, options: [{ t: "0,50 s", e: "aucune" }, { t: "0,20 s", e: "ondes.periode-duree-geste" }, { t: "0,30 s", e: "ondes.periode-duree-geste" }] },
    sinus: { capacites: C_PERIODE, juste: 0, options: [{ t: "(a) et (b)", e: "aucune" }, { t: "(b) seulement", e: "ondes.sinus-periodique" }, { t: "(a), (b) et (c)", e: "ondes.sinus-periodique" }] },
    frequence: { capacites: C_FREQUENCE, juste: 0, options: [{ t: "2,0 Hz", e: "aucune" }, { t: "0,0020 Hz", e: "ondes.mauvaise-conversion" }, { t: "0,50 Hz", e: "ondes.calcul-relations" }] },
    "heritage-pari": { capacites: [], juste: null, options: [{ t: "égale à celle de la main", e: "aucune" }, { t: "plus longue que celle de la main", e: "aucune" }, { t: "plus courte que celle de la main", e: "aucune" }] },
    "photo-periodique": { capacites: C_LAMBDA, juste: 0, options: [{ t: "2,0 m", e: "aucune" }, { t: "3,0 m", e: "ondes.t-lambda-confondues" }, { t: "1,0 m", e: "ondes.demi-longueur" }] },
    "crete-pari": { capacites: [], juste: null, options: [{ t: "0 m", e: "aucune" }, { t: "1,0 m", e: "aucune" }, { t: "2,0 m", e: "aucune" }] },
    "lambda-vt": { capacites: C_RELATION, juste: 1, options: [{ t: "v/T", e: "ondes.calcul-relations" }, { t: "v·T", e: "aucune" }, { t: "T/v", e: "ondes.calcul-relations" }] },
    rappel: { capacites: C_RAPPEL, juste: 0, options: [{ t: "4,0 m", e: "aucune" }, { t: "2,0 m", e: "ondes.frequence-depend-milieu" }, { t: "16 m", e: "ondes.calcul-relations" }] },
    "retard-T": { capacites: C_RETARD, juste: 0, options: [{ t: "1,5 T", e: "aucune" }, { t: "0,75 T", e: "ondes.periode-varie-distance" }, { t: "6 T", e: "ondes.calcul-relations" }] },
    "phase-pari": { capacites: [], juste: null, options: [{ t: "en haut aussi", e: "aucune" }, { t: "en bas", e: "aucune" }, { t: "au repos", e: "aucune" }] },
    "phase-q": { capacites: C_PHASE, juste: 0, options: [{ t: "en opposition de phase", e: "aucune" }, { t: "en phase", e: "ondes.phase-concordance" }, { t: "sans relation simple", e: "ondes.phase-concordance" }] },
    "strobo-pari": { capacites: [], juste: null, options: [{ t: "immobile", e: "aucune" }, { t: "avancer au ralenti", e: "aucune" }, { t: "avancer comme sans éclairs", e: "aucune" }] },
    cuve: { capacites: C_CUVE, juste: 0, options: [{ t: "1,2 cm", e: "aucune" }, { t: "0,60 cm", e: "ondes.echelle-oubliee" }, { t: "1,0 cm", e: "ondes.calcul-relations" }] },
    "fente-large-pari": { capacites: [], juste: null, options: [{ t: "s’étale en éventail", e: "aucune" }, { t: "se resserre en faisceau", e: "aucune" }, { t: "continue presque tout droit", e: "aucune" }] },
    "meme-fente-pari": { capacites: [], juste: null, options: [{ t: "aussi étalée", e: "aucune" }, { t: "plus étalée", e: "aucune" }, { t: "moins étalée", e: "aucune" }] },
    "diffractee-pari": { capacites: [], juste: null, options: [{ t: "à 2,0 cm", e: "aucune" }, { t: "à moins de 2,0 cm", e: "aucune" }, { t: "à plus de 2,0 cm", e: "aucune" }] },
    "montage-us": { capacites: C_MONTAGE, juste: 0, options: [{ t: "sur un arc derrière la fente", e: "aucune" }, { t: "sur l’axe derrière la fente", e: "ondes.recepteur-axe" }, { t: "sur un arc devant la fente", e: "ondes.recepteur-axe" }] },
    "doc-diffraction": { capacites: C_DOC, juste: 0, options: [{ t: "5 mm", e: "aucune" }, { t: "20 mm", e: "ondes.diff-faisceau-fin" }, { t: "10 mm", e: "ondes.etalement-proche-lambda" }] },
    dispersif: { capacites: C_DISP, juste: 0, options: [{ t: "v dépend de la fréquence", e: "aucune" }, { t: "la mesure est fausse", e: "ondes.disp-v-constante" }, { t: "v est à peu près la même", e: "ondes.disp-v-constante" }] },
    bac: { capacites: C_BAC, juste: 0, options: [{ t: "compter les intervalles", e: "aucune" }, { t: "prendre la cote pour λ", e: "ondes.cote-prise-pour-lambda" }, { t: "écrire λ = v/N", e: "ondes.valeur-plus-loin" }] },
    "bac2-n": { capacites: C_BAC_N, juste: 0, options: [{ t: "50 Hz", e: "aucune" }, { t: "100 Hz", e: "ondes.demi-periode" }, { t: "25 Hz", e: "ondes.calcul-relations" }] },
    "bac2-v": { capacites: C_BAC_V, juste: 0, options: [{ t: "2,5 m·s⁻¹", e: "aucune" }, { t: "0,25 m·s⁻¹", e: "ondes.mauvaise-conversion" }, { t: "0,4 m·s⁻¹", e: "ondes.calcul-relations" }] },
    "bac2-l": { capacites: C_BAC_L, juste: 0, options: [{ t: "5 cm", e: "aucune" }, { t: "2,5 cm", e: "ondes.t-lambda-confondues" }, { t: "0,5 m", e: "ondes.mauvaise-conversion" }] },
    q1: { capacites: C_LAMBDA, juste: 0, options: [{ t: "le nombre d’intervalles : 4, don", e: "aucune" }, { t: "la cote : il faut prendre λ = 2,", e: "ondes.cote-prise-pour-lambda" }, { t: "aucune : on divise par le nombre", e: "ondes.calcul-relations" }] },
    q2: { capacites: C_DIFFUSEE, juste: 0, options: [{ t: "la réponse : faux, λ ne change p", e: "aucune" }, { t: "aucune : la fente comprime l’ond", e: "ondes.diff-change-grandeurs" }, { t: "la raison : la fente accélère l’", e: "ondes.diff-change-grandeurs" }] },
    q3: { capacites: C_DISP, juste: 0, options: [{ t: "aucune : v dépend de N", e: "aucune" }, { t: "la définition : dispersif veut d", e: "ondes.disp-attenue" }, { t: "la grandeur : c’est N qui change", e: "ondes.disp-frequence-change" }] },
  },
  gabarits: {
    "per-definitions": {
      capacites: ["pc-pc 1.1.2.1", "pc-sm 1.1.2.1", "pc-svt 1.1.2.1", "pc-pc 1.1.2.2", "pc-sm 1.1.2.2", "pc-svt 1.1.2.2", "pc-pc 1.1.2.4", "pc-sm 1.1.2.4", "pc-svt 1.1.2.4", "pc-pc 1.1.2.5", "pc-sm 1.1.2.5", "pc-svt 1.1.2.5", "pc-pc 1.1.2.6", "pc-sm 1.1.2.6", "pc-svt 1.1.2.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "la diffraction change λ, N ou v": "ondes.diff-change-grandeurs",
        "la fréquence change dans un milieu dispersif": "ondes.disp-frequence-change",
        "dispersif pris pour amortissant": "ondes.disp-attenue",
        "N prise pour un nombre de crêtes par mètre": "ondes.t-lambda-confondues",
        "N et T confondues": "ondes.n-t-confondues",
        "toute répétition prise pour périodique": "ondes.sinus-periodique",
        "toute onde périodique prise pour sinusoïdale": "ondes.sinus-periodique",
        "forme de l’onde diffractée mal décrite": "ondes.diff-condition-inversee",
        "T et λ confondues": "ondes.t-lambda-confondues",
        "distance parcourue depuis la source prise pour λ": "ondes.t-lambda-confondues",
        "amplitude prise pour la longueur d’onde": "ondes.diff-condition-inversee",
        "condition de diffraction inversée": "ondes.diff-condition-inversee",
        "période prise pour une grandeur qui change avec la distance": "ondes.periode-varie-distance",
      },
    },
    "per-lambda": {
      capacites: ["pc-pc 1.1.2.3", "pc-sm 1.1.2.3", "pc-svt 1.1.2.3", "pc-pc 1.1.2.2", "pc-sm 1.1.2.2", "pc-svt 1.1.2.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "λ = v/T au lieu de v·T": "ondes.calcul-relations",
        "kHz, ms ou cm non convertis": "ondes.mauvaise-conversion",
        "N et T confondues": "ondes.n-t-confondues",
        "λ = v·N au lieu de v/N": "ondes.calcul-relations",
        "λ inchangée d’un milieu à l’autre": "ondes.frequence-depend-milieu",
      },
    },
    "per-photo": {
      capacites: ["pc-pc 1.1.2.2", "pc-sm 1.1.2.2", "pc-svt 1.1.2.2", "pc-pc 1.1.2.3", "pc-sm 1.1.2.3", "pc-svt 1.1.2.3", "pc-pc 1.1.1.6", "pc-sm 1.1.1.6", "pc-svt 1.1.1.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "crêtes comptées au lieu des intervalles": "ondes.calcul-relations",
        "cote non divisée": "ondes.cote-prise-pour-lambda",
        "v = λ/N au lieu de λ·N": "ondes.calcul-relations",
        "kHz, ms ou cm non convertis": "ondes.mauvaise-conversion",
        "v/d au lieu de d/v": "ondes.retard-relation-fausse",
        "τ/T pris pour τ": "ondes.periode-varie-distance",
        "d/T au lieu de d/λ": "ondes.calcul-relations",
        "échelle oubliée": "ondes.echelle-oubliee",
      },
    },
    "per-film": {
      capacites: ["pc-pc 1.1.2.1", "pc-sm 1.1.2.1", "pc-svt 1.1.2.1", "pc-pc 1.1.2.3", "pc-sm 1.1.2.3", "pc-svt 1.1.2.3", "pc-pc 1.1.1.5", "pc-sm 1.1.1.5", "pc-svt 1.1.1.5"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "demi-période prise pour la période": "ondes.demi-periode",
        "deux périodes prises pour une": "ondes.calcul-relations",
        "kHz, ms ou cm non convertis": "ondes.mauvaise-conversion",
        "retard lu au premier maximum": "inattention",
        "rapport inversé": "ondes.calcul-relations",
        "distance L prise pour λ": "ondes.t-lambda-confondues",
      },
    },
    "per-diffraction": {
      capacites: ["pc-pc 1.1.2.4", "pc-sm 1.1.2.4", "pc-svt 1.1.2.4", "pc-pc 1.1.2.5", "pc-sm 1.1.2.5", "pc-svt 1.1.2.5", "pc-pc 1.1.2.7", "pc-sm 1.1.2.7", "pc-svt 1.1.2.7", "pc-pc 1.1.2.8", "pc-sm 1.1.2.8", "pc-svt 1.1.2.8"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "crêtes comptées au lieu des intervalles": "ondes.calcul-relations",
        "la diffraction change λ, N ou v": "ondes.diff-change-grandeurs",
        "l’ouverture décide seule": "ondes.diff-ouverture-seule",
        "récepteur sur l’axe ou devant l’ouverture": "ondes.recepteur-axe",
        "condition de diffraction inversée": "ondes.diff-condition-inversee",
        "petite ouverture, faisceau fin": "ondes.diff-faisceau-fin",
        "étalement maximal quand a est proche de λ": "ondes.etalement-proche-lambda",
      },
    },
    "per-dispersif": {
      capacites: ["pc-pc 1.1.2.6", "pc-sm 1.1.2.6", "pc-svt 1.1.2.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "kHz, ms ou cm non convertis": "ondes.mauvaise-conversion",
        "v constante du milieu, quelle que soit N": "ondes.disp-v-constante",
        "dispersif pris pour amortissant": "ondes.disp-attenue",
        "longueur d’onde qui change prise pour dispersion": "ondes.disp-v-constante",
        "la fréquence change dans un milieu dispersif": "ondes.disp-frequence-change",
      },
    },
    "per-phase": {
      capacites: ["pc-svt 1.1.1.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "entier plus demi pris pour la concordance": "ondes.phase-concordance",
        "aucun cas particulier": "ondes.phase-concordance",
        "nombre entier de λ pris pour l’opposition": "ondes.phase-concordance",
        "quart de longueur d’onde pris pour la concordance": "ondes.phase-concordance",
        "quart de longueur d’onde pris pour l’opposition": "ondes.phase-concordance",
      },
    },
    "per-probleme": {
      capacites: ["pc-pc 1.1.2.3", "pc-sm 1.1.2.3", "pc-svt 1.1.2.3", "pc-pc 1.1.2.4", "pc-sm 1.1.2.4", "pc-svt 1.1.2.4"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "inégalité retournée": "ondes.diff-condition-inversee",
        "v·a au lieu de v/a": "ondes.calcul-relations",
        "kHz, ms ou cm non convertis": "ondes.mauvaise-conversion",
        "τ/T pris pour τ": "ondes.periode-varie-distance",
      },
    },
  },
};
