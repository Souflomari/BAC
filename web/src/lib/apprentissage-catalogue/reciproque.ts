/**
 * Catalogue d'apprentissage de la leçon `reciproque` (format v3)
 * et de ses 10 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/reciproque-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/reciproque.js` (les libellés `erreur`,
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

const EX = ["maths-sexp 1.2.11", "maths-sm 1.2.7"];
const IN = ["maths-sm 1.2.6"];
const DE = ["maths-sexp 1.2.11", "maths-sm 1.3.7"];
const CO = ["maths-sexp 1.2.11", "maths-sm 1.2.7", "maths-sm 1.3.7"];
const RO = ["maths-sm 1.3.17"];
const SU = ["maths-sm 1.3.17", "maths-sm 1.1.4"];

export const RECIPROQUE: CatalogueLecon = {
  lecon: "reciproque",
  matiere: "maths",
  signature:
    "sav-test,cube-pari,cube-curseur,restreindre,reciproque-nom,expression,image-j,point-reflet,pliage,sens-pari,asymptote,pente-pari,rappel,formule,verticale-pari,retour-cube,bac,bac-calc,bac-2,bac-2-trace,rolle-1691,rolle-nom,rolle-abs,rolle-fprime,corde-pari,taf-nom,taf-encadre,iaf-borne,valeur-abs,iaf-ecart,contraction-pari,bac-sm-suite,bac-sm,bac-sm-taf,bac-sm-signe,bac-sm-fin,q1,q2,q3,fin",
  questions: {
    "sav-test": { capacites: [], juste: 0, options: [{ t: "x = (y − 3)/2", e: "aucune" }, { t: "x = (y + 3)/2", e: "rec.signe-perdu" }, { t: "x = 2y + 3", e: "rec.echange-sans-resoudre" }] },
    "cube-pari": { capacites: [], juste: null, options: [{ t: "environ 8 mm", e: "aucune" }, { t: "environ 2,5 cm", e: "aucune" }, { t: "environ 1 dm", e: "aucune" }] },
    restreindre: { capacites: EX, juste: 0, options: [{ t: "[0 ; 3]", e: "aucune" }, { t: "[−1 ; 3]", e: "rec.restriction-oubliee" }, { t: "[−2 ; 2]", e: "rec.antecedent-restriction" }] },
    expression: { capacites: IN, juste: 0, options: [{ t: "√(x − 1)", e: "aucune" }, { t: "−√(x − 1)", e: "rec.restriction-oubliee" }, { t: "1/(x² + 1)", e: "rec.inverse-prise-pour-reciproque" }] },
    "image-j": { capacites: EX, juste: 0, options: [{ t: "[2 ; +∞[", e: "aucune" }, { t: "]1 ; 3]", e: "rec.j-recopie" }, { t: "]2 ; +∞[", e: "rec.borne-prise-ouverte" }] },
    "point-reflet": { capacites: EX, juste: 0, options: [{ t: "(−8 ; −2)", e: "aucune" }, { t: "(2 ; 8)", e: "rec.autre-symetrie" }, { t: "(−2 ; −1/8)", e: "rec.inverse-prise-pour-reciproque" }] },
    "sens-pari": { capacites: [], juste: null, options: [{ t: "décroît, comme g", e: "aucune" }, { t: "croît : le miroir renverse le se", e: "aucune" }, { t: "croît, comme 1/g, l’inverse de g", e: "aucune" }] },
    asymptote: { capacites: EX, juste: 0, options: [{ t: "l’asymptote verticale x = 2", e: "aucune" }, { t: "l’asymptote horizontale y = 2", e: "rec.asymptote-gardee" }, { t: "l’asymptote horizontale y = −2", e: "rec.asymptote-gardee" }] },
    "pente-pari": { capacites: [], juste: null, options: [{ t: "1/3", e: "aucune" }, { t: "3", e: "aucune" }, { t: "−3", e: "aucune" }] },
    rappel: { capacites: EX, juste: 0, options: [{ t: "[−1 ; 3]", e: "aucune" }, { t: "[0 ; 2]", e: "rec.j-recopie" }, { t: "[3 ; −1]", e: "rec.bornes-j-ordre" }] },
    formule: { capacites: DE, juste: 0, options: [{ t: "(f⁻¹)′(y) = 1/f′(f⁻¹(y)), si f′(", e: "aucune" }, { t: "(f⁻¹)′(y) = 1/f′(y), si f′(y) ≠", e: "rec.derivee-au-mauvais-point" }, { t: "(f⁻¹)′(y) = f′(y), si f′(y) ≠ 0", e: "rec.pente-gardee" }] },
    "verticale-pari": { capacites: [], juste: null, options: [{ t: "verticale : k⁻¹ n’est pas dériva", e: "aucune" }, { t: "horizontale : (k⁻¹)′(1) = 0", e: "aucune" }, { t: "deux demi-tangentes : un point a", e: "aucune" }] },
    "retour-cube": { capacites: DE, juste: 0, options: [{ t: "1/12", e: "aucune" }, { t: "1/192", e: "rec.derivee-au-mauvais-point" }, { t: "12", e: "rec.pente-gardee" }] },
    bac: { capacites: EX, juste: 0, options: [{ t: "dire que f est continue et stric", e: "aucune" }, { t: "résoudre l’équation f(x) = y pou", e: "rec.expression-demandee" }, { t: "montrer que f′(x) < 0 pour tout", e: "rec.stricte-monotonie-derivee" }] },
    "bac-calc": { capacites: DE, juste: 0, options: [{ t: "f′(2 + ln 3) = −(eln 3 − 1)² = −", e: "aucune" }, { t: "f′(2 − ln 3) = −(e−ln 3 − 1)² =", e: "rec.derivee-au-mauvais-point" }, { t: "f′(2 − ln 3) = (e−ln 3 − 1)² = 4", e: "rec.signe-perdu" }] },
    "bac-2": { capacites: EX, juste: 0, options: [{ t: "g(1) = −2 et lim+∞ g = +∞, donc", e: "aucune" }, { t: "g est définie sur [1, +∞[, donc", e: "rec.j-recopie" }, { t: "g(1) = −2 et lim+∞ g = +∞, donc", e: "rec.borne-prise-ouverte" }, { t: "g est définie sur [1, +∞[ et lim", e: "rec.j-recopie" }] },
    "bac-2-trace": { capacites: EX, juste: 0, options: [{ t: "en (−2, 1), avec une tangente ve", e: "aucune" }, { t: "en (1, −2), avec une tangente ho", e: "rec.autre-symetrie" }, { t: "en (−2, 1), avec une tangente ho", e: "rec.tangente-verticale-oubliee" }] },
    "rolle-1691": { capacites: [], juste: null, options: [{ t: "en un x de ]2 ; 3[", e: "aucune" }, { t: "en x = 2, au milieu des racines", e: "aucune" }, { t: "en un x de ]1 ; 2[", e: "aucune" }] },
    "rolle-abs": { capacites: [], juste: null, options: [{ t: "ne vaut jamais 0 : elle vaut −1", e: "aucune" }, { t: "vaut 0 en x = 0, au creux du V,", e: "aucune" }, { t: "vaut 0 quelque part, puisque f(−", e: "aucune" }] },
    "rolle-fprime": { capacites: RO, juste: 0, options: [{ t: "Rolle à d′ sur [−1 ; 1]", e: "aucune" }, { t: "Rolle à d sur [−1 ; 1]", e: "rec.rolle-mauvaise-fonction" }, { t: "Rolle à d″ sur [−1 ; 1]", e: "rec.rolle-mauvaise-fonction" }] },
    "corde-pari": { capacites: [], juste: null, options: [{ t: "en x = 5/2, le milieu", e: "aucune" }, { t: "en un x de ]1 ; 5/2[", e: "aucune" }, { t: "en un x de ]5/2 ; 4[", e: "aucune" }] },
    "taf-encadre": { capacites: RO, juste: 0, options: [{ t: "t/(2√(1 + t)) < √(1 + t) − 1 < t", e: "aucune" }, { t: "t/2 < √(1 + t) − 1 < t/(2√(1 + t", e: "rec.bornes-inversees" }, { t: "√(1 + t) − 1 = t/(2√(1 + t/2))", e: "rec.c-au-milieu" }] },
    "iaf-borne": { capacites: RO, juste: 0, options: [{ t: "√9,3 − 3 ≤ 0,05", e: "aucune" }, { t: "√9,3 − 3 ≤ 0,008", e: "rec.k-oublie" }, { t: "√9,3 − 3 = 0,05", e: "rec.c-calcule" }, { t: "√9,3 − 3 = 0,008", e: "rec.c-calcule" }] },
    "valeur-abs": { capacites: RO, juste: 0, options: [{ t: "1/4", e: "aucune" }, { t: "1/16", e: "rec.borne-abs" }, { t: "−1/16", e: "rec.borne-abs" }] },
    "iaf-ecart": { capacites: RO, juste: 0, options: [{ t: "|w(un) − w(α)| ≤ ½|un − α|, par", e: "aucune" }, { t: "w(un) − w(α) ≤ ½(un − α), par l’", e: "rec.borne-abs" }, { t: "w(un) − w(α) = ½(un − α), par le", e: "rec.c-calcule" }] },
    "contraction-pari": { capacites: [], juste: null, options: [{ t: "au plus 1/512", e: "aucune" }, { t: "au plus 1/10", e: "aucune" }, { t: "au plus 1", e: "aucune" }] },
    "bac-sm-suite": { capacites: RO, juste: 0, options: [{ t: "écrire a = 1 + f(a), puis an+1 −", e: "aucune" }, { t: "écrire an+1 − a = f(an − a), pui", e: "rec.f-lineaire" }, { t: "calculer a, puis comparer an+1 e", e: "rec.c-calcule" }] },
    "bac-sm": { capacites: RO, juste: 0, options: [{ t: "vérifier que f′ est continue sur", e: "aucune" }, { t: "vérifier que f′(0) = f′(1) = 0,", e: "rec.rolle-sans-derivabilite" }, { t: "calculer f″ en dérivant f′, puis", e: "rec.c-calcule" }] },
    "bac-sm-taf": { capacites: RO, juste: 0, options: [{ t: "il existe c entre x et x0 tel qu", e: "aucune" }, { t: "il existe c entre x et x0 tel qu", e: "rec.rolle-mauvaise-fonction" }, { t: "en prenant c = x0 : f″(x) − f″(x", e: "rec.c-calcule" }, { t: "en prenant c = x0 : f″(x) − f″(x", e: "rec.c-calcule" }] },
    "bac-sm-signe": { capacites: RO, juste: 0, options: [{ t: "f‴(x) = 4(3 − x)e−x > 0 sur [0,", e: "aucune" }, { t: "f‴(x) = 4(x − 1)e−x ≤ 0 sur [0,", e: "rec.signe-perdu" }, { t: "f‴(x) = 4((3 − x)e−x + 1) > 0 su", e: "inattention" }, { t: "f‴(x) = −4e−x < 0 sur [0, 1]", e: "der.produit-uv" }] },
    "bac-sm-fin": { capacites: RO, juste: 0, options: [{ t: "f″ < 0 avant x0, f″ > 0 après :", e: "aucune" }, { t: "f″(x0) = 0 : f″ s’annule en x0,", e: "aucune" }, { t: "f″(x) a le signe de x0 − x : I e", e: "rec.quotient-signe-denominateur" }] },
    q1: { capacites: EX, juste: 0, options: [{ t: "fausse : f⁻¹(9) est le x tel que", e: "aucune" }, { t: "juste : f⁻¹ se lit « f puissance", e: "rec.inverse-prise-pour-reciproque" }, { t: "fausse : f⁻¹(9) vaut 1/9, pas 1/", e: "rec.inverse-prise-pour-reciproque" }] },
    q2: { capacites: EX, juste: 0, options: [{ t: "fausse : J se calcule, J = f([0", e: "aucune" }, { t: "juste : f⁻¹ est définie là où f", e: "rec.j-recopie" }, { t: "fausse : il faut [3 ; −5], dans", e: "rec.bornes-j-ordre" }] },
    q3: { capacites: DE, juste: 0, options: [{ t: "fausse : g′(0) = 1, donc (g⁻¹)′(", e: "aucune" }, { t: "juste : g′(1) = 0, donc (g⁻¹)′(1", e: "rec.derivee-au-mauvais-point" }, { t: "fausse : g′(1) = 0, donc (g⁻¹)′(", e: "rec.pente-gardee" }] },
  },
  gabarits: {
    "rec-intervalle-j": {
      capacites: ["maths-sexp 1.2.11", "maths-sm 1.2.7"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "borne atteinte prise pour ouverte": "rec.borne-prise-ouverte",
        "J recopié depuis I": "rec.j-recopie",
        "borne de I prise pour borne de J": "rec.j-recopie",
        "limite prise pour valeur atteinte": "tvi.limite-prise-pour-valeur",
        "bornes de J rangées dans l’ordre de I": "rec.bornes-j-ordre",
        "signe de f(0) perdu": "rec.signe-perdu",
      },
    },
    "rec-expression": {
      capacites: ["maths-sm 1.2.6"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "mauvaise branche de la racine": "rec.restriction-oubliee",
        "f⁻¹ confondue avec 1/f": "rec.inverse-prise-pour-reciproque",
        "bornes de J mal calculées": "rec.bornes-j-ordre",
        "domaine I recopié": "rec.j-recopie",
        "signes changés": "inattention",
        "multiplié au lieu de diviser": "inattention",
      },
    },
    "rec-derivee-point": {
      capacites: ["maths-sexp 1.2.11", "maths-sm 1.3.7"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "1/f′(b) au lieu de 1/f′(a)": "rec.derivee-au-mauvais-point",
        "signe perdu": "rec.signe-perdu",
        "dérivable alors que f′(a) = 0": "rec.tangente-verticale-oubliee",
        "tangente de f gardée pour f⁻¹": "rec.tangente-verticale-oubliee",
      },
    },
    "rec-courbe": {
      capacites: ["maths-sexp 1.2.11", "maths-sm 1.2.7", "maths-sm 1.3.7"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "mauvaise symétrie": "rec.autre-symetrie",
        "asymptote gardée": "rec.asymptote-gardee",
        "sens de variation renversé": "rec.miroir-renverse-sens",
        "signe de la pente changé": "rec.signe-perdu",
        "pente gardée": "rec.pente-gardee",
        "tangente horizontale gardée": "rec.tangente-verticale-oubliee",
      },
    },
    "rec-probleme": {
      capacites: ["maths-sexp 1.2.11", "maths-sm 1.2.7", "maths-sm 1.3.7"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "borne atteinte prise pour ouverte": "rec.borne-prise-ouverte",
        "J recopié depuis I": "rec.j-recopie",
        "mauvaise symétrie": "rec.autre-symetrie",
        "tangente horizontale gardée": "rec.tangente-verticale-oubliee",
        "1/g′(b) au lieu de 1/g′(a)": "rec.derivee-au-mauvais-point",
      },
    },
    "rolle-hypotheses": {
      capacites: ["maths-sm 1.3.17"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "c pris au milieu": "rec.c-au-milieu",
        "Rolle sans la dérivabilité": "rec.rolle-sans-derivabilite",
        "Rolle sans f(a) = f(b)": "rec.rolle-sans-derivabilite",
        "dérivabilité d’un polynôme mise en doute": "inattention",
        "Rolle refusé car f(a) = 0": "rec.rolle-valeurs-nulles",
      },
    },
    "rolle-derivees": {
      capacites: ["maths-sm 1.3.17"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "Rolle appliqué à f au lieu de f′": "rec.rolle-mauvaise-fonction",
        "c remplacé par x₀": "rec.c-calcule",
        "facteur (x − x₀) oublié": "rec.k-oublie",
        "Rolle au lieu du théorème des accroissements finis": "rec.rolle-mauvaise-fonction",
      },
    },
    "iaf-encadrer": {
      capacites: ["maths-sm 1.3.17"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "|f′| prise au mauvais bout": "rec.borne-abs",
        "f prise pour f′": "rec.borne-abs",
        "égalité au lieu d’inégalité": "rec.c-calcule",
        "k divisé au lieu de multiplié": "rec.k-oublie",
        "facteur (b − a) oublié": "rec.k-oublie",
        "f′ mal dérivée": "inattention",
        "k pris égal au plus grand f′ d’une fonction décroissante": "rec.borne-abs",
      },
    },
    "iaf-suite": {
      capacites: ["maths-sm 1.3.17", "maths-sm 1.1.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "valeurs absolues oubliées": "rec.borne-abs",
        "égalité au lieu d’inégalité": "rec.c-calcule",
        "k·n au lieu de kⁿ": "rec.k-fois-n",
        "exposant décalé": "rec.exposant-decale",
        "limite de la majoration prise pour celle de la suite": "aucune",
        "premier terme pris pour la limite": "aucune",
        "tendre vers 0 confondu avec s’annuler": "aucune",
      },
    },
    "taf-encadrer-expression": {
      capacites: ["maths-sm 1.3.17"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "bornes inversées": "rec.bornes-inversees",
        "c pris égal à une borne": "rec.c-calcule",
        "c pris au milieu": "rec.c-au-milieu",
      },
    },
  },
};
