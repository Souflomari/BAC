/**
 * Catalogue d'apprentissage de la leçon `ln-fonction` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/ln-fonction-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/ln-fonction.js` (les libellés `erreur`,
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

const LIM = ["maths-sexp 1.2.19", "maths-sm 1.3.11"];
const DER = ["maths-sexp 1.2.6", "maths-sexp 1.2.7", "maths-sm 1.3.2", "maths-sm 1.3.3"];
const ETU = ["maths-sexp 1.2.22", "maths-sm 1.3.16"];
const INE = ["maths-sexp 1.2.13", "maths-sm 1.3.6"];
const ETD = ["maths-sexp 1.2.19", "maths-sexp 1.2.22", "maths-sexp 1.2.7", "maths-sm 1.3.11", "maths-sm 1.3.16", "maths-sm 1.3.3"];
const CON = ["maths-sexp 1.2.1", "maths-sm 1.2.1"];
const LOG = ["maths-sexp 1.2.18"];

export const LN_FONCTION: CatalogueLecon = {
  lecon: "ln-fonction",
  matiere: "maths",
  signature:
    "feuille-pari,feuille-curseur,savoir,sav-rappel,sans-fin,zero-plus,tableau-ln,tangente1,position-pari,preuve-tangente,taux-1,habille,mercator,course-pari,course-preuve,croissances-nom,x-ln-x,branche,rappel,retour-carre,retour-direction,ln-u,ln-u-signe,ln-u-nom,ln-3x,etude-0,etude-inf,etude-derivee,etude-signe,etude-signe-f,etude-solutions,bac,bac-calc,bac-lim,bac-branche,bac-copie,bac-2,bac-2-inf,bac-2-fin,bac-redige,log-nom,log-calc,log-equation,q1,q2,q3,fin",
  questions: {
    "feuille-pari": { capacites: [], juste: null, options: [{ t: "l’atteint, à quelques mètres", e: "aucune" }, { t: "l’atteint, plus loin que la Lune", e: "aucune" }, { t: "ne l’atteint jamais, elle plafon", e: "aucune" }] },
    savoir: { capacites: [], juste: 0, options: [{ t: "2", e: "aucune" }, { t: "0,5", e: "lnf.pente-abscisse-confondues" }, { t: "−0,69", e: "lnf.pente-abscisse-confondues" }] },
    "sans-fin": { capacites: LIM, juste: 0, options: [{ t: "x = 21 500", e: "aucune" }, { t: "x = 21 200", e: "ln.nombre-et-logarithme" }, { t: "aucun : ln plafonne avant", e: "lnf.ralentir-plafonner" }] },
    "zero-plus": { capacites: LIM, juste: 0, options: [{ t: "−∞", e: "aucune" }, { t: "0", e: "ln.zero-et-un" }, { t: "+∞", e: "lnf.signe-ln-oublie" }] },
    tangente1: { capacites: ETU, juste: 0, options: [{ t: "y = x − 1", e: "aucune" }, { t: "y = x", e: "der.tangente-sans-a" }, { t: "y = 0", e: "der.valeur-et-derivee" }] },
    "position-pari": { capacites: [], juste: null, options: [{ t: "au-dessous de sa tangente", e: "aucune" }, { t: "au-dessus de sa tangente", e: "aucune" }, { t: "de part et d’autre, elle la trav", e: "aucune" }] },
    "preuve-tangente": { capacites: INE, juste: 0, options: [{ t: "négatif : x − 1 < 0", e: "aucune" }, { t: "positif : x > 0", e: "lnf.positif-etendu" }, { t: "nul : g(1) = 0", e: "lnf.valeur-signe-derivee" }] },
    "taux-1": { capacites: LIM, juste: 0, options: [{ t: "1", e: "aucune" }, { t: "0", e: "limites.forme-prise-pour-valeur" }, { t: "elle n’existe pas", e: "limites.indeterminee-sans-limite" }] },
    habille: { capacites: LIM, juste: 0, options: [{ t: "3", e: "aucune" }, { t: "1", e: "lnf.facteur-multiplicatif" }, { t: "1/3", e: "lnf.facteur-multiplicatif" }] },
    mercator: { capacites: [], juste: null, options: [{ t: "x", e: "aucune" }, { t: "ln x", e: "aucune" }, { t: "1 + x", e: "aucune" }] },
    "course-pari": { capacites: [], juste: null, options: [{ t: "tend vers 0", e: "aucune" }, { t: "tend vers 1", e: "aucune" }, { t: "tend vers +∞", e: "aucune" }] },
    "course-preuve": { capacites: LIM, juste: 0, options: [{ t: "X = √x", e: "aucune" }, { t: "X = x", e: "aucune" }, { t: "X = x²", e: "aucune" }] },
    "x-ln-x": { capacites: LIM, juste: 0, options: [{ t: "−(ln X)/X", e: "aucune" }, { t: "(ln X)/X", e: "ln.inverse-mal-traite" }, { t: "X ln X", e: "lnf.changement-variable-mal-fait" }] },
    branche: { capacites: ETU, juste: 0, options: [{ t: "une branche parabolique de direc", e: "aucune" }, { t: "une asymptote horizontale, d’équ", e: "der.fxs-et-f" }, { t: "une branche parabolique de direc", e: "der.branches-ox-oy" }] },
    rappel: { capacites: LIM, juste: 0, options: [{ t: "−∞", e: "aucune" }, { t: "0", e: "ln.zero-et-un" }, { t: "+∞", e: "lnf.signe-ln-oublie" }] },
    "retour-carre": { capacites: [], juste: 0, options: [{ t: "élever la distance au carré", e: "aucune" }, { t: "doubler la distance", e: "lnf.ln-dilatation" }, { t: "multiplier la distance par e", e: "lnf.ln-dilatation" }] },
    "ln-u": { capacites: DER, juste: 0, options: [{ t: "2x/(x² + 1)", e: "aucune" }, { t: "1/(x² + 1)", e: "ln.derivee" }, { t: "2x", e: "ln.derivee" }] },
    "ln-u-signe": { capacites: DER, juste: 0, options: [{ t: "]−∞, 2]", e: "aucune" }, { t: "[2, +∞[", e: "lnf.signe-derivee-inverse" }, { t: "aucun intervalle", e: "lnf.ln-u-croissante" }] },
    "ln-3x": { capacites: DER, juste: 0, options: [{ t: "1/x", e: "aucune" }, { t: "3/x", e: "ln.derivee" }, { t: "1/(3x)", e: "ln.derivee" }] },
    "etude-0": { capacites: ETD, juste: 0, options: [{ t: "−∞", e: "aucune" }, { t: "0", e: "lnf.croissance-sans-forme" }, { t: "+∞", e: "lnf.signe-ln-oublie" }] },
    "etude-inf": { capacites: ETD, juste: 0, options: [{ t: "l’asymptote horizontale y = 0", e: "aucune" }, { t: "une branche parabolique de direc", e: "lnf.branche-limite-finie" }, { t: "l’asymptote verticale x = 0", e: "limites.asymptote-mal-ecrite" }] },
    "etude-derivee": { capacites: DER, juste: 0, options: [{ t: "f′(x) = (1 − ln x)/x²", e: "aucune" }, { t: "f′(x) = (ln x − 1)/x²", e: "der.quotient-ordre" }, { t: "f′(x) = (1 − ln x)/x", e: "lnf.carre-perdu" }] },
    "etude-signe": { capacites: ETD, juste: 0, options: [{ t: "0 < x < e", e: "aucune" }, { t: "0 < x < 1", e: "lnf.ln-seuil-confondu" }, { t: "x > e", e: "ln.croissance-renversee" }] },
    "etude-signe-f": { capacites: ETD, juste: 0, options: [{ t: "négatif : ln x < 0 et x > 0", e: "aucune" }, { t: "positif : f est croissante sur ]", e: "lnf.croissante-positive" }, { t: "inconnu : le tableau ne le dit p", e: "tvi.valeur-interieure-exigee" }] },
    "etude-solutions": { capacites: ETD, juste: 0, options: [{ t: "deux solutions : 1/4 est dans l’", e: "aucune" }, { t: "une solution : 1/4 est entre −∞", e: "tvi.stricte-monotonie-oubliee" }, { t: "aucune : 1/4 n’est pas écrit dan", e: "tvi.valeur-interieure-exigee" }] },
    bac: { capacites: CON, juste: 0, options: [{ t: "calculer la limite de f en 0⁺, l", e: "aucune" }, { t: "calculer f(0) avec la formule 2x", e: "ln.domaine-oublie" }, { t: "calculer f′(x), puis f′(0) pour", e: "lnf.continuite-par-derivee" }] },
    "bac-calc": { capacites: LIM, juste: 0, options: [{ t: "0 : x l’emporte sur ln x", e: "aucune" }, { t: "−∞ : ln x l’emporte sur x", e: "lim.croissances-comparees-envers" }, { t: "aucune limite : forme 0 × ∞", e: "limites.indeterminee-sans-limite" }] },
    "bac-lim": { capacites: LIM, juste: 0, options: [{ t: "2x mis en facteur : f(x) → +∞", e: "aucune" }, { t: "les infinis se compensent : f(x)", e: "limites.infini-moins-infini-nul" }, { t: "−2x l’emporte : f(x) → −∞", e: "lim.croissances-comparees-envers" }] },
    "bac-branche": { capacites: ETU, juste: 0, options: [{ t: "une branche parabolique de direc", e: "aucune" }, { t: "une branche parabolique de direc", e: "der.branches-ox-oy" }, { t: "une asymptote oblique y = 2x", e: "der.oblique-sans-second" }] },
    "bac-2": { capacites: LIM, juste: 0, options: [{ t: "4(t ln t)²", e: "aucune" }, { t: "2(t ln t)²", e: "lnf.changement-variable-mal-fait" }, { t: "4(ln t)²", e: "lnf.changement-variable-mal-fait" }] },
    "bac-2-inf": { capacites: LIM, juste: 0, options: [{ t: "4(ln t / t)²", e: "aucune" }, { t: "4(t ln t)²", e: "lnf.changement-variable-mal-fait" }, { t: "4t(ln t)²", e: "lnf.changement-variable-mal-fait" }] },
    "bac-2-fin": { capacites: LIM, juste: 0, options: [{ t: "0", e: "aucune" }, { t: "+∞", e: "lim.croissances-comparees-envers" }, { t: "1", e: "limites.forme-prise-pour-valeur" }] },
    "log-calc": { capacites: LOG, juste: 0, options: [{ t: "5 + log 2 ≈ 5,30", e: "aucune" }, { t: "5", e: "lnf.log-facteur-oublie" }, { t: "ln(2 × 105) ≈ 12,21", e: "lnf.log-et-ln" }] },
    "log-equation": { capacites: LOG, juste: 0, options: [{ t: "x = log 300 ≈ 2,48", e: "aucune" }, { t: "x = 30", e: "lnf.puissance-lue-produit" }, { t: "x = ln 300 ≈ 5,70", e: "lnf.log-et-ln" }] },
    q1: { capacites: LIM, juste: 0, options: [{ t: "forme indéterminée : x l’emporte", e: "aucune" }, { t: "ln x plafonne : il ne tend pas v", e: "lnf.ralentir-plafonner" }, { t: "forme indéterminée : ln x l’empo", e: "lim.croissances-comparees-envers" }] },
    q2: { capacites: DER, juste: 0, options: [{ t: "il fallait 2/(2x + 1)", e: "aucune" }, { t: "il fallait 2/x", e: "ln.derivee" }, { t: "il fallait −2/(2x + 1)²", e: "ln.derivee" }] },
    q3: { capacites: LIM, juste: 0, options: [{ t: "ln x → −∞ et 1/x → +∞ : la limit", e: "aucune" }, { t: "−∞ sur 0⁺ est indéterminé : on n", e: "lnf.croissance-sans-forme" }, { t: "1/x → +∞ l’emporte : la limite v", e: "lnf.signe-ln-oublie" }] },
  },
  gabarits: {
    "lnf-limites-base": {
      capacites: ["maths-sexp 1.2.19", "maths-sm 1.3.11"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "limite en +∞ lue comme celle en 0⁺": "inattention",
        "ln pris pour borné : ralentir, c’est plafonner": "lnf.ralentir-plafonner",
        "limite de ln(1/x) lue sur x seul": "lnf.signe-ln-oublie",
        "lim en 0⁺ de ln lue comme ln 1 = 0": "ln.zero-et-un",
        "limite infinie lue comme absence d’asymptote": "limites.asymptote-mal-ecrite",
        "asymptotes verticale et horizontale confondues": "limites.asymptote-mal-ecrite",
        "signe du coefficient oublié": "lnf.signe-coefficient-oublie",
        "signe de ln près de 0 oublié": "lnf.signe-ln-oublie",
      },
    },
    "lnf-croissances": {
      capacites: ["maths-sexp 1.2.19", "maths-sm 1.3.11"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "x = t² oublié": "lnf.changement-variable-mal-fait",
        "carré mal développé": "lnf.changement-variable-mal-fait",
        "croissances comparées à l’envers": "lim.croissances-comparees-envers",
        "∞/∞ lu comme 1": "limites.forme-prise-pour-valeur",
        "2 au lieu de 2ᵏ dans la majoration": "lnf.majoration-puissance-oubliee",
        "mauvaise puissance de x au dénominateur": "lnf.majoration-diviseur",
        "coefficient de la majoration pris pour la limite": "lnf.majoration-coefficient-limite",
        "0/0 : pas de limite": "limites.indeterminee-sans-limite",
        "forme 0/0 évaluée 0": "limites.forme-prise-pour-valeur",
        "+∞ − ∞ lu comme 0": "limites.infini-moins-infini-nul",
        "signe de ln près de 0 oublié": "lnf.signe-ln-oublie",
        "croissance comparée sans forme indéterminée": "lnf.croissance-sans-forme",
        "facteur oublié dans ln(1 + ax)/x": "lnf.facteur-multiplicatif",
        "0 × ∞ sans limite": "limites.indeterminee-sans-limite",
      },
    },
    "lnf-derivee-u": {
      capacites: ["maths-sexp 1.2.6", "maths-sexp 1.2.7", "maths-sm 1.3.2", "maths-sm 1.3.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "signe de la dérivée lu à l’envers": "lnf.signe-derivee-inverse",
        "ln u croissante comme ln": "lnf.ln-u-croissante",
        "f(0) pris pour le minimum": "aucune",
        "minimum de u pris pour celui de ln u": "aucune",
        "u′ oublié dans (ln u)′": "ln.derivee",
        "signe moins perdu entre ln(x+a) et ln(x+b)": "lnf.signe-perdu-difference-ln",
        "(ln 3x)′ lu 3/x": "ln.derivee",
        "division par u oubliée": "ln.derivee",
        "u′/u écrit à l’envers": "ln.derivee",
      },
    },
    "lnf-tangente": {
      capacites: ["maths-sexp 1.2.22", "maths-sm 1.3.16"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "tangente sans le point de contact": "der.tangente-sans-a",
        "ln a pris pour pente": "der.valeur-et-derivee",
        "la tangente prise pour une sécante qui coupe la courbe": "lnf.tangente-secante",
        "une courbe croissante supposée au-dessus de sa tangente": "lnf.courbe-croissante-dessus",
        "u(a) pris pour f(a)": "ln.nombre-et-logarithme",
      },
    },
    "lnf-inegalite": {
      capacites: ["maths-sexp 1.2.13", "maths-sm 1.3.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "la valeur de g prise pour le signe de g′": "lnf.valeur-signe-derivee",
        "signe de k pris pour celui de k′": "lnf.valeur-signe-derivee",
        "sens de variation lu à l’envers": "lnf.signe-derivee-inverse",
        "signe de −ln x perdu": "ln.derivee",
        "dérivée de ln x prise égale à x": "ln.derivee",
        "x > 0 étendu à x − 1": "lnf.positif-etendu",
        "dérivée d’un quotient prise comme quotient des dérivées": "der.quotient-ordre",
        "signe perdu en dérivant (x − 1)/x": "der.quotient-ordre",
      },
    },
    "lnf-branches": {
      capacites: ["maths-sexp 1.2.22", "maths-sm 1.3.16"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "lim f prise pour lim f(x)/x": "der.fxs-et-f",
        "f(x) et x mal comparés": "lim.croissances-comparees-envers",
        "axe des abscisses et axe des ordonnées inversés": "der.branches-ox-oy",
        "lim f(x)/x prise pour lim f": "der.fxs-et-f",
        "asymptote oblique avec f(x)/x infini": "limites.asymptote-mal-ecrite",
        "constante de l’asymptote oblique oubliée": "der.oblique-sans-second",
        "branche parabolique pour une asymptote oblique": "der.oblique-sans-second",
        "direction d’un axe lue alors que f(x)/x tend vers 1": "der.branches-ox-oy",
        "asymptote oblique sans limite finie": "der.oblique-sans-second",
        "croissances comparées à l’envers": "lim.croissances-comparees-envers",
        "∞/∞ lu comme 1": "limites.forme-prise-pour-valeur",
        "branche parabolique pour une limite finie": "lnf.branche-limite-finie",
      },
    },
    "lnf-etude": {
      capacites: ["maths-sexp 1.2.19", "maths-sexp 1.2.22", "maths-sexp 1.2.7", "maths-sm 1.3.11", "maths-sm 1.3.16", "maths-sm 1.3.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "signe de la dérivée lu à l’envers": "lnf.signe-derivee-inverse",
        "une seule flèche comptée pour toute la courbe": "tvi.stricte-monotonie-oubliee",
        "1 oublié dans f(1/a)": "lnf.valeur-minimum-fausse",
        "une solution comptée par flèche": "tvi.valeur-interieure-exigee",
        "valeur sous le minimum crue atteinte": "tvi.valeur-interieure-exigee",
        "ln x < 1 lu x < 1": "lnf.ln-seuil-confondu",
        "une valeur oubliée parce qu’elle n’est pas écrite dans le tableau": "tvi.valeur-interieure-exigee",
        "signe de ln(1/a) perdu": "lnf.valeur-minimum-fausse",
        "valeur au-dessus du maximum crue atteinte": "tvi.valeur-interieure-exigee",
      },
    },
    "log-decimal": {
      capacites: ["maths-sexp 1.2.18"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "sens d’une inéquation inversé": "ln.croissance-renversee",
        "log(m × 10^k) = k (oublier log m)": "log.puissance-de-dix",
        "confondre log et ln": "log.confondre-ln",
        "10ˣ lu 10x": "lnf.puissance-lue-produit",
      },
    },
  },
};
