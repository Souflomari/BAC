/**
 * Catalogue d'apprentissage de la leçon `evolution-spontanee` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/evolution-spontanee-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/evolution-spontanee.js` (les libellés `erreur`,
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

const QR = ["pc-pc 2.3.1.1", "pc-sm 2.3.1.1", "pc-svt 2.3.6.1"];
const CRIT = ["pc-pc 2.3.1.2", "pc-sm 2.3.1.2", "pc-svt 2.3.6.2"];
const CRQR = ["pc-pc 2.3.1.1", "pc-sm 2.3.1.1", "pc-svt 2.3.6.1", "pc-pc 2.3.1.2", "pc-sm 2.3.1.2", "pc-svt 2.3.6.2"];

export const EVOLUTION_SPONTANEE: CatalogueLecon = {
  lecon: "evolution-spontanee",
  matiere: "physique",
  signature:
    "melange-pari,question,sav-test,sav-qr,qri-calc,qr-glisse,qr-route,egal-k,sous-k-pari,deux-melanges,critere,qr-ou-k,curseur,ajout,retour,retour-transfert,rappel,volumes,redox-qr,redox-sens,redox-qui,ni-final,vitesse,bac,bac-ed,bac-2a,bac-2b,bac-2c,bac-redige,q1,q2,q3,fin",
  questions: {
    "melange-pari": { capacites: [], juste: null, options: [{ t: "de l’acide benzoïque se forme.", e: "aucune" }, { t: "rien ne change.", e: "aucune" }, { t: "de l’acide éthanoïque se forme.", e: "aucune" }] },
    "sav-test": { capacites: [], juste: 0, options: [{ t: "0,25", e: "aucune" }, { t: "4,0", e: "ab.k-couples-inverse" }, { t: "0,60", e: "ab.k-egal-delta-pk" }] },
    "sav-qr": { capacites: QR, juste: 0, options: [{ t: "[CH₃COO⁻][C₆H₅COOH] / ([CH₃COOH]", e: "aucune" }, { t: "[CH₃COOH][C₆H₅COO⁻] / ([CH₃COO⁻]", e: "ab.qr-inverse" }, { t: "[CH₃COO⁻][C₆H₅COO⁻] / ([CH₃COOH]", e: "es.bases-numerateur" }] },
    "qri-calc": { capacites: QR, juste: 0, options: [{ t: "1,0", e: "aucune" }, { t: "0,25", e: "ab.confond-qr-et-k" }, { t: "1,0 × 10−2", e: "ab.qr-carre-oublie" }] },
    "qr-glisse": { capacites: CRIT, juste: 0, options: [{ t: "sur la marque K", e: "aucune" }, { t: "tout près de zéro", e: "aucune" }, { t: "à mi-chemin entre le départ et K", e: "aucune" }] },
    "qr-route": { capacites: QR, juste: 0, options: [{ t: "0,44", e: "aucune" }, { t: "0,67", e: "ab.qr-carre-oublie" }, { t: "0,25", e: "ab.confond-qr-et-k" }] },
    "egal-k": { capacites: CRIT, juste: 0, options: [{ t: "les deux sens continuent, à la m", e: "aucune" }, { t: "plus aucune molécule ne réagit", e: "tnt.equilibre-fige" }, { t: "seul le sens direct (1) se pours", e: "tnt.equilibre-fige" }] },
    "sous-k-pari": { capacites: [], juste: null, options: [{ t: "monte jusqu’à K", e: "aucune" }, { t: "monte jusqu’à 1", e: "aucune" }, { t: "descend, comme dans l’énigme", e: "aucune" }] },
    critere: { capacites: CRIT, juste: 0, options: [{ t: "le sens direct (1)", e: "aucune" }, { t: "le sens inverse (2)", e: "es.seuil-un" }, { t: "aucun des deux", e: "aucune" }] },
    "qr-ou-k": { capacites: CRIT, juste: 0, options: [{ t: "Qr,i double ; K reste 0,25", e: "aucune" }, { t: "Qr,i reste 1,0 ; K double", e: "es.k-suit-melange" }, { t: "Qr,i est divisé par 2 ; K est di", e: "ab.qr-inverse" }] },
    ajout: { capacites: [], juste: null, options: [{ t: "dans le sens direct : Qr,i passe", e: "aucune" }, { t: "dans le sens inverse : Qr,i rest", e: "aucune" }, { t: "dans aucun sens : Qr,i devient é", e: "aucune" }] },
    "retour-transfert": { capacites: CRIT, juste: 0, options: [{ t: "de l’acide benzoïque", e: "aucune" }, { t: "de l’acide éthanoïque", e: "es.sens-ecriture" }, { t: "ni l’un ni l’autre", e: "es.ajout-compense" }] },
    rappel: { capacites: CRIT, juste: 0, options: [{ t: "diminue jusqu’à 0,25", e: "aucune" }, { t: "augmente au-delà de 5,0", e: "es.critere-envers" }, { t: "diminue jusqu’à la graduation 1", e: "es.seuil-un" }] },
    volumes: { capacites: QR, juste: 0, options: [{ t: "0,040", e: "aucune" }, { t: "1,0", e: "es.flacons-pour-melange" }, { t: "25", e: "ab.qr-inverse" }] },
    "redox-qr": { capacites: QR, juste: 0, options: [{ t: "[Zn²⁺] / [Ni²⁺]", e: "aucune" }, { t: "[Zn²⁺][Ni] / ([Ni²⁺][Zn])", e: "ab.qr-solides" }, { t: "[Ni²⁺] / [Zn²⁺]", e: "ab.qr-inverse" }] },
    "redox-sens": { capacites: CRIT, juste: 0, options: [{ t: "dans le sens direct (1)", e: "aucune" }, { t: "dans le sens inverse (2)", e: "es.seuil-un" }, { t: "dans aucun des deux", e: "aucune" }] },
    "redox-qui": { capacites: [], juste: 0, options: [{ t: "cède deux électrons : il est oxy", e: "aucune" }, { t: "cède deux électrons : il est réd", e: "es.oxyde-reduit" }, { t: "capte deux électrons : il est ré", e: "es.oxyde-reduit" }] },
    "ni-final": { capacites: CRIT, juste: 0, options: [{ t: "environ 1,1 × 10−20 mol·L⁻¹", e: "aucune" }, { t: "environ 1,0 × 10−18 mol·L⁻¹", e: "aucune" }, { t: "environ 5,0 × 10−4 mol·L⁻¹", e: "aucune" }] },
    vitesse: { capacites: CRIT, juste: 0, options: [{ t: "ne la prévoit pas", e: "aucune" }, { t: "la prévoit rapide", e: "es.spontane-rapide" }, { t: "la prévoit immédiate", e: "es.spontane-rapide" }] },
    bac: { capacites: CRIT, juste: 0, options: [{ t: "écrire Qr,i à l’état initial", e: "aucune" }, { t: "comparer directement K à 1", e: "es.k-seul" }, { t: "chercher le métal le plus réacti", e: "es.metal-reactif" }] },
    "bac-2a": { capacites: QR, juste: 0, options: [{ t: "[Al³⁺]i2 / [Cu²⁺]i3", e: "aucune" }, { t: "[Al³⁺]i / [Cu²⁺]i", e: "ab.coef-oublie" }, { t: "[Cu²⁺]i3 / [Al³⁺]i2", e: "ab.qr-inverse" }] },
    "bac-2b": { capacites: QR, juste: 0, options: [{ t: "1,5", e: "aucune" }, { t: "1,0", e: "es.exposants-mal-simplifies" }, { t: "0,65", e: "es.exposants-mal-simplifies" }] },
    "bac-2c": { capacites: CRIT, juste: 0, options: [{ t: "le sens direct (1)", e: "aucune" }, { t: "le sens inverse (2)", e: "es.seuil-un" }, { t: "aucun des deux", e: "es.egalite-equilibre" }] },
    q1: { capacites: CRIT, juste: 0, options: [{ t: "elle lit le critère à l’envers", e: "aucune" }, { t: "elle devait lire le sens sur K s", e: "es.k-seul" }, { t: "elle oublie Zn et Ni solides dan", e: "ab.qr-solides" }] },
    q2: { capacites: QR, juste: 0, options: [{ t: "elle oublie les coefficients en", e: "aucune" }, { t: "elle oublie Al et Cu solides dan", e: "aucune" }, { t: "elle met les réactifs en haut", e: "aucune" }] },
    q3: { capacites: CRIT, juste: 0, options: [{ t: "elle compare Qr,i à 1 au lieu de", e: "aucune" }, { t: "elle lit le critère à l’envers", e: "aucune" }, { t: "elle devait regarder K seul : K", e: "es.k-seul" }] },
  },
  gabarits: {
    "es-qr": {
      capacites: ["pc-pc 2.3.1.1", "pc-sm 2.3.1.1", "pc-svt 2.3.6.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "solide écrit dans $Q_r$": "ab.qr-solides",
        "quotient renversé": "ab.qr-inverse",
        "coefficients oubliés en exposants": "ab.coef-oublie",
        "coefficient mis en facteur": "ab.coef-facteur",
        "bases au numérateur et acides au dénominateur": "es.bases-numerateur",
      },
    },
    "es-melange": {
      capacites: ["pc-pc 2.3.1.1", "pc-sm 2.3.1.1", "pc-svt 2.3.6.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "concentration prise pour une quantité de matière": "aucune",
        "concentrations des flacons prises pour celles du mélange": "es.flacons-pour-melange",
        "volume total oublié : quantités à la place des concentrations": "aucune",
        "quotient renversé": "ab.qr-inverse",
      },
    },
    "es-sens": {
      capacites: ["pc-pc 2.3.1.2", "pc-sm 2.3.1.2", "pc-svt 2.3.6.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "critère lu à l’envers": "es.critere-envers",
        "$Q_r$ pris égal à $K$ à tout instant": "ab.confond-qr-et-k",
        "$Q_r$ censé tendre vers 1": "es.seuil-un",
        "quotient renversé": "ab.qr-inverse",
        "le seuil pris égal à 1": "es.seuil-un",
        "évolution prévue alors que $Q_{r,i}=K$": "aucune",
      },
    },
    "es-couples": {
      capacites: ["pc-pc 2.3.1.1", "pc-sm 2.3.1.1", "pc-svt 2.3.6.1", "pc-pc 2.3.1.2", "pc-sm 2.3.1.2", "pc-svt 2.3.6.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "$K$ renversé": "ab.k-couples-inverse",
        "écart des $pK_A$ pris pour $K$": "ab.k-egal-delta-pk",
        "quotient renversé": "ab.qr-inverse",
        "volume mal placé": "aucune",
        "$Q_r$ pris égal à $K$ à tout instant": "ab.confond-qr-et-k",
        "critère lu à l’envers": "es.critere-envers",
        "espèces formées échangées": "aucune",
      },
    },
    "es-ajout": {
      capacites: ["pc-pc 2.3.1.1", "pc-sm 2.3.1.1", "pc-svt 2.3.6.1", "pc-pc 2.3.1.2", "pc-sm 2.3.1.2", "pc-svt 2.3.6.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "$Q_r$ non recalculé après l’opération": "aucune",
        "critère lu à l’envers": "es.critere-envers",
        "l’ajout « compense »": "es.ajout-compense",
        "$Q_r$ pris égal à $K$ à tout instant": "ab.confond-qr-et-k",
        "$K$ censé suivre le mélange": "es.k-suit-melange",
        "l’espèce ajoutée imposerait le sens": "es.ajout-impose",
        "le seuil pris égal à 1": "es.seuil-un",
      },
    },
    "es-echelle": {
      capacites: ["pc-pc 2.3.1.2", "pc-sm 2.3.1.2", "pc-svt 2.3.6.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "« spontané » pris pour « rapide »": "es.spontane-rapide",
        "le sens se prédit seulement en observant": "aucune",
        "le sens fixé par l’écriture": "es.sens-ecriture",
        "$Q_r$ censé ne pas s’arrêter": "aucune",
        "le seuil pris égal à 1": "es.seuil-un",
        "à l’équilibre, plus rien ne réagit": "tnt.equilibre-fige",
        "une seule des deux réactions continue": "tnt.equilibre-fige",
        "critère lu à l’envers": "es.critere-envers",
      },
    },
    "es-bac": {
      capacites: ["pc-pc 2.3.1.1", "pc-sm 2.3.1.1", "pc-svt 2.3.6.1", "pc-pc 2.3.1.2", "pc-sm 2.3.1.2", "pc-svt 2.3.6.2"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "le métal le plus réactif décide": "es.metal-reactif",
        "le sens lu sur $K$ seul": "es.k-seul",
        "quotient renversé": "ab.qr-inverse",
        "solide écrit dans $Q_r$": "ab.qr-solides",
        "le seuil pris égal à 1": "es.seuil-un",
        "critère lu à l’envers": "es.critere-envers",
        "oxydé et réduit inversés": "es.oxyde-reduit",
        "coefficients oubliés en exposants": "ab.coef-oublie",
        "deux concentrations égales prises pour l’équilibre": "es.egalite-equilibre",
        "puissances mal simplifiées": "es.exposants-mal-simplifies",
        "$Q_r$ pris égal à $K$ à tout instant": "ab.confond-qr-et-k",
      },
    },
  },
};
