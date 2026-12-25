/**
 * Catalogue d'apprentissage de la leçon `structures-groupes` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/structures-groupes-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/structures-groupes.js` (les libellés `erreur`,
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

const LOI = ["maths-sm 2.4.1"];
const NEU = ["maths-sm 2.4.1", "maths-sm 2.4.3"];
const GRP = ["maths-sm 2.4.2", "maths-sm 2.4.3"];
const SSG = ["maths-sm 2.4.6", "maths-sm 2.4.4"];
const HOM = ["maths-sm 2.4.5"];
const TRA = ["maths-sm 2.4.5", "maths-sm 2.4.4"];

export const STRUCTURES_GROUPES: CatalogueLecon = {
  lecon: "structures-groupes",
  matiere: "maths",
  signature:
    "matelas,matelas-pari,sav-test,sav-rappel,composer,remplir,enigme,interne,stable,moyenne,quelconque,neutre,deux-cotes,symetrique,groupe,simplifier,symetrique-produit,sous-groupe,pourquoi,critere,heritage,rappel,horloge,deux-tables,bonne-table,renommer,homomorphisme,image,image-symetrique,transport,conclure,isomorphisme,bac-commut,bac-assoc,bac-pas-groupe,bac-neutre,bac-symetrique,bac-autre-cote,bac-contre-exemple,bac-sous-groupe,bac-transport,matrices,seul-stable,seul-phi,seul-neutre,bac-redige,q1,fin",
  questions: {
    "matelas-pari": { capacites: [], juste: null, options: [{ t: "deux", e: "aucune" }, { t: "trois", e: "aucune" }, { t: "quatre", e: "aucune" }] },
    "sav-test": { capacites: [], juste: 0, options: [{ t: "un couple où l’égalité est fauss", e: "aucune" }, { t: "plusieurs couples où elle est fa", e: "aucune" }, { t: "un calcul avec des lettres", e: "sg.exemple-preuve" }] },
    composer: { capacites: LOI, juste: 1, options: [{ t: "C", e: "inattention" }, { t: "T", e: "aucune" }, { t: "P", e: "inattention" }] },
    enigme: { capacites: LOI, juste: 0, options: [{ t: "l’un des quatre gestes N, P, C,", e: "aucune" }, { t: "un geste nouveau, si l’enchaînem", e: "aucune" }, { t: "le geste N, si l’enchaînement es", e: "aucune" }] },
    interne: { capacites: LOI, juste: 0, options: [{ t: "les entiers pairs", e: "aucune" }, { t: "les entiers impairs", e: "sg.sortie-ignoree" }, { t: "les nombres premiers", e: "sg.sortie-ignoree" }] },
    stable: { capacites: LOI, juste: 0, options: [{ t: "car x ≠ 3 et y ≠ 3", e: "aucune" }, { t: "car x ≠ 0 et y ≠ 0", e: "sg.condition-appartenance" }, { t: "car x et y sont différents", e: "aucune" }] },
    moyenne: { capacites: LOI, juste: 0, options: [{ t: "commutative, mais pas associativ", e: "aucune" }, { t: "associative, mais pas commutativ", e: "sg.assoc-commut" }, { t: "commutative, et aussi associativ", e: "sg.assoc-commut" }] },
    quelconque: { capacites: LOI, juste: 0, options: [{ t: "le même calcul avec x, y, z", e: "aucune" }, { t: "le même calcul avec des négatifs", e: "sg.exemple-preuve" }, { t: "le même calcul avec 2, 1 et 5", e: "sg.exemple-preuve" }] },
    "deux-cotes": { capacites: NEU, juste: 0, options: [{ t: "0 ⊥ x = x, pour tous les x", e: "aucune" }, { t: "0 ⊥ 0 = 0, le cas de zéro", e: "sg.un-seul-cote" }, { t: "x ⊥ 1 ≠ x, pour tous les x", e: "sg.un-seul-cote" }] },
    groupe: { capacites: GRP, juste: 0, options: [{ t: "0 n’a pas de symétrique", e: "aucune" }, { t: "−1 n’a pas de symétrique", e: "inattention" }, { t: "il n’y a pas de neutre", e: "aucune" }] },
    simplifier: { capacites: GRP, juste: 0, options: [{ t: "(a′ * a) * x", e: "aucune" }, { t: "(a * a′) * x", e: "sg.groupe-commutatif" }, { t: "(a′ * x) * a", e: "sg.groupe-commutatif" }] },
    "symetrique-produit": { capacites: GRP, juste: 0, options: [{ t: "b′ * a′", e: "aucune" }, { t: "a′ * b′", e: "sg.groupe-commutatif" }, { t: "b * a", e: "aucune" }] },
    "sous-groupe": { capacites: SSG, juste: 0, options: [{ t: "des symétriques", e: "aucune" }, { t: "un élément neutre", e: "aucune" }, { t: "la stabilité pour ×", e: "aucune" }] },
    pourquoi: { capacites: SSG, juste: 0, options: [{ t: "y = x", e: "aucune" }, { t: "y = x′", e: "aucune" }, { t: "x = e", e: "aucune" }] },
    critere: { capacites: SSG, juste: 0, options: [{ t: "x × 1/y = 2n − m, et n − m ∈ ℤ", e: "aucune" }, { t: "x × y = 2n + m, et n + m ∈ ℤ", e: "sg.stable-suffit" }, { t: "x × 1/y = 2n − m, et n − m ∈ ℕ", e: "sg.condition-appartenance" }] },
    heritage: { capacites: SSG, juste: 0, options: [{ t: "de ℝ*+, qui contient K", e: "aucune" }, { t: "de la stabilité de K pour ×", e: "aucune" }, { t: "de la commutativité de ×", e: "sg.assoc-commut" }] },
    rappel: { capacites: NEU, juste: 1, options: [{ t: "0", e: "sg.neutre-usuel" }, { t: "−5", e: "aucune" }, { t: "5", e: "inattention" }] },
    "deux-tables": { capacites: HOM, juste: 2, options: [{ t: "P, tourner à plat", e: "sg.meme-nombre" }, { t: "C ou T, basculer", e: "sg.meme-nombre" }, { t: "aucun des trois gestes", e: "aucune" }] },
    "bonne-table": { capacites: HOM, juste: 0, options: [{ t: "−1", e: "aucune" }, { t: "2i", e: "sg.loi-arrivee" }, { t: "−i", e: "aucune" }] },
    renommer: { capacites: HOM, juste: 0, options: [{ t: "X = x − 3", e: "aucune" }, { t: "X = x + 3", e: "aucune" }, { t: "X = 3x", e: "aucune" }] },
    homomorphisme: { capacites: HOM, juste: 0, options: [{ t: "(X + 3 − 3)(Y + 3 − 3) + 3", e: "aucune" }, { t: "(X + 3)(Y + 3)", e: "sg.loi-arrivee" }, { t: "(X + 3 + 3)(Y + 3 + 3) + 3", e: "inattention" }, { t: "(X + 3)(Y + 3) + 3", e: "aucune" }] },
    image: { capacites: HOM, juste: 0, options: [{ t: "si y ≠ 3, alors y = φ(y − 3), et", e: "aucune" }, { t: "si y ≠ 3, alors y = φ(y + 3), et", e: "sg.antecedent" }, { t: "si φ(X) = 3, alors X = 0, et 0 ∉", e: "sg.image-incluse" }] },
    transport: { capacites: TRA, juste: 0, options: [{ t: "φ(A), avec T, est un groupe", e: "aucune" }, { t: "B, avec T, est un groupe", e: "sg.image-incluse" }, { t: "φ, de A vers B, est une bijectio", e: "aucune" }] },
    conclure: { capacites: TRA, juste: 0, options: [{ t: "(ℝ*, ×) est un groupe commutatif", e: "aucune" }, { t: "φ est une bijection sur son imag", e: "sg.depart-oublie" }, { t: "la loi * est interne à l’arrivée", e: "sg.depart-oublie" }] },
    isomorphisme: { capacites: TRA, juste: 0, options: [{ t: "ln x, de (ℝ*+, ×) vers (ℝ, +)", e: "aucune" }, { t: "ln x, de (ℝ*+, +) vers (ℝ, ×)", e: "sg.loi-arrivee" }, { t: "ln |x|, de (ℝ*, ×) vers (ℝ, +)", e: "aucune" }] },
    "bac-assoc": { capacites: NEU, juste: 0, options: [{ t: "x(y′y″) + y5(x′y″ + y′5x″)", e: "aucune" }, { t: "x(y′y″) + (yy′)5(x′y″ + y′5x″)", e: "aucune" }, { t: "x(y′y″) + y5(x′y″ + y′x″)", e: "inattention" }] },
    "bac-pas-groupe": { capacites: GRP, juste: 0, options: [{ t: "2i = 1 + 2i, en simplifiant par", e: "aucune" }, { t: "2 = 32, en échangeant 1 et 2i", e: "sg.groupe-commutatif" }, { t: "2i = 2, car 1 est le neutre", e: "sg.neutre-usuel" }] },
    "bac-neutre": { capacites: NEU, juste: 1, options: [{ t: "1", e: "sg.neutre-usuel" }, { t: "i", e: "aucune" }, { t: "−i", e: "aucune" }] },
    "bac-symetrique": { capacites: NEU, juste: 0, options: [{ t: "−x/y6", e: "aucune" }, { t: "−x/y5", e: "inattention" }, { t: "−x/y4", e: "inattention" }] },
    "bac-autre-cote": { capacites: NEU, juste: 0, options: [{ t: "z′ * z = i, car le calcul le don", e: "aucune" }, { t: "z′ * z = i, car * est commutativ", e: "sg.groupe-commutatif" }, { t: "z′ * z = i, car les parenthèses", e: "sg.assoc-commut" }] },
    "bac-contre-exemple": { capacites: GRP, juste: 2, options: [{ t: "1 et 2i", e: "sg.hors-ensemble" }, { t: "i et 2i", e: "aucune" }, { t: "1 + i et 2i", e: "aucune" }] },
    "bac-sous-groupe": { capacites: SSG, juste: 0, options: [{ t: "y/t ≠ 0", e: "aucune" }, { t: "y/t > 0", e: "sg.condition-appartenance" }, { t: "y/t ≠ 1", e: "sg.condition-appartenance" }] },
    "bac-transport": { capacites: TRA, juste: 0, options: [{ t: "φ est un homomorphisme, et φ(ℝ)", e: "aucune" }, { t: "φ est un homomorphisme, et φ(ℝ)", e: "sg.image-incluse" }, { t: "G est stable pour *, et i est da", e: "sg.stable-suffit" }] },
    "seul-stable": { capacites: LOI, juste: 0, options: [{ t: "yy′ ≠ 0", e: "aucune" }, { t: "x′ + xy′ ≠ 0", e: "sg.condition-appartenance" }, { t: "yy′ ≠ 1", e: "sg.condition-appartenance" }] },
    "seul-phi": { capacites: HOM, juste: 0, options: [{ t: "(y − 1) + (x − 1)y", e: "aucune" }, { t: "(x − 1) + (y − 1)", e: "sg.loi-arrivee" }, { t: "(x − 1)(y − 1)", e: "aucune" }] },
    q1: { capacites: SSG, juste: 0, options: [{ t: "il manque des symétriques dans ℕ", e: "aucune" }, { t: "l’addition n’est pas associative", e: "aucune" }, { t: "le neutre de + n’est pas dans ℕ", e: "aucune" }] },
  },
  gabarits: {
    "interne": {
      capacites: ["maths-sm 2.4.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "on ne sort pas de l’ensemble": "aucune",
        "couple pris hors de l’ensemble": "sg.hors-ensemble",
        "ensemble qui n’est pas stable": "sg.sortie-ignoree",
      },
    },
    "proprietes": {
      capacites: ["maths-sm 2.4.1"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "constante ou coefficient oublié": "inattention",
        "propriété affirmée sans vérification": "aucune",
        "ordre des deux nombres échangé": "inattention",
        "commutative et associative confondues": "sg.assoc-commut",
        "parenthèses déplacées": "inattention",
      },
    },
    "neutre-symetrique": {
      capacites: ["maths-sm 2.4.1", "maths-sm 2.4.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "neutre de × ou de + pris d’office": "sg.neutre-usuel",
        "valeur exclue prise pour le neutre": "aucune",
        "inverse ou opposé pris pour le symétrique": "sg.symetrique-usuel",
        "symétrique confondu avec le neutre": "sg.symetrique-neutre",
        "second membre 1 ou 0 au lieu du neutre": "sg.neutre-usuel",
        "signe inversé": "inattention",
      },
    },
    "groupe-ou-non": {
      capacites: ["maths-sm 2.4.2"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "exigence du groupe mal repérée": "aucune",
        "groupe déclaré sans vérifier les quatre exigences": "sg.exigence-oubliee",
      },
    },
    "sous-groupe": {
      capacites: ["maths-sm 2.4.6", "maths-sm 2.4.4"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "condition d’appartenance fausse": "sg.condition-appartenance",
        "stabilité prise pour le critère": "sg.stable-suffit",
        "partie sans symétriques prise pour un sous-groupe": "sg.stable-suffit",
        "partie sans neutre prise pour un sous-groupe": "sg.exigence-oubliee",
      },
    },
    "homomorphisme": {
      capacites: ["maths-sm 2.4.5"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "loi de départ gardée à l’arrivée": "sg.loi-arrivee",
        "constante de la loi oubliée": "aucune",
        "signe de la constante inversé": "inattention",
        "image prise pour l’antécédent": "sg.antecedent",
        "antécédent cherché dans le mauvais sens": "sg.antecedent",
        "neutre repris sans passer par φ": "sg.sans-phi",
        "image d’un autre élément que le neutre": "aucune",
      },
    },
    "transport": {
      capacites: ["maths-sm 2.4.5", "maths-sm 2.4.4"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "neutre repris sans passer par φ": "sg.sans-phi",
        "image d’un autre élément que le neutre": "aucune",
        "symétrique repris sans passer par φ": "sg.sans-phi",
        "image seulement incluse": "sg.image-incluse",
        "groupe de départ oublié": "sg.depart-oublie",
        "élément non ramené au départ": "sg.sans-phi",
      },
    },
    "type-bac": {
      capacites: ["maths-sm 2.4.1", "maths-sm 2.4.3"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "les deux nombres échangés": "inattention",
        "puissance prise pour un produit": "inattention",
        "neutre de × pris d’office": "sg.neutre-usuel",
        "neutre non vérifié": "aucune",
        "signe oublié": "inattention",
        "exposant mal compté": "inattention",
        "contre-exemple hors de l’ensemble": "sg.hors-ensemble",
        "contre-exemple avec le neutre": "aucune",
      },
    },
  },
};
