/**
 * Catalogue d'apprentissage de la leçon `complexes-3` (format v3)
 * et de ses 5 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/complexes-3-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/complexes-3.js` (les libellés `erreur`,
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

const EUL = ["maths-sexp 2.4.1", "maths-sexp 2.4.3", "maths-sm 2.2.1", "maths-sm 2.2.4"];
const LIN = ["maths-sexp 2.4.3", "maths-sm 2.2.4"];
const GEO = ["maths-sexp 2.4.4", "maths-sexp 2.4.7", "maths-sm 2.2.2", "maths-sm 2.2.3", "maths-sm 2.2.10"];
const ARG = ["maths-sexp 2.4.1", "maths-sexp 2.4.2", "maths-sm 2.2.1", "maths-sm 2.2.4"];

export const COMPLEXES_3: CatalogueLecon = {
  lecon: "complexes-3",
  matiere: "maths",
  signature:
    "sav-test,sav-rappel,onde-pari,onde-curseur,euler-somme,euler-diff,euler-nom,carre,sin-carre,lin-nom,rappel,retour-cube,mediatrice,mediatrice-calc,cercle-module,bac,bac-a,bac-b,bac-copie,bac-2,bac-2-b,q1,q2,q3,q4,fin",
  questions: {
    "sav-test": { capacites: [], juste: 0, options: [{ t: "e−iπ/3", e: "aucune" }, { t: "−eiπ/3", e: "cx2.conj-oppose-arg" }, { t: "ei2π/3", e: "cx2.conj-oppose-arg" }] },
    "onde-pari": { capacites: [], juste: null, options: [{ t: "plus petite période 2π, valeurs", e: "aucune" }, { t: "plus petite période π, valeurs e", e: "aucune" }, { t: "plus petite période π, valeurs e", e: "aucune" }, { t: "plus petite période 2π, valeurs", e: "aucune" }] },
    "euler-somme": { capacites: EUL, juste: 1, options: [{ t: "1", e: "cx3.somme-produit-exp" }, { t: "√2", e: "aucune" }, { t: "i√2", e: "cx3.somme-diff-confondues" }] },
    "euler-diff": { capacites: EUL, juste: 1, options: [{ t: "2 sin x", e: "cx3.i-perdu" }, { t: "2i sin x", e: "aucune" }, { t: "−2i sin x", e: "cx3.difference-ordre" }] },
    carre: { capacites: LIN, juste: 0, options: [{ t: "= (2 + 2cos 2x)/4", e: "aucune" }, { t: "= (2 + cos 2x)/4", e: "cx3.deux-euler-oublie" }, { t: "= (2cos 2x)/4", e: "cx3.produit-exp-nul" }] },
    "sin-carre": { capacites: LIN, juste: 0, options: [{ t: "= (2cos 2x − 2)/(−4)", e: "aucune" }, { t: "= (2cos 2x − 2)/4", e: "cx3.linearisation-facteur" }, { t: "= (2cos 2x + 2)/4", e: "cx3.cos-recopie-sin" }] },
    rappel: { capacites: EUL, juste: 0, options: [{ t: "2i sin 3x", e: "aucune" }, { t: "2i sin³x", e: "cx3.puissance-angle-multiple" }, { t: "2 sin 3x", e: "cx3.i-perdu" }] },
    "retour-cube": { capacites: LIN, juste: 1, options: [{ t: "= (cos 3x + 3cos x)/8", e: "cx3.deux-euler-oublie" }, { t: "= (2cos 3x + 6cos x)/8", e: "aucune" }, { t: "= cos 3x + 3cos x", e: "cx3.linearisation-facteur" }] },
    mediatrice: { capacites: GEO, juste: 1, options: [{ t: "le cercle de diamètre [AB]", e: "cx3.lieux-confondus" }, { t: "la médiatrice de [AB]", e: "aucune" }, { t: "la droite (AB)", e: "cx3.lieux-confondus" }] },
    "mediatrice-calc": { capacites: GEO, juste: 1, options: [{ t: "la droite d’équation y = x", e: "cx3.module-signe-lu" }, { t: "la droite d’équation y = −x", e: "aucune" }, { t: "la droite d’équation y = x + 2", e: "cx3.lieux-confondus" }] },
    "cercle-module": { capacites: GEO, juste: 1, options: [{ t: "le cercle de centre le point d’a", e: "cx3.facteur-rayon" }, { t: "le cercle de centre le point d’a", e: "aucune" }, { t: "le cercle de centre le point d’a", e: "cx3.facteur-rayon" }] },
    bac: { capacites: ARG, juste: 0, options: [{ t: "écrire a = 4b/c, puis prendre le", e: "aucune" }, { t: "chercher le module et un argumen", e: "cx3.attaque-de-front" }, { t: "développer 4(cos π/12 + i sin π/", e: "cx2.montrer-par-le-resultat" }] },
    "bac-b": { capacites: ARG, juste: 1, options: [{ t: "(√6 − √2)/16", e: "cx3.identification-module" }, { t: "(√6 + √2)/4", e: "aucune" }, { t: "(√6 − √2)/4", e: "cx2.cos-sin-inverses" }] },
    "bac-2": { capacites: ARG, juste: 0, options: [{ t: "√2e−iπ/4", e: "aucune" }, { t: "√2eiπ/4", e: "cx2.arg-operation-fausse" }, { t: "2eiπ/4", e: "cx3.module-somme-parties" }] },
    "bac-2-b": { capacites: ARG, juste: 1, options: [{ t: "(√3 + 1)/(√3 − 1)", e: "cx2.cos-sin-inverses" }, { t: "(√3 − 1)/(√3 + 1)", e: "aucune" }, { t: "(√3 + 1)/(2√2)", e: "cx3.identification-module" }] },
    q1: { capacites: GEO, juste: 1, options: [{ t: "le centre est le point d’affixe", e: "cx3.module-signe-lu" }, { t: "le rayon est 4 : 2|z − (−2 + i)|", e: "aucune" }, { t: "le rayon est 16 : on multiplie 8", e: "cx3.facteur-rayon" }] },
    q2: { capacites: GEO, juste: 1, options: [{ t: "B a pour affixe i : |z + i| s’éc", e: "cx3.module-signe-lu" }, { t: "aucune erreur : |z + i| = |z − (", e: "aucune" }, { t: "le lieu est le cercle de diamètr", e: "cx3.lieux-confondus" }] },
    q3: { capacites: LIN, juste: 1, options: [{ t: "le −2 devait être +2 : sin²x = ½", e: "cx3.cos-recopie-sin" }, { t: "(2i)² vaut −4 : sin²x = ½ − ½cos", e: "aucune" }, { t: "e2ix + e−2ix vaut cos 2x : sin²x", e: "cx3.deux-euler-oublie" }] },
    q4: { capacites: ARG, juste: 1, options: [{ t: "cos et sin sont intervertis : co", e: "cx2.cos-sin-inverses" }, { t: "il faut diviser par le module 2", e: "aucune" }, { t: "il faut diviser par 4 : cos π/12", e: "cx3.identification-module" }] },
  },
  gabarits: {
    "euler": {
      capacites: ["maths-sexp 2.4.1", "maths-sexp 2.4.3", "maths-sm 2.2.1", "maths-sm 2.2.4"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "règle du produit appliquée à la somme": "cx3.somme-produit-exp",
        "2 d’Euler oublié": "cx3.deux-euler-oublie",
        "différence prise dans l’autre ordre": "cx3.difference-ordre",
        "i perdu dans la différence": "cx3.i-perdu",
        "opposé pris pour le conjugué": "cx2.conj-oppose-arg",
        "opposé du conjugué pris pour le conjugué": "cx2.conj-oppose-arg",
        "dénominateur 2i de sin utilisé pour cos": "cx3.formules-euler-confondues",
        "somme et différence échangées": "cx3.somme-diff-confondues",
        "signe plus pris pour le signe moins dans sin": "cx3.formules-euler-confondues",
        "2i oublié dans la formule du sinus": "cx3.formules-euler-confondues",
      },
    },
    "lineariser": {
      capacites: ["maths-sexp 2.4.3", "maths-sm 2.2.4"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "dénominateur $2^n$ oublié": "cx3.linearisation-facteur",
        "2 d’Euler oublié en regroupant": "cx3.deux-euler-oublie",
        "puissance lue comme un angle multiplié": "cx3.puissance-angle-multiple",
        "binôme 1, 1, 1, 1 au lieu de 1, 3, 3, 1": "cx3.binome-faux",
        "i perdu dans 2i sin kx": "cx3.i-perdu",
        "signe de (2i)³ perdu": "cx3.linearisation-facteur",
        "$e^{ix}e^{-ix}$ pris pour 0": "cx3.produit-exp-nul",
        "formule de cos² recopiée pour sin²": "cx3.cos-recopie-sin",
        "$(2i)^n$ pris pour $2^n$ dans un sinus": "cx3.linearisation-facteur",
      },
    },
    "mediatrice": {
      capacites: ["maths-sexp 2.4.4", "maths-sexp 2.4.7", "maths-sm 2.2.2", "maths-sm 2.2.3", "maths-sm 2.2.10"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "signe de l’affixe lu à l’envers": "cx3.module-signe-lu",
        "droite (AB) confondue avec la médiatrice": "cx3.lieux-confondus",
        "cercle de diamètre confondu avec la médiatrice": "cx3.lieux-confondus",
        "médiatrice du segment aux affixes de signe changé": "cx3.module-signe-lu",
      },
    },
    "cercle-module": {
      capacites: ["maths-sexp 2.4.4", "maths-sexp 2.4.7", "maths-sm 2.2.3", "maths-sm 2.2.10"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "centre de signe faux": "cx3.module-signe-lu",
        "facteur non divisé dans le centre": "cx3.facteur-rayon",
        "rayon multiplié par le facteur": "cx3.facteur-rayon",
        "facteur divisé deux fois": "cx3.facteur-rayon",
        "centre et rayon échangés": "cx3.centre-rayon-echanges",
        "rayon pris dans l’affixe du centre": "cx3.centre-rayon-echanges",
        "centre w au lieu de w barre": "cx3.conjugue-dans-module",
        "rayon pris pour son carré": "aucune",
        "rayon confondu avec |w|": "aucune",
        "rayon non divisé par le facteur": "cx3.facteur-rayon",
      },
    },
    "valeur-exacte": {
      capacites: ["maths-sexp 2.4.1", "maths-sexp 2.4.2", "maths-sm 2.2.1", "maths-sm 2.2.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "modules retranchés dans un quotient": "cx2.modules-somme-diff",
        "module de a + ib pris pour |a| + |b|": "cx3.module-somme-parties",
        "quadrant confondu avec son symétrique (π − θ)": "cx2.arg-operation-fausse",
        "opération fausse sur les arguments": "cx2.arg-operation-fausse",
        "cos seul pris pour tan": "cx3.identification-module",
        "tangente prise à l’envers": "cx2.cos-sin-inverses",
        "modules additionnés dans un produit": "cx2.modules-somme-diff",
        "module oublié à l’identification": "cx3.identification-module",
        "cos et sin intervertis": "cx2.cos-sin-inverses",
      },
    },
  },
};
