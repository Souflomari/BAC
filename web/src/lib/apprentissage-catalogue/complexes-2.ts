/**
 * Catalogue d'apprentissage de la leçon `complexes-2` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/complexes-2-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/complexes-2.js` (les libellés `erreur`,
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

const ALG = ["maths-sexp 2.4.1", "maths-sm 2.2.1"];
const ARG = ["maths-sexp 2.4.2", "maths-sexp 2.4.1", "maths-sm 2.2.1"];
const GEO = ["maths-sexp 2.4.4", "maths-sm 2.2.2", "maths-sm 2.2.3"];
const TRF = ["maths-sexp 2.4.5", "maths-sexp 2.4.6", "maths-sm 2.2.8", "maths-sm 2.2.9"];
const PB = ["maths-sexp 2.4.7", "maths-sm 2.2.10"];

export const COMPLEXES_2: CatalogueLecon = {
  lecon: "complexes-2",
  matiere: "maths",
  signature:
    "ou-va,wessel,sav-test,sav-rappel,argument,trigo,arg-calc,expo,vers-alg,fois-a,fois-a-curseur,produit,quotient,somme-arg,conj-arg,moivre,rappel,retour,rotation,transfos,reconnaitre,centre,homothetie,angle,angle-calc,nature,aligne,bac,bac-a,bac-b,bac-c,bac-copie,bac-2,bac-2-b,bac-redige,q1,q2,q3,fin",
  questions: {
    "ou-va": { capacites: GEO, juste: 1, options: [{ t: "en A, au point d’affixe −2 + 3i", e: "cx2.mult-quart-de-tour" }, { t: "en B, au point d’affixe 1 + 5i", e: "aucune" }, { t: "en C, au point d’affixe 4 + 3i", e: "cx2.mult-translation" }] },
    wessel: { capacites: GEO, juste: 1, options: [{ t: "en multipliant l’angle de z par", e: "cx2.arg-operation-fausse" }, { t: "en ajoutant à l’angle de z celui", e: "aucune" }, { t: "en retranchant à l’angle de z ce", e: "cx2.arg-operation-fausse" }] },
    "sav-test": { capacites: [], juste: 0, options: [{ t: "−π/4", e: "aucune" }, { t: "3π/4", e: "cx2.mesure-principale" }, { t: "π/4", e: "inattention" }] },
    "arg-calc": { capacites: ARG, juste: 0, options: [{ t: "−5π/6", e: "aucune" }, { t: "5π/6", e: "cx2.arg-un-seul-nombre" }, { t: "π/6", e: "cx2.arg-un-seul-nombre" }] },
    "vers-alg": { capacites: ARG, juste: 0, options: [{ t: "−√2 + i√2", e: "aucune" }, { t: "√2 − i√2", e: "cx2.cos-sin-inverses" }, { t: "√2 + i√2", e: "cx2.quadrant-signe-perdu" }] },
    "fois-a": { capacites: GEO, juste: 0, options: [{ t: "en C", e: "aucune" }, { t: "en A", e: "cx2.mult-que-tourne" }, { t: "en B", e: "cx2.mult-que-agrandit" }] },
    produit: { capacites: ALG, juste: 1, options: [{ t: "rr′[cos(θ − θ′) + i sin(θ − θ′)]", e: "cx2.formule-addition-signe" }, { t: "rr′[cos(θ + θ′) + i sin(θ + θ′)]", e: "aucune" }, { t: "rr′[cos(θ − θ′) + i sin(θ + θ′)]", e: "cx2.formule-addition-signe" }] },
    quotient: { capacites: ALG, juste: 0, options: [{ t: "|z|/|z′| et arg z − arg z′", e: "aucune" }, { t: "|z|/|z′| et arg z′ − arg z", e: "cx2.arg-operation-fausse" }, { t: "|z| − |z′| et arg z′ − arg z", e: "cx2.modules-somme-diff" }] },
    "somme-arg": { capacites: GEO, juste: 0, options: [{ t: "π/6", e: "aucune" }, { t: "π/2", e: "cx2.arg-somme" }, { t: "π/3", e: "cx2.cos-sin-inverses" }] },
    "conj-arg": { capacites: ALG, juste: 0, options: [{ t: "π − θ", e: "aucune" }, { t: "θ + π", e: "cx2.conj-oppose-arg" }, { t: "−θ", e: "cx2.conj-oppose-arg" }] },
    moivre: { capacites: ALG, juste: 0, options: [{ t: "16", e: "aucune" }, { t: "8√2", e: "cx2.moivre-module-n" }, { t: "8√2eiπ/4", e: "cx2.moivre-module-n" }] },
    rappel: { capacites: ARG, juste: 0, options: [{ t: "−π/3", e: "aucune" }, { t: "π/3", e: "cx2.arg-un-seul-nombre" }, { t: "2π/3", e: "cx2.mesure-principale" }] },
    retour: { capacites: ALG, juste: 0, options: [{ t: "(1 + i)/√2", e: "aucune" }, { t: "(1 − i)/√2", e: "cx2.angle-signe-rotation" }, { t: "(1 + i)/2", e: "cx2.module-sans-racine" }] },
    rotation: { capacites: TRF, juste: 1, options: [{ t: "−2 + 2i", e: "cx2.omega-oublie" }, { t: "−1 + 2i", e: "aucune" }, { t: "3 − 2i", e: "cx2.angle-signe-rotation" }] },
    reconnaitre: { capacites: TRF, juste: 0, options: [{ t: "une rotation de centre O, d’angl", e: "aucune" }, { t: "une rotation de centre O, d’angl", e: "cx2.arg-un-seul-nombre" }, { t: "une homothétie de centre O, de r", e: "cx2.rapport-angle-confondus" }] },
    centre: { capacites: TRF, juste: 0, options: [{ t: "2", e: "aucune" }, { t: "2 − 2i", e: "cx2.centre-lu-sur-b" }, { t: "−2", e: "cx2.centre-signe-perdu" }] },
    homothetie: { capacites: TRF, juste: 0, options: [{ t: "rapport −2, centre le point d’af", e: "aucune" }, { t: "rapport −2, centre le point d’af", e: "cx2.centre-lu-sur-b" }, { t: "rapport 2, centre le point d’aff", e: "cx2.rapport-negatif-signe" }] },
    angle: { capacites: GEO, juste: 0, options: [{ t: "l’angle orienté (AB⃗, AC⃗)", e: "aucune" }, { t: "l’angle orienté (u⃗, AC⃗)", e: "cx2.angle-depuis-axe" }, { t: "l’angle orienté (OB⃗, OC⃗)", e: "cx2.sommet-ignore" }] },
    "angle-calc": { capacites: GEO, juste: 0, options: [{ t: "π/3", e: "aucune" }, { t: "2π/3", e: "cx2.arg-operation-fausse" }, { t: "−π/3", e: "cx2.arg-operation-fausse" }] },
    nature: { capacites: PB, juste: 0, options: [{ t: "i", e: "aucune" }, { t: "−i", e: "cx2.arg-operation-fausse" }, { t: "5i", e: "cx2.quotient-sans-module" }] },
    aligne: { capacites: GEO, juste: 0, options: [{ t: "A, B et C sont alignés", e: "aucune" }, { t: "(AB) et (AC) sont perpendiculair", e: "cx2.quotient-lecture" }, { t: "AB = AC", e: "cx2.quotient-lecture" }] },
    bac: { capacites: PB, juste: 0, options: [{ t: "traduire la rotation R par b = e", e: "aucune" }, { t: "développer da pour reconnaître l", e: "cx2.montrer-par-le-resultat" }, { t: "comparer |b| et |a| pour montrer", e: "cx2.egalite-modules-suffit" }] },
    "bac-c": { capacites: PB, juste: 0, options: [{ t: "OA = OC et (OA⃗, OC⃗) ≡ π/3 [2π]", e: "aucune" }, { t: "OA = OC et (OC⃗, OA⃗) ≡ π/3 [2π]", e: "cx2.arg-operation-fausse" }, { t: "OA = OC et (OC⃗, OA⃗) ≡ π/6 [2π]", e: "cx2.cos-sin-inverses" }] },
    "bac-2": { capacites: TRF, juste: 0, options: [{ t: "z′ = e−iπ/3z", e: "aucune" }, { t: "z′ = eiπ/3z", e: "cx2.angle-signe-rotation" }, { t: "z′ = (−π/3)z", e: "cx2.angle-pris-coefficient" }] },
    "bac-2-b": { capacites: TRF, juste: 0, options: [{ t: "h = ½ab", e: "aucune" }, { t: "h = ½a + b", e: "cx2.mult-translation" }, { t: "h = eiπ/3b", e: "cx2.angle-signe-rotation" }] },
    q1: { capacites: PB, juste: 0, options: [{ t: "il manque le sommet : l’angle dr", e: "aucune" }, { t: "rien ne manque : le mot « rectan", e: "cx2.rectangle-sans-sommet" }, { t: "il manque « isocèle » : |2i| don", e: "cx2.quotient-lecture" }] },
    q2: { capacites: TRF, juste: 0, options: [{ t: "le centre : c’est le point d’aff", e: "aucune" }, { t: "le centre : c’est le point d’aff", e: "cx2.centre-lu-sur-b" }, { t: "aucune erreur : z′ = iz + 4 tour", e: "cx2.rotation-centre-o" }] },
    q3: { capacites: ARG, juste: 0, options: [{ t: "le module est 2, et un argument", e: "aucune" }, { t: "aucune erreur, r peut être négat", e: "cx2.module-negatif" }, { t: "le module est 2, et un argument", e: "cx2.conj-oppose-arg" }] },
  },
  gabarits: {
    "forme-trigo": {
      capacites: ["maths-sexp 2.4.1", "maths-sexp 2.4.2", "maths-sm 2.2.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "module sans la racine": "cx2.module-sans-racine",
        "module lu comme |a| + |b|": "cx.module-lineaire",
        "argument décalé de π": "cx2.mesure-principale",
        "cos et sin intervertis": "cx2.cos-sin-inverses",
        "module sans la racine et cos et sin intervertis": "cx2.module-sans-racine",
        "signe du quadrant perdu": "cx2.quadrant-signe-perdu",
        "argument lu sur le cosinus seul": "cx2.arg-un-seul-nombre",
        "argument lu sur le sinus seul": "cx2.arg-un-seul-nombre",
        "module sans la racine et argument lu sur le cosinus seul": "cx2.module-sans-racine",
        "θ tiré de tan θ = b/a sans le quadrant": "cx2.arg-un-seul-nombre",
        "module sans la racine et argument lu sur le sinus seul": "cx2.module-sans-racine",
        "argument de signe perdu": "inattention",
        "module sans la racine et argument décalé de π": "cx2.module-sans-racine",
      },
    },
    "produit-puissance": {
      capacites: ["maths-sexp 2.4.1", "maths-sm 2.2.1", "maths-sm 2.2.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "modules additionnés dans un produit": "cx2.modules-somme-diff",
        "produit lu comme un quotient": "cx2.arg-operation-fausse",
        "arguments ajoutés dans un quotient": "cx2.arg-operation-fausse",
        "arguments retranchés dans l'ordre inverse": "cx2.arg-operation-fausse",
        "module multiplié par n et argument réduit modulo π": "cx2.mesure-principale",
        "argument réduit modulo π dans une puissance": "cx2.mesure-principale",
        "n minimal pour un réel positif": "cx2.mesure-principale",
        "z^n imaginaire pur pris pour réel": "aucune",
        "n voisin de la bonne valeur sans vérifier nθ ≡ 0 [π]": "inattention",
        "module multiplié par n et argument inchangé": "cx2.moivre-arg-non-multiplie",
        "argument inchangé dans une puissance": "cx2.moivre-arg-non-multiplie",
        "n réel mais pas le plus petit": "inattention",
      },
    },
    "ecrire-transformation": {
      capacites: ["maths-sexp 2.4.5", "maths-sm 2.2.8", "maths-sm 2.2.9"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "translation de sens inversé": "inattention",
        "translation prise pour une multiplication": "cx2.mult-translation",
        "centre oublié : z' = az": "cx2.rotation-centre-o",
        "angle de signe perdu : e^{-iθ}": "cx2.angle-signe-rotation",
        "+ ω oublié : z' = a(z − ω)": "cx2.omega-oublie",
        "signe du rapport négatif perdu": "cx2.rapport-negatif-signe",
        "centre d'affixe opposée : −ω": "cx2.centre-signe-perdu",
      },
    },
    "reconnaitre-transformation": {
      capacites: ["maths-sexp 2.4.6", "maths-sm 2.2.8", "maths-sm 2.2.9"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "coefficient différent de 1 lu comme une translation": "cx2.mult-translation",
        "rotation inventée pour un coefficient réel": "cx2.rotation-coeff-reel",
        "rapport inversé": "aucune",
        "signe du rapport perdu": "cx2.rapport-negatif-signe",
        "centre au signe perdu : b/(a − 1)": "cx2.centre-signe-perdu",
        "centre lu sur b": "cx2.centre-lu-sur-b",
        "coefficient complexe lu comme un rapport": "cx2.rapport-angle-confondus",
        "cos et sin intervertis": "cx2.cos-sin-inverses",
        "angle de signe perdu": "cx2.angle-signe-rotation",
        "translation confondue avec une autre transformation": "cx2.mult-translation",
        "vecteur conjugué pris pour le vecteur": "inattention",
        "vecteur de la translation de sens inversé": "inattention",
        "b − m au lieu de m + b": "inattention",
        "image par la translation de sens inversé": "inattention",
        "angle décalé de π": "cx2.mesure-principale",
      },
    },
    "angle-alignement": {
      capacites: ["maths-sexp 2.4.4", "maths-sexp 2.4.7", "maths-sm 2.2.2", "maths-sm 2.2.3", "maths-sm 2.2.10"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "quotient renversé": "cx2.arg-operation-fausse",
        "rapport pris depuis O : c/b": "cx2.sommet-ignore",
        "mauvais sommet pour l'angle droit": "cx2.rectangle-sans-sommet",
        "module du quotient oublié": "cx2.quotient-lecture",
        "angle lu depuis l'axe au lieu d'un écart": "cx2.angle-depuis-axe",
        "angle de sens inverse": "cx2.arg-operation-fausse",
        "réel et imaginaire pur confondus": "cx2.quotient-lecture",
        "argument π/3 lu comme π/2": "cx2.quotient-lecture",
        "argument du quotient oublié": "cx2.quotient-lecture",
        "réel lu comme un module égal à 1": "cx2.quotient-lecture",
      },
    },
    "probleme-rotation": {
      capacites: ["maths-sexp 2.4.1", "maths-sexp 2.4.2", "maths-sexp 2.4.5", "maths-sexp 2.4.7", "maths-sm 2.2.1", "maths-sm 2.2.9", "maths-sm 2.2.10"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "cos et sin intervertis": "cx2.cos-sin-inverses",
        "argument décalé de π": "cx2.mesure-principale",
        "facteur oublié et angle de signe perdu": "cx2.module-sans-racine",
        "angle de signe perdu : e^{-iθ}": "cx2.angle-signe-rotation",
        "argument de a oublié": "cx2.arg-image-oublie",
        "équilatéral pris pour seulement isocèle": "cx2.isocele-equilateral",
        "angle |θ| lu comme un angle droit": "cx2.rectangle-sans-sommet",
        "triangle isocèle pris pour équilatéral": "cx2.isocele-equilateral",
        "argument lu sur le cosinus seul": "cx2.arg-un-seul-nombre",
        "θ tiré de tan θ = b/a sans le quadrant": "cx2.arg-un-seul-nombre",
        "argument lu sur le sinus seul": "cx2.arg-un-seul-nombre",
        "argument de signe perdu": "inattention",
      },
    },
    "proprietes-argument": {
      capacites: ["maths-sexp 2.4.1", "maths-sexp 2.4.4", "maths-sm 2.2.1", "maths-sm 2.2.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "opposé seul : θ + π": "cx2.conj-oppose-arg",
        "conjugué seul : −θ": "cx2.conj-oppose-arg",
        "argument changé de signe pour un produit par un réel": "cx2.arg-reel-signe",
        "réel positif qui ajoute π": "cx2.arg-reel-signe",
        "module inversé sans l'argument": "cx2.arg-inverse",
        "arg(1/z) pris pour 1/θ": "cx2.arg-inverse",
        "moyenne des arguments": "cx2.arg-somme",
        "arguments ajoutés pour une somme": "cx2.arg-somme",
        "réel négatif sans effet": "cx2.arg-reel-signe",
      },
    },
  },
};
