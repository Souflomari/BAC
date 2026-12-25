/**
 * Catalogue d'apprentissage de la leçon `integration-parties` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/integration-parties-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/integration-parties.js` (les libellés `erreur`,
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

const IP = ["maths-sexp 1.3.1", "maths-sm 1.4.1"];
const EN = ["maths-sexp 1.3.2", "maths-sm 1.4.4"];
const VO = ["maths-sexp 1.3.4", "maths-sm 1.4.3"];
const SM = ["maths-sm 1.4.1"];

export const INTEGRATION_PARTIES: CatalogueLecon = {
  lecon: "integration-parties",
  matiere: "maths",
  signature:
    "ln-pari,ln-curseur,sav-test,dessus,empiler,dessous,ipp-nom,choix-pari,choix-ln,chaine,chaine-fin,retour-ln,retour-calcul,retour-rectangle,encadrer-pari,moyenne-ineg,rappel,coupe-pari,tranche,volume-nom,haytham,volume-calc,cm3,volume-ln,bac,bac-calc,bac-2,bac-2-calc,bac-2-fin,bac-redige,sm-double,sm-inegalite,q1,q2,q3,fin",
  questions: {
    "ln-pari": { capacites: [], juste: null, options: [{ t: "ne se calcule pas : on ne peut q", e: "aucune" }, { t: "se calcule seulement de façon ap", e: "aucune" }, { t: "se calcule exactement, en passan", e: "aucune" }] },
    "sav-test": { capacites: [], juste: 0, options: [{ t: "x ex + ex", e: "aucune" }, { t: "ex", e: "der.produit-uv" }, { t: "x ex", e: "ipp.x-traite-comme-constante" }] },
    dessus: { capacites: IP, juste: 0, options: [{ t: "e = 1 × e1 − 0 × e0", e: "aucune" }, { t: "e + 1/2 = 1 × (1 + 2e)/2", e: "ipp.aire-trapeze" }, { t: "−e = 0 × e0 − 1 × e1", e: "ipp.bornes-echangees" }] },
    empiler: { capacites: [], juste: null, options: [{ t: "vaut (1 + e)/2 ≈ 1,86 : un trapè", e: "aucune" }, { t: "vaut √e ≈ 1,65 : un rectangle à", e: "aucune" }, { t: "vaut e − 1 ≈ 1,72 : la région so", e: "aucune" }] },
    dessous: { capacites: IP, juste: 0, options: [{ t: "1", e: "aucune" }, { t: "2e − 1", e: "ipp.signe-oppose" }, { t: "e/2", e: "ipp.primitive-chaque-facteur" }] },
    "choix-pari": { capacites: [], juste: null, options: [{ t: "donne 1, aussi vite", e: "aucune" }, { t: "donne 1, par une intégrale plus", e: "aucune" }, { t: "donne un autre nombre que 1", e: "aucune" }] },
    "choix-ln": { capacites: IP, juste: 0, options: [{ t: "u(x) = ln x et v′(x) = x²", e: "aucune" }, { t: "u(x) = x² et v′(x) = ln x", e: "ipp.choix-mal-fait" }, { t: "u(x) = x² ln x et v′(x) = 1", e: "ipp.produit-entier-comme-u" }] },
    chaine: { capacites: IP, juste: 0, options: [{ t: "[x² ex]01 − ∫01 2x ex dx", e: "aucune" }, { t: "[x² ex]01 + ∫01 2x ex dx", e: "ipp.signe-oppose" }, { t: "[2x ex]01 − ∫01 2ex dx", e: "ipp.u-prime-dans-crochet" }] },
    "chaine-fin": { capacites: IP, juste: 0, options: [{ t: "e − 2", e: "aucune" }, { t: "e − 1", e: "ipp.coefficient-perdu" }, { t: "2 − e", e: "ipp.mauvais-morceau-reutilise" }] },
    "retour-ln": { capacites: IP, juste: 0, options: [{ t: "on peut : u(x) = ln x, v′(x) = 1", e: "aucune" }, { t: "on peut : u(x) = 1, v′(x) = ln x", e: "ipp.v-prime-egale-recherche" }, { t: "on ne peut pas : ln x n’est pas", e: "ipp.un-seul-terme" }] },
    "retour-calcul": { capacites: IP, juste: 0, options: [{ t: "= (e × 1 − 1 × 0) − (e − 1)", e: "aucune" }, { t: "= (e × 1 − 1 × 1) − (e − 1)", e: "ipp.valeur-aux-bornes-mal-lue" }, { t: "= (e × 1 − 1 × 0) − (1 − e)", e: "ipp.bornes-echangees" }] },
    "retour-rectangle": { capacites: IP, juste: 0, options: [{ t: "la région entre la courbe, les d", e: "aucune" }, { t: "la région entre la courbe, l’axe", e: "ipp.regions-confondues" }, { t: "la région entre les deux axes, l", e: "ipp.regions-confondues" }] },
    "encadrer-pari": { capacites: [], juste: null, options: [{ t: "ne s’encadre pas non plus", e: "aucune" }, { t: "vaut 6, le trapèze sous la corde", e: "aucune" }, { t: "se coince entre deux rectangles", e: "aucune" }] },
    "moyenne-ineg": { capacites: EN, juste: 0, options: [{ t: "2 ≤ K ≤ 10", e: "aucune" }, { t: "1 ≤ K ≤ 5", e: "ipp.moyenne-sans-longueur" }, { t: "0 ≤ K ≤ 4", e: "ipp.moyenne-bornes-de-x" }] },
    rappel: { capacites: IP, juste: 0, options: [{ t: "[−x e−x]01 − ∫01 (−e−x) dx", e: "aucune" }, { t: "[−x e−x]01 + ∫01 (−e−x) dx", e: "ipp.signe-oppose" }, { t: "[x e−x]01 − ∫01 e−x dx", e: "ipp.primitive-exp-sans-diviser" }] },
    "coupe-pari": { capacites: [], juste: null, options: [{ t: "un disque plein, de rayon f(x)", e: "aucune" }, { t: "un cercle de rayon f(x), sans in", e: "aucune" }, { t: "un segment, de longueur f(x)", e: "aucune" }] },
    tranche: { capacites: VO, juste: 0, options: [{ t: "π f(x)2", e: "aucune" }, { t: "2π f(x)", e: "ipp.volume-circonference" }, { t: "π f(x)", e: "ipp.volume-sans-carre" }] },
    haytham: { capacites: [], juste: null, options: [{ t: "les 2/3 : comme l’arche dans son", e: "aucune" }, { t: "plus des 2/3 : en tournant, tout", e: "aucune" }, { t: "moins des 2/3 : les bouts, bas,", e: "aucune" }] },
    "volume-calc": { capacites: VO, juste: 0, options: [{ t: "8π u.v.", e: "aucune" }, { t: "16π/3 u.v.", e: "ipp.volume-sans-carre" }, { t: "8 u.v.", e: "ipp.volume-sans-pi" }] },
    cm3: { capacites: VO, juste: 0, options: [{ t: "64π cm³", e: "aucune" }, { t: "32π cm³", e: "ipp.volume-unite-k" }, { t: "16π cm³", e: "ipp.volume-unite-k" }] },
    "volume-ln": { capacites: VO, juste: 0, options: [{ t: "π u.v.", e: "aucune" }, { t: "πe u.v.", e: "ipp.crochet-seul" }, { t: "π/2 u.v.", e: "ipp.puissance-sans-derivee" }] },
    bac: { capacites: IP, juste: 0, options: [{ t: "poser u(x) = ln x et v′(x) = x", e: "aucune" }, { t: "poser u(x) = x et v′(x) = ln x", e: "ipp.choix-mal-fait" }, { t: "poser u(x) = 1 et v′(x) = x ln x", e: "ipp.v-prime-egale-recherche" }] },
    "bac-calc": { capacites: IP, juste: 0, options: [{ t: "= e²/2 − [x²/4]1e", e: "aucune" }, { t: "= e²/2 − 1/2 − [x²/4]1e", e: "ipp.valeur-aux-bornes-mal-lue" }, { t: "= e²/2 − [x²/2]1e", e: "ipp.simplification-perdue" }] },
    "bac-2": { capacites: IP, juste: 0, options: [{ t: "J = [(x + 1)² ex]−10 − ∫−10 2(x", e: "aucune" }, { t: "J = [(x + 1)² ex]−10 − ∫−10 (x +", e: "ipp.coefficient-perdu" }, { t: "J = [(x + 1)² ex]−10 + ∫−10 2(x", e: "ipp.signe-oppose" }] },
    "bac-2-calc": { capacites: IP, juste: 0, options: [{ t: "= 1 × e0 − 0 × e−1 = 1", e: "aucune" }, { t: "= 1 × e0 − 1 × e−1 = 1 − e−1", e: "ipp.valeur-aux-bornes-mal-lue" }, { t: "= 0 × e−1 − 1 × e0 = −1", e: "ipp.bornes-echangees" }] },
    "bac-2-fin": { capacites: IP, juste: 0, options: [{ t: "∫−10 2(x + 1)ex dx = 2I = 2/e", e: "aucune" }, { t: "∫−10 2(x + 1)ex dx = I = 1/e", e: "ipp.coefficient-perdu" }, { t: "∫−10 2(x + 1)ex dx = 2[(x + 1)ex", e: "ipp.primitive-pour-derivee" }] },
    "sm-double": { capacites: SM, juste: 0, options: [{ t: "= [(x²/2)(ln x)²]1e − ∫1e x ln x", e: "aucune" }, { t: "= [(x²/2)(ln x)²]1e − ∫1e 2x ln", e: "ipp.simplification-perdue" }, { t: "= [(x²/2)(ln x)²]1e + ∫1e x ln x", e: "ipp.signe-oppose" }] },
    "sm-inegalite": { capacites: EN, juste: 0, options: [{ t: "f ≤ 0 sur [0, α], donc ∫0α f(x)", e: "aucune" }, { t: "∫0α f(x) dx est une aire, donc e", e: "ipp.integrale-aire-positive" }, { t: "f(α) = 0, donc ∫0α f(x) dx = 0 :", e: "ipp.valeur-en-un-point" }] },
    q1: { capacites: IP, juste: 0, options: [{ t: "le signe : on retranche l’intégr", e: "aucune" }, { t: "aucune : les deux morceaux s’add", e: "ipp.signe-oppose" }, { t: "le choix : il fallait u(x) = ex", e: "ipp.choix-mal-fait" }] },
    q2: { capacites: VO, juste: 0, options: [{ t: "le carré porte sur f(x) : V = 7π", e: "aucune" }, { t: "aucune : on intègre, puis on élè", e: "ipp.volume-carre-sur-integrale" }, { t: "il manque un facteur 2 : un tour", e: "ipp.volume-circonference" }] },
    q3: { capacites: IP, juste: 0, options: [{ t: "le 2 est perdu : l’intégrale vau", e: "aucune" }, { t: "aucune : le 2 de u′ reste hors d", e: "ipp.coefficient-perdu" }, { t: "le crochet : il vaut 4, donc J =", e: "ipp.valeur-aux-bornes-mal-lue" }] },
  },
  gabarits: {
    "ipp-choix": {
      capacites: ["maths-sexp 1.3.1", "maths-sm 1.4.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "intégrer ln x : v′ = ln x": "ipp.choix-mal-fait",
        "le produit entier comme u": "ipp.produit-entier-comme-u",
        "dériver cos ou sin et intégrer le polynôme": "ipp.choix-mal-fait",
        "ln x coupé en x et (ln x)/x": "ipp.choix-mal-fait",
        "v′ = ln x pour ln x seul": "ipp.v-prime-egale-recherche",
        "dériver l’exponentielle et intégrer le polynôme": "ipp.choix-mal-fait",
      },
    },
    "ipp-calcul": {
      capacites: ["maths-sexp 1.3.1", "maths-sm 1.4.1"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "u′ dans le crochet": "ipp.u-prime-dans-crochet",
        "signe de la formule : un + à la place du −": "ipp.signe-oppose",
        "e⁰ lu 0": "ipp.valeur-aux-bornes-mal-lue",
        "chaque facteur primitivé": "ipp.primitive-chaque-facteur",
        "F(a) − F(b)": "ipp.bornes-echangees",
        "crochet seul : l’intégrale qui reste oubliée": "ipp.crochet-seul",
        "ln 1 lu 1": "ipp.valeur-aux-bornes-mal-lue",
        "l’exponentielle prise pour sa propre primitive": "ipp.primitive-exp-sans-diviser",
      },
    },
    "ipp-enchainee": {
      capacites: ["maths-sexp 1.3.1", "maths-sm 1.4.1"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "signe de la formule : un + à la place du −": "ipp.signe-oppose",
        "le 2 de u′ perdu": "ipp.coefficient-perdu",
        "h évaluée à la place de sa primitive": "ipp.primitive-pour-derivee",
        "crochet seul : l’intégrale qui reste oubliée": "ipp.crochet-seul",
        "F(a) − F(b)": "ipp.bornes-echangees",
        "ln 1 lu 1": "ipp.valeur-aux-bornes-mal-lue",
        "valeur de G(e) mal évaluée": "ipp.valeur-aux-bornes-mal-lue",
        "borne du bas oubliée dans le crochet": "ipp.valeur-aux-bornes-mal-lue",
        "valeur de G(1) mal évaluée": "ipp.valeur-aux-bornes-mal-lue",
      },
    },
    "ipp-double": {
      capacites: ["maths-sm 1.4.1"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "facteur 2 perdu à la première": "ipp.coefficient-perdu",
        "signe à la première intégration": "ipp.signe-oppose",
        "signe à la seconde intégration": "ipp.signe-oppose",
        "arrêt après la première intégration": "ipp.crochet-seul",
        "l’exponentielle prise pour sa propre primitive": "ipp.primitive-exp-sans-diviser",
        "facteur 1/2 perdu en simplifiant": "ipp.simplification-perdue",
      },
    },
    "encadrer-moyenne": {
      capacites: ["maths-sexp 1.3.2", "maths-sm 1.4.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "a + b à la place de b − a": "ipp.moyenne-sans-longueur",
        "longueur de l’intervalle oubliée": "ipp.moyenne-sans-longueur",
        "m et M intervertis": "ipp.moyenne-intervertis",
        "seule la borne du haut, sans la longueur": "ipp.moyenne-sans-longueur",
        "longueur ajoutée au lieu d’être multipliée": "ipp.moyenne-sans-longueur",
        "bornes de x au lieu des valeurs de f": "ipp.moyenne-bornes-de-x",
      },
    },
    "positivite-inegalite": {
      capacites: ["maths-sexp 1.3.2", "maths-sm 1.4.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "une intégrale est une aire : jugée positive": "ipp.integrale-aire-positive",
        "f(α) = 0 : intégrale jugée nulle": "ipp.valeur-en-un-point",
        "bornes dans le mauvais ordre": "ipp.positivite-bornes-inversees",
        "ordre de x² et de x inversé": "inattention",
        "conclusion en égalité": "inattention",
      },
    },
    "volume": {
      capacites: ["maths-sexp 1.3.4", "maths-sm 1.4.3"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "le rayon n’est pas élevé au carré": "ipp.volume-sans-carre",
        "u.v. → cm³ avec k² ou k au lieu de k³": "ipp.volume-unite-k",
        "l’intégrale rendue sans π": "ipp.volume-sans-pi",
        "le carré posé sur l’intégrale": "ipp.volume-carre-sur-integrale",
        "2π ou la circonférence au lieu du disque": "ipp.volume-circonference",
        "volume laissé en u.v.": "ipp.volume-unite-k",
      },
    },
    "volume-ipp": {
      capacites: ["maths-sexp 1.3.4", "maths-sexp 1.3.1", "maths-sm 1.4.3", "maths-sm 1.4.1"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "le rayon n’est pas élevé au carré": "ipp.volume-sans-carre",
        "l’intégrale rendue sans π": "ipp.volume-sans-pi",
        "crochet seul : l’intégrale qui reste oubliée": "ipp.crochet-seul",
        "signe de la formule : un + à la place du −": "ipp.signe-oppose",
        "u.v. → cm³ avec k² ou k au lieu de k³": "ipp.volume-unite-k",
        "crochet oublié : l’intégrale qui reste seule": "inattention",
        "F(a) − F(b)": "ipp.bornes-echangees",
      },
    },
  },
};
