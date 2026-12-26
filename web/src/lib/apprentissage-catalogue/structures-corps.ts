/**
 * Catalogue d'apprentissage de la leçon `structures-corps` (format v3)
 * et de ses 9 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/structures-corps-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/structures-corps.js` (les libellés `erreur`,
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

const REC = ["maths-sm 2.4.2"];
const OPS = ["maths-sm 2.4.3"];
const HER = ["maths-sm 2.4.4"];
const TRA = ["maths-sm 2.4.5"];
const SEV = ["maths-sm 2.4.6"];
const FAM = ["maths-sm 2.4.7"];

export const STRUCTURES_CORPS: CatalogueLecon = {
  lecon: "structures-corps",
  matiere: "maths",
  signature:
    "carre,faux-pas,modules,sav-inverse,sav-rappel,anneau,deux-ordres,diviseur-zero,sans-inverse,corps,corps-modulo,integre,retour-carre,prouver-corps,combiner,externe,sous-espace,groupe-pas-espace,critere-espace,atteindre,generatrice,en-trop,libre,base,rappel,base-ik,carre-k,produit,heritage,corps-ou-non,bon-signe,deux-lois,phi-deux,transport-corps,zero-un,bac-sous-groupe,bac-produit,bac-anneau,bac-phi,bac-un,bac-inverse,bac-nul,bac-integre,bac-corps,seul-inverse,seul-stable,seul-symetrique,seul-phi,seul-corps,bac-redige,q1,q2,fin",
  questions: {
    carre: { capacites: [], juste: null, options: [{ t: "deux", e: "aucune" }, { t: "trois", e: "aucune" }, { t: "quatre", e: "aucune" }] },
    "faux-pas": { capacites: [], juste: 2, options: [{ t: "de la ligne (1) à la ligne (2)", e: "inattention" }, { t: "de la ligne (2) à la ligne (3)", e: "inattention" }, { t: "de la ligne (3) à la ligne (4)", e: "aucune" }] },
    modules: { capacites: [], juste: null, options: [{ t: "9", e: "aucune" }, { t: "15", e: "aucune" }, { t: "17", e: "aucune" }] },
    anneau: { capacites: REC, juste: 0, options: [{ t: "les a + b√2, avec a et b dans ℤ", e: "aucune" }, { t: "les b√2, avec b dans ℤ", e: "aucune" }, { t: "les a + b√2, avec a et b dans ℕ", e: "aucune" }] },
    "diviseur-zero": { capacites: OPS, juste: 1, options: [{ t: "4", e: "aucune" }, { t: "6", e: "aucune" }, { t: "8", e: "aucune" }] },
    "sans-inverse": { capacites: OPS, juste: 2, options: [{ t: "A, mais pas B", e: "aucune" }, { t: "B, mais pas A", e: "aucune" }, { t: "ni A, ni B", e: "aucune" }] },
    corps: { capacites: REC, juste: 0, options: [{ t: "2 n’a pas d’inverse dans ℤ", e: "aucune" }, { t: "0 n’a pas d’inverse dans ℤ", e: "sc.zero-mis-a-part" }, { t: "2 est un diviseur de zéro dans ℤ", e: "sc.sans-inverse-diviseur" }] },
    "corps-modulo": { capacites: REC, juste: 0, options: [{ t: "ℤ/7ℤ", e: "aucune" }, { t: "ℤ/9ℤ", e: "sc.module-compose" }, { t: "ℤ/15ℤ", e: "sc.module-compose" }] },
    integre: { capacites: OPS, juste: 0, options: [{ t: "a−1 × (a × b) = a−1 × 0", e: "aucune" }, { t: "(a × b) × b−1 = 0 × b−1", e: "sc.inverse-suppose" }, { t: "(a × b) × a−1 = b", e: "aucune" }] },
    "retour-carre": { capacites: REC, juste: 1, options: [{ t: "17 est un nombre impair", e: "aucune" }, { t: "17 est un nombre premier", e: "aucune" }, { t: "17 n’est pas un carré", e: "aucune" }] },
    "prouver-corps": { capacites: REC, juste: 1, options: [{ t: "(K, ×) : groupe commutatif", e: "sc.zero-mis-a-part" }, { t: "(K − {0}, ×) : groupe commutatif", e: "aucune" }, { t: "(K − {0}, +) : groupe commutatif", e: "aucune" }] },
    externe: { capacites: REC, juste: 0, options: [{ t: "(α + β)·u = α·u + β·u", e: "aucune" }, { t: "α·(u + v) = α·u + α·v", e: "aucune" }, { t: "α·(β·u) = (αβ)·u", e: "aucune" }] },
    "sous-espace": { capacites: SEV, juste: 0, options: [{ t: "x + 2y = 0", e: "aucune" }, { t: "x + 2y = 1", e: "sc.nul-oublie" }, { t: "x + 2y2 = 0", e: "sc.nul-suffit" }] },
    "groupe-pas-espace": { capacites: SEV, juste: 2, options: [{ t: "ajouter (1, 2) et (3, 5)", e: "aucune" }, { t: "multiplier (2, 3) par −1", e: "aucune" }, { t: "multiplier (1, 1) par 1/2", e: "aucune" }] },
    "critere-espace": { capacites: SEV, juste: 0, options: [{ t: "α(x + 2y − z) + β(x′ + 2y′ − z′)", e: "aucune" }, { t: "(x + x′) + 2(y + y′) − (z + z′)", e: "sc.externe-oubliee" }, { t: "α(x + 2y − z) = β(x′ + 2y′ − z′)", e: "aucune" }] },
    atteindre: { capacites: FAM, juste: 2, options: [{ t: "(2, 1)", e: "aucune" }, { t: "(3, 5)", e: "aucune" }, { t: "(3, 6)", e: "aucune" }] },
    generatrice: { capacites: FAM, juste: 0, options: [{ t: "un vecteur (x, y) quelconque : o", e: "aucune" }, { t: "deux réels α et β quelconques :", e: "aucune" }, { t: "le vecteur nul (0, 0) : on cherc", e: "aucune" }] },
    "en-trop": { capacites: FAM, juste: 0, options: [{ t: "2e1 + 3e2 − w = (0, 0)", e: "aucune" }, { t: "0e1 + 0e2 + 0w = (0, 0)", e: "sc.libre-envers" }, { t: "e1 + e2 + w = (3, 4)", e: "aucune" }] },
    libre: { capacites: FAM, juste: 0, options: [{ t: "on suppose αu + βv = (0, 0)", e: "aucune" }, { t: "on suppose α = 0 et β = 0", e: "sc.libre-envers" }, { t: "on suppose u ≠ v, tous deux non", e: "sc.libre-un-par-un" }] },
    rappel: { capacites: OPS, juste: 2, options: [{ t: "7", e: "sc.module-compose" }, { t: "8", e: "sc.module-compose" }, { t: "9", e: "aucune" }] },
    "base-ik": { capacites: FAM, juste: 0, options: [{ t: "si aI + bK = O, alors a = b = 0", e: "aucune" }, { t: "si a = b = 0, alors aI + bK = O", e: "sc.libre-envers" }, { t: "pour tous a et b, aI + bK ∈ E", e: "aucune" }] },
    produit: { capacites: OPS, juste: 0, options: [{ t: "(ac + bd)I + (ad + bc)K", e: "aucune" }, { t: "acI + (ad + bc + bd)K", e: "sc.k-carre" }, { t: "acI + bdK", e: "aucune" }] },
    heritage: { capacites: HER, juste: 0, options: [{ t: "la distributivité de × sur +", e: "aucune" }, { t: "l’inverse des matrices non nulle", e: "aucune" }, { t: "l’opposé de chaque matrice de E", e: "aucune" }] },
    "corps-ou-non": { capacites: REC, juste: 2, options: [{ t: "K", e: "aucune" }, { t: "2I", e: "aucune" }, { t: "I + K", e: "aucune" }] },
    "bon-signe": { capacites: REC, juste: 2, options: [{ t: "K2 = 2I", e: "aucune" }, { t: "K2 = O", e: "aucune" }, { t: "K2 = −I", e: "aucune" }] },
    "phi-deux": { capacites: TRA, juste: 0, options: [{ t: "(1 − x) + (1 − y) − (1 − x)(1 −", e: "aucune" }, { t: "(1 − x) × (1 − y)", e: "sg.loi-arrivee" }, { t: "(1 − x) + (1 − y) − xy", e: "aucune" }] },
    "transport-corps": { capacites: TRA, juste: 0, options: [{ t: "φ(ℝ) = ℝ, car φ(φ(x)) = x", e: "aucune" }, { t: "φ(0) = 0, car 0 est le zéro", e: "aucune" }, { t: "⊕ est commutative, par sa formul", e: "aucune" }] },
    "bac-sous-groupe": { capacites: SEV, juste: 0, options: [{ t: "M(a, b) − M(c, d) = M(a − c, b −", e: "aucune" }, { t: "M(a, b) + M(c, d) = M(a + c, b +", e: "sg.stable-suffit" }, { t: "M(a, b) × M(c, d) = M(ac, bd)", e: "aucune" }] },
    "bac-anneau": { capacites: HER, juste: 0, options: [{ t: "la formule de b) ne change pas s", e: "aucune" }, { t: "× est commutative dans tout l’an", e: "sg.groupe-commutatif" }, { t: "+ est commutative dans E, donc ×", e: "aucune" }] },
    "bac-phi": { capacites: TRA, juste: 0, options: [{ t: "(a2 − 3b2)(c2 − 3d2)", e: "aucune" }, { t: "(a2 − 3b2) + (c2 − 3d2)", e: "aucune" }, { t: "(a2 + 3b2)(c2 + 3d2)", e: "inattention" }] },
    "bac-un": { capacites: OPS, juste: 2, options: [{ t: "ce sont deux réels non nuls", e: "sc.reels-entiers" }, { t: "ce sont deux réels positifs", e: "sc.reels-entiers" }, { t: "ce sont deux entiers naturels", e: "aucune" }] },
    "bac-nul": { capacites: OPS, juste: 0, options: [{ t: "√3 serait égal à |a|/|b|", e: "aucune" }, { t: "3 serait égal à a/b", e: "inattention" }, { t: "a/b serait égal à 0", e: "aucune" }] },
    "bac-integre": { capacites: OPS, juste: 0, options: [{ t: "φ(X) × φ(Y) = φ(O) = 0", e: "aucune" }, { t: "X−1 × X × Y = O", e: "sc.inverse-suppose" }, { t: "X = O ou Y = O, produit nul", e: "aucune" }] },
    "bac-corps": { capacites: REC, juste: 1, options: [{ t: "M(2, 1)", e: "aucune" }, { t: "M(2, 0)", e: "aucune" }, { t: "M(7, 4)", e: "aucune" }] },
    "seul-inverse": { capacites: OPS, juste: 0, options: [{ t: "on suppose que M(1/2) a un inver", e: "aucune" }, { t: "on suppose que N a un inverse", e: "aucune" }, { t: "on suppose que M(1/2) est nulle", e: "aucune" }] },
    "seul-stable": { capacites: OPS, juste: 1, options: [{ t: "x + y − 2xy ≠ 0", e: "aucune" }, { t: "x + y − 2xy ≠ 1/2", e: "aucune" }, { t: "x + y − 2xy ≠ 1", e: "aucune" }] },
    "seul-phi": { capacites: TRA, juste: 0, options: [{ t: "(1 − x)/2 + (1 − y)/2 − 1/2", e: "aucune" }, { t: "(1 − x)/2 + (1 − y)/2", e: "aucune" }, { t: "(1 − x)/2 × (1 − y)/2", e: "sg.loi-arrivee" }] },
    "seul-corps": { capacites: TRA, juste: 0, options: [{ t: "φ(x(y + z))", e: "aucune" }, { t: "φ(x + yz)", e: "aucune" }, { t: "φ(xy + z)", e: "inattention" }] },
    q1: { capacites: FAM, juste: 0, options: [{ t: "la preuve est à l’envers", e: "aucune" }, { t: "le calcul de départ est faux", e: "aucune" }, { t: "il manque un troisième vecteur", e: "aucune" }] },
    q2: { capacites: REC, juste: 1, options: [{ t: "ℤ n’est pas intègre", e: "aucune" }, { t: "intègre ne donne pas d’inverses", e: "aucune" }, { t: "× n’est pas commutative dans ℤ", e: "aucune" }] },
  },
  gabarits: {
    "modulo": {
      capacites: ["maths-sm 2.4.3", "maths-sm 2.4.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "opposé pris pour l’inverse": "sc.oppose-inverse",
        "reste hors de la liste": "inattention",
        "zéro pris pour un facteur non nul": "aucune",
        "facteur donné au lieu du produit nul": "aucune",
        "module composé pris pour un corps": "sc.module-compose",
      },
    },
    "anneau-ou-corps": {
      capacites: ["maths-sm 2.4.2"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "exigence du corps mal repérée": "aucune",
        "corps déclaré sans vérifier l’anneau": "aucune",
        "corps déclaré sans vérifier les inverses": "sc.inverses-oublies",
      },
    },
    "equation": {
      capacites: ["maths-sm 2.4.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "nombre de solutions de ℝ repris": "sc.produit-nul",
        "produit nul avec un facteur nul": "aucune",
        "produit qui n’est pas nul": "aucune",
        "solution oubliée": "inattention",
      },
    },
    "sous-espace": {
      capacites: ["maths-sm 2.4.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "condition qui ne garde pas les combinaisons": "sc.nul-suffit",
        "vecteur nul oublié": "sc.nul-oublie",
        "vecteur pris hors de la partie": "sg.hors-ensemble",
        "calcul qui reste dans la partie": "aucune",
      },
    },
    "famille": {
      capacites: ["maths-sm 2.4.7"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "vecteurs atteints mal repérés": "aucune",
        "libre et génératrice confondues": "aucune",
        "vecteur en trop mal repéré": "aucune",
        "vecteurs différents pris pour une famille libre": "sc.libre-un-par-un",
        "preuve à l’envers": "sc.libre-envers",
      },
    },
    "composantes": {
      capacites: ["maths-sm 2.4.8"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "coordonnées habituelles recopiées": "sc.coordonnees",
        "composantes échangées": "inattention",
        "erreur de signe": "inattention",
      },
    },
    "plan-de-matrices": {
      capacites: ["maths-sm 2.4.3", "maths-sm 2.4.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "matrice mise au carré case par case": "sc.case-par-case",
        "erreur de signe": "inattention",
        "terme en K² oublié": "sc.k-carre",
        "K² remplacé par I": "sc.k-carre",
        "termes croisés oubliés": "aucune",
        "diviseurs de zéro mal cherchés": "aucune",
        "a et b réels ou entiers confondus": "sc.reels-entiers",
      },
    },
    "deux-lois": {
      capacites: ["maths-sm 2.4.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "zéro ou unité de ℝ repris d’office": "sg.neutre-usuel",
        "signe inversé": "inattention",
        "zéro et unité confondus": "aucune",
        "inverse de ℝ pris d’office": "sg.symetrique-usuel",
        "second membre 1 au lieu de l’unité": "sg.neutre-usuel",
        "unité donnée pour l’inverse": "aucune",
      },
    },
    "type-bac": {
      capacites: ["maths-sm 2.4.3", "maths-sm 2.4.5"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "signe inversé": "inattention",
        "coefficient de A² oublié": "sc.k-carre",
        "unité mal repérée": "aucune",
        "fraction inversée": "inattention",
        "opposé pris pour l’inverse": "sc.oppose-inverse",
        "inverse de ℝ pris d’office": "sg.symetrique-usuel",
        "constante de la loi oubliée": "aucune",
        "loi T mal lue": "aucune",
      },
    },
  },
};
