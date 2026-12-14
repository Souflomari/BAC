/**
 * Catalogue d'apprentissage de la leçon `complexes-4` (format v3)
 * et de ses 5 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/complexes-4-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/complexes-4.js` (les libellés `erreur`,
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

const RAC = ["maths-sm 2.2.7", "maths-sm 2.2.1", "maths-sm 2.2.3"];
const TRI = ["maths-sm 2.2.4", "maths-sm 2.2.1", "maths-sm 2.2.3"];
const CMP = ["maths-sm 2.2.8", "maths-sm 2.2.9"];
const GEO = ["maths-sm 2.2.2", "maths-sm 2.2.3", "maths-sm 2.2.10"];
const BARY = ["maths-sm 2.2.2"];
const BAC = ["maths-sm 2.2.1", "maths-sm 2.2.2", "maths-sm 2.2.9", "maths-sm 2.2.10"];

export const COMPLEXES_4: CatalogueLecon = {
  lecon: "complexes-4",
  matiere: "maths",
  signature:
    "sav-test,sav-rappel,polygone-pari,polygone-curseur,racines-unite,racines-j,racines-a,developper,moitie,moitie-signe,transformation,difference,rappel,retour,composee-regle,composee-rot,composee-trans,composee-homo,centre-deux-points,angle-droit,cocyclique,barycentre,bac,bac-a,bac-a-2,bac-copie,bac-2,bac-2-b,bac-2-c,q1,q2,q3,q4,fin",
  questions: {
    "sav-test": { capacites: [], juste: 0, options: [{ t: "ei2π/3", e: "aucune" }, { t: "4eiπ/6", e: "cx4.moivre-faux" }, { t: "eiπ/24", e: "cx4.moivre-faux" }] },
    "polygone-pari": { capacites: [], juste: null, options: [{ t: "une seule", e: "aucune" }, { t: "deux", e: "aucune" }, { t: "trois", e: "aucune" }, { t: "une infinité", e: "aucune" }] },
    "racines-unite": { capacites: RAC, juste: 0, options: [{ t: "ei2kπ/n, k ∈ {0, …, n − 1}", e: "aucune" }, { t: "eikπ/n, k ∈ {0, …, n − 1}", e: "cx4.racines-pas" }, { t: "eikπ/n, k ∈ {0, …, n}", e: "cx4.racines-pas" }] },
    "racines-j": { capacites: RAC, juste: 0, options: [{ t: "0", e: "aucune" }, { t: "2", e: "cx4.cos-signe" }, { t: "1 + √3 i", e: "cx4.somme-diff-conj" }] },
    "racines-a": { capacites: RAC, juste: 0, options: [{ t: "2ei(π/6 + 2kπ/3), k ∈ {0, 1, 2}", e: "aucune" }, { t: "2ei(π/2 + 2kπ/3), k ∈ {0, 1, 2}", e: "cx4.racines-argument" }, { t: "8ei(π/2 + 2kπ/3), k ∈ {0, 1, 2}", e: "cx4.racines-module" }] },
    developper: { capacites: TRI, juste: 0, options: [{ t: "cos³x − 3cos x sin²x", e: "aucune" }, { t: "cos³x + 3cos x sin²x", e: "cx4.i-carre-oublie" }, { t: "cos³x", e: "cx4.partie-reelle-cube" }] },
    moitie: { capacites: TRI, juste: 1, options: [{ t: "module 2, argument 2π/3", e: "cx4.somme-comme-produit" }, { t: "module 1, argument π/3", e: "aucune" }, { t: "module 1, argument 2π/3", e: "cx4.angle-moitie-perdu" }] },
    "moitie-signe": { capacites: TRI, juste: 0, options: [{ t: "module 1, argument −π/3", e: "aucune" }, { t: "module −1, argument 2π/3", e: "cx4.signe-demi-angle" }, { t: "module 1, argument −2π/3", e: "cx4.arg-oppose-conjugue" }] },
    transformation: { capacites: TRI, juste: 0, options: [{ t: "2cos((x + y)/2)cos((x − y)/2)", e: "aucune" }, { t: "cos((x + y)/2)cos((x − y)/2)", e: "inattention" }, { t: "2sin((x + y)/2)cos((x − y)/2)", e: "cx4.cos-sin-echanges" }] },
    difference: { capacites: TRI, juste: 0, options: [{ t: "2i sin((x − y)/2)ei(x + y)/2", e: "aucune" }, { t: "2 sin((x − y)/2)ei(x + y)/2", e: "cx4.i-oublie-difference" }, { t: "2cos((x − y)/2)ei(x + y)/2", e: "cx4.somme-diff-conj" }] },
    rappel: { capacites: RAC, juste: 0, options: [{ t: "8 solutions, écart π/4", e: "aucune" }, { t: "8 solutions, écart π/8", e: "cx4.racines-pas" }, { t: "2 solutions, écart π", e: "cx4.racines-reelles-seules" }] },
    retour: { capacites: BAC, juste: 1, options: [{ t: "n = 24k", e: "cx4.argument-modulo" }, { t: "n = 12k", e: "aucune" }, { t: "n = 12k + 6", e: "cx4.reel-imaginaire-confondus" }] },
    "composee-regle": { capacites: CMP, juste: 0, options: [{ t: "les angles s’ajoutent, les rappo", e: "aucune" }, { t: "les angles se multiplient, les r", e: "cx4.composee-roles" }, { t: "les angles s’ajoutent, les rappo", e: "cx4.coefficients-additionnes" }] },
    "composee-rot": { capacites: CMP, juste: 0, options: [{ t: "la translation de vecteur d’affi", e: "aucune" }, { t: "la translation de vecteur d’affi", e: "cx4.composee-sens" }, { t: "la translation de vecteur d’affi", e: "cx4.composee-centre-origine" }] },
    "composee-trans": { capacites: CMP, juste: 0, options: [{ t: "la rotation d’angle π/2 et de ce", e: "aucune" }, { t: "la rotation d’angle π/2 et de ce", e: "cx4.composee-centre-origine" }, { t: "la translation de vecteur d’affi", e: "cx4.composee-derniere" }] },
    "composee-homo": { capacites: CMP, juste: 0, options: [{ t: "−2i", e: "aucune" }, { t: "2i", e: "cx4.rapport-signe-perdu" }, { t: "−2 + i", e: "cx4.coefficients-additionnes" }] },
    "centre-deux-points": { capacites: CMP, juste: 0, options: [{ t: "a − p = i(b − p)", e: "aucune" }, { t: "b − p = i(a − p)", e: "cx4.rotation-image-antecedent" }, { t: "a = i(b − p)", e: "cx4.rotation-constante-oubliee" }] },
    "angle-droit": { capacites: GEO, juste: 0, options: [{ t: "le cercle de diamètre [AB], priv", e: "aucune" }, { t: "la médiatrice de [AB], passant p", e: "cx4.lieux-argument" }, { t: "la droite (AB), privée de A et d", e: "cx4.lieux-argument" }] },
    cocyclique: { capacites: GEO, juste: 0, options: [{ t: "un réel non nul", e: "aucune" }, { t: "un imaginaire pur non nul", e: "cx4.reel-imaginaire-confondus" }, { t: "de module 1", e: "cx4.module-lu-argument" }] },
    barycentre: { capacites: BARY, juste: 0, options: [{ t: "3 + (1/2)i", e: "aucune" }, { t: "1 + (3/2)i", e: "cx4.barycentre-poids-echanges" }, { t: "6 + i", e: "cx4.barycentre-division" }] },
    bac: { capacites: BAC, juste: 0, options: [{ t: "p − d et q − d écrits avec a, b,", e: "aucune" }, { t: "module et argument de p − d, pui", e: "cx4.attaque-de-front" }, { t: "a, b, c remplacés par les valeur", e: "cx4.cas-particulier-preuve" }] },
    "bac-a-2": { capacites: BAC, juste: 0, options: [{ t: "((p − k)/(q − k)) ÷ ((p − d)/(q", e: "aucune" }, { t: "((p − k)/(q − k)) ÷ ((p − d)/(q", e: "cx4.reel-imaginaire-confondus" }, { t: "(p − k)/(q − k) − (p − d)/(q − d", e: "cx4.deux-quotients-egaux" }] },
    "bac-2": { capacites: BAC, juste: 0, options: [{ t: "ω(1 − i) = 1", e: "aucune" }, { t: "ω(1 + i) = 1", e: "cx4.composee-sens" }, { t: "ω(1 − i) = −1", e: "cx4.composee-terme-constant" }] },
    "bac-2-b": { capacites: BAC, juste: 0, options: [{ t: "z1 − ω = i(z2 − ω)", e: "aucune" }, { t: "z2 − ω = i(z1 − ω)", e: "cx4.rotation-image-antecedent" }, { t: "z1 − ω = −i(z2 − ω)", e: "cx4.composee-sens" }] },
    "bac-2-c": { capacites: BAC, juste: 0, options: [{ t: "i(m − 1)/(m − i) réel", e: "aucune" }, { t: "i(m − 1)/(m − i) imaginaire pur", e: "cx4.reel-imaginaire-confondus" }, { t: "i(m − 1)/(m − i) de module 1", e: "cx4.module-lu-argument" }] },
    q1: { capacites: GEO, juste: 0, options: [{ t: "la condition « A, B, C non align", e: "aucune" }, { t: "le nombre devait être imaginaire", e: "cx4.reel-imaginaire-confondus" }, { t: "le nombre devait être de module", e: "cx4.module-lu-argument" }] },
    q2: { capacites: CMP, juste: 0, options: [{ t: "le rapport 3i n’est pas réel : r", e: "aucune" }, { t: "le centre est O : l’écriture est", e: "cx4.composee-centre-origine" }, { t: "le rapport est −3i : seul le sig", e: "cx4.rapport-complexe" }] },
    q3: { capacites: GEO, juste: 0, options: [{ t: "c’est le cercle de diamètre [AB]", e: "aucune" }, { t: "c’est la droite (AB), privée de", e: "cx4.lieux-argument" }, { t: "c’est le cercle de centre A et d", e: "cx4.lieux-argument" }] },
    q4: { capacites: TRI, juste: 0, options: [{ t: "module √2, argument −π/4", e: "aucune" }, { t: "module √2, argument 3π/4", e: "cx4.signe-demi-angle" }, { t: "module 2, argument 3π/4", e: "cx4.somme-comme-produit" }] },
  },
  gabarits: {
    "racines-n": {
      capacites: ["maths-sm 2.2.7", "maths-sm 2.2.1", "maths-sm 2.2.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "module gardé à R au lieu de sa racine n-ième": "cx4.racines-module",
        "racine carrée prise pour la racine n-ième": "cx4.racines-module",
        "nombre de solutions diminué de 1": "cx4.racines-nombre",
        "une seule solution comptée": "cx4.racines-nombre",
        "écart π/n au lieu de 2π/n": "cx4.racines-pas",
        "argument non divisé par n": "cx4.racines-argument",
        "centre du polygone pris en a": "cx4.racines-centre-polygone",
        "rayon du polygone pris égal à |a|": "cx4.racines-module",
        "module divisé par n au lieu de sa racine n-ième": "cx4.racines-module",
        "nombre de solutions doublé": "cx4.racines-nombre",
        "nombre de solutions augmenté de 1": "cx4.racines-nombre",
      },
    },
    "developper-transformer": {
      capacites: ["maths-sm 2.2.4", "maths-sm 2.2.1", "maths-sm 2.2.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "angle moitié perdu": "cx4.angle-moitie-perdu",
        "cos et sin intervertis": "cx4.cos-sin-echanges",
        "différence traitée comme une somme": "cx4.somme-diff-conj",
        "i oublié dans une différence": "cx4.i-oublie-difference",
        "somme traitée comme un produit": "cx4.somme-comme-produit",
        "partie réelle d’une puissance prise pour la puissance de la partie réelle": "cx4.partie-reelle-cube",
        "i² oublié en développant": "cx4.i-carre-oublie",
        "i³ pris pour i": "cx4.i-carre-oublie",
        "terme en i³ oublié": "aucune",
        "arg(−z) pris pour −arg z": "cx4.arg-oppose-conjugue",
        "signe de 2cos(θ/2) non corrigé": "cx4.signe-demi-angle",
        "partie réelle prise pour la partie imaginaire": "cx4.cos-sin-echanges",
      },
    },
    "composees": {
      capacites: ["maths-sm 2.2.8", "maths-sm 2.2.9"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "signe du terme constant inversé": "cx4.composee-terme-constant",
        "nature de la dernière transformation": "cx4.composee-derniere",
        "terme constant oublié": "cx4.rotation-constante-oubliee",
        "image et antécédent échangés": "cx4.rotation-image-antecedent",
        "centre d’une des transformations pris pour celui de la composée": "cx4.composee-centre-origine",
        "coefficients additionnés": "cx4.coefficients-additionnes",
        "vecteur de la translation opposé": "cx4.composee-terme-constant",
      },
    },
    "cercle-cocyclicite": {
      capacites: ["maths-sm 2.2.2", "maths-sm 2.2.3", "maths-sm 2.2.10"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "cercle et droite confondus": "cx4.lieux-argument",
        "module lu à la place de l’argument": "cx4.module-lu-argument",
        "différence au lieu du quotient": "aucune",
        "quotient renversé": "aucune",
        "conclusion inversée": "aucune",
        "réel et imaginaire pur confondus": "cx4.reel-imaginaire-confondus",
      },
    },
    "barycentre": {
      capacites: ["maths-sm 2.2.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "division par le nombre de points": "cx4.barycentre-division",
        "poids échangés": "cx4.barycentre-poids-echanges",
        "poids oublié": "aucune",
        "signe d’un poids négatif perdu": "inattention",
      },
    },
  },
};
