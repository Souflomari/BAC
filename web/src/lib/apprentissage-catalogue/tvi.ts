/**
 * Catalogue d'apprentissage de la leçon `tvi` (format v3)
 * et de ses 6 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/tvi-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/tvi.js` (les libellés `erreur`,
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

const LIM = ["maths-sexp 1.2.1", "maths-sm 1.2.1"];
const TVI_EX = ["maths-sexp 1.2.3", "maths-sm 1.2.2", "maths-sm 1.2.4"];
const TVI_UN = ["maths-sexp 1.2.4", "maths-sm 1.2.4", "maths-sm 1.2.7"];
const TVI_IM = ["maths-sexp 1.2.2", "maths-sm 1.2.3"];
const TVI_SG = ["maths-sexp 1.2.3", "maths-sexp 1.2.4", "maths-sm 1.2.4"];
const TVI_AU = ["maths-sexp 1.2.2", "maths-sexp 1.2.3", "maths-sexp 1.2.4", "maths-sm 1.2.3", "maths-sm 1.2.4", "maths-sm 1.2.7"];
const TVI_DI = ["maths-sm 1.2.5"];
const TVI_CO = ["maths-sm 1.2.2"];

export const TVI: CatalogueLecon = {
  lecon: "tvi",
  matiere: "maths",
  signature:
    "sav-test,sentier-pari,sentier-curseur,saut,continue-nom,boite,entre,bolzano,tvi-nom,strict,unique-tab,image-dec,image-bosse,image-ouvert,image-sol,rappel,auxiliaire,signe,encadrer,retour-sentier,retour-combien,bac,bac-calc,bac-2,bac-2-mono,bac-2-fin,dicho-moitie,dicho-curseur,dicho-etapes,q1,q2,q3,fin",
  questions: {
    "sav-test": { capacites: LIM, juste: 0, options: [{ t: "continue au point 1 : à gauche,", e: "aucune" }, { t: "pas continue au point 1 : la for", e: "limites.continuite-refusee" }, { t: "continue à droite seulement : 3x", e: "limites.laterales-oubliees" }] },
    "sentier-pari": { capacites: [], juste: null, options: [{ t: "existe, quel que soit son rythme", e: "aucune" }, { t: "existe seulement s’il marche au", e: "aucune" }, { t: "n’existe que par chance", e: "aucune" }] },
    saut: { capacites: [], juste: null, options: [{ t: "au moins une fois, quelle que so", e: "aucune" }, { t: "une seule fois, quelle que soit", e: "aucune" }, { t: "peut-être jamais, pour certaines", e: "aucune" }] },
    boite: { capacites: TVI_CO, juste: 1, options: [{ t: "u(x) = (x + 1)/(x − 1)", e: "tvi.quotient-continu-sans-domaine" }, { t: "v(x) = (x + 1)/(x − 3)", e: "aucune" }, { t: "w(x) = 2 si x < 1 ; w(x) = x si", e: "aucune" }] },
    entre: { capacites: TVI_EX, juste: 0, options: [{ t: "−1", e: "aucune" }, { t: "3,5", e: "tvi.images-antecedents-confondus" }, { t: "−3", e: "tvi.valeur-hors-intervalle" }] },
    bolzano: { capacites: [], juste: null, options: [{ t: "exactement une racine", e: "aucune" }, { t: "au moins une racine", e: "aucune" }, { t: "une racine, au milieu", e: "aucune" }] },
    strict: { capacites: TVI_UN, juste: 0, options: [{ t: "exactement une solution", e: "aucune" }, { t: "au moins une solution, peut-être", e: "tvi.stricte-monotonie-oubliee" }, { t: "au moins une solution, peut-être", e: "tvi.stricte-monotonie-oubliee" }] },
    "unique-tab": { capacites: TVI_UN, juste: 0, options: [{ t: "une seule solution : f décroît s", e: "aucune" }, { t: "au moins une solution : −2 < 1 <", e: "tvi.stricte-monotonie-oubliee" }, { t: "aucune solution : 1 n’est pas éc", e: "tvi.valeur-interieure-exigee" }] },
    "image-dec": { capacites: TVI_IM, juste: 0, options: [{ t: "[−1 ; 5]", e: "aucune" }, { t: "[5 ; −1]", e: "tvi.ordre-bornes-image" }, { t: "]−1 ; 5[", e: "tvi.bornes-image-exclues" }] },
    "image-bosse": { capacites: TVI_IM, juste: 0, options: [{ t: "[0 ; 9]", e: "aucune" }, { t: "[4 ; 9]", e: "tvi.extremum-interieur" }, { t: "[0 ; 4]", e: "tvi.extremum-interieur" }] },
    "image-ouvert": { capacites: TVI_IM, juste: 0, options: [{ t: "]−∞ ; 2[", e: "aucune" }, { t: "]−∞ ; 2]", e: "tvi.limite-prise-pour-valeur" }, { t: "]0 ; 2[", e: "tvi.images-antecedents-confondus" }] },
    "image-sol": { capacites: TVI_AU, juste: 0, options: [{ t: "une seule solution : 0 est dans", e: "aucune" }, { t: "au moins une solution : 0 est da", e: "tvi.stricte-monotonie-oubliee" }, { t: "rien de sûr : ]0 ; +∞[ n’est pas", e: "tvi.theoreme-reserve-segments" }] },
    rappel: { capacites: TVI_EX, juste: 0, options: [{ t: "au moins une solution : 0 est en", e: "aucune" }, { t: "exactement une solution : 0 est", e: "tvi.existence-lue-unicite" }, { t: "rien : il faudrait f(−1) < f(2)", e: "tvi.theoreme-exige-croissance" }] },
    auxiliaire: { capacites: TVI_SG, juste: 0, options: [{ t: "à φ(x) = f(x) − x : φ(0) = 0,5 e", e: "aucune" }, { t: "à φ(x) = f(x) − x : φ(0) = 0,5 e", e: "tvi.fonction-auxiliaire" }, { t: "à f, avec k = x : f(0) = 0,5 et", e: "tvi.fonction-auxiliaire" }] },
    signe: { capacites: TVI_SG, juste: 0, options: [{ t: "strictement positif", e: "aucune" }, { t: "strictement négatif", e: "tvi.signe-sans-variation" }, { t: "de signe inconnu sans la formule", e: "tvi.valeur-interieure-exigee" }] },
    encadrer: { capacites: TVI_SG, juste: 0, options: [{ t: "0,6 < α < 0,7", e: "aucune" }, { t: "−0,184 < α < 0,043", e: "tvi.images-antecedents-confondus" }, { t: "0 < α < 0,6", e: "tvi.moitie-meme-signe" }, { t: "0,7 < α < 1", e: "tvi.moitie-meme-signe" }] },
    "retour-sentier": { capacites: TVI_EX, juste: 0, options: [{ t: "il existe t dans ]8 ; 17[ tel qu", e: "aucune" }, { t: "il existe t tel que m(t) = n(t)", e: "tvi.milieu-pris-pour-solution" }, { t: "il existe t dans ]−12 ; 12[, ent", e: "tvi.images-antecedents-confondus" }] },
    "retour-combien": { capacites: [], juste: null, options: [{ t: "toujours, quoi qu’il fasse en ro", e: "aucune" }, { t: "s’il avance sans cesse les deux", e: "aucune" }, { t: "s’il ne fait aucune pause en rou", e: "aucune" }] },
    bac: { capacites: TVI_EX, juste: 0, options: [{ t: "poser h(x) = e2x + ex + 4x, puis", e: "aucune" }, { t: "poser t = ex, puis résoudre en t", e: "tvi.solution-exacte-cherchee" }, { t: "calculer h(−1) et h(0) : des sig", e: "tvi.signes-contraires-suffisent" }] },
    "bac-calc": { capacites: TVI_EX, juste: 0, options: [{ t: "h(−1) = e^{−2} + e^{−1} − 4", e: "aucune" }, { t: "0\">h(−1) = e^{−2} + e^{−1} + 4 >", e: "tvi.signe-perdu-borne" }, { t: "0\">h(−1) = e² + e − 4 > 0", e: "tvi.signe-perdu-borne" }] },
    "bac-2": { capacites: TVI_UN, juste: 0, options: [{ t: "f(−1) = −ln(1 + e^{−1}) , car 1", e: "aucune" }, { t: "f(−1) = −ln(1 + e) , car 1 + e >", e: "inattention" }, { t: "0\">f(−1) = −ln(1 + e^{−1}) > 0,", e: "inattention" }] },
    "bac-2-mono": { capacites: TVI_UN, juste: 0, options: [{ t: "f est strictement croissante sur", e: "aucune" }, { t: "f est strictement croissante sur", e: "tvi.monotonie-mal-lue" }, { t: "f′ ne s’annule pas sur ℝ, donc f", e: "tvi.monotonie-mal-lue" }] },
    "bac-2-fin": { capacites: TVI_UN, juste: 0, options: [{ t: "f(−1) ≠ 0 et f(0) ≠ 0 : la solut", e: "aucune" }, { t: "f continue et strictement croiss", e: "tvi.conclusion-segment" }, { t: "f(−1) ≠ 0 et f(0) ≠ 0 : la solut", e: "tvi.milieu-pris-pour-solution" }] },
    "dicho-moitie": { capacites: TVI_DI, juste: 0, options: [{ t: "on garde [0,5 ; 1]", e: "aucune" }, { t: "on garde [0 ; 0,5]", e: "tvi.moitie-meme-signe" }, { t: "on s’arrête : α ≈ 0,5", e: "tvi.milieu-pris-pour-solution" }] },
    "dicho-etapes": { capacites: TVI_DI, juste: 0, options: [{ t: "8", e: "aucune" }, { t: "7", e: "tvi.largeur-depart" }, { t: "2", e: "tvi.largeur-depart" }] },
    q1: { capacites: TVI_UN, juste: 0, options: [{ t: "il faut que f soit strictement m", e: "aucune" }, { t: "il faut que f soit dérivable en", e: "tvi.valeur-interieure-exigee" }, { t: "il faut aussi connaître f(1), po", e: "tvi.valeur-interieure-exigee" }] },
    q2: { capacites: TVI_EX, juste: 0, options: [{ t: "elle ne dit pas que f est contin", e: "aucune" }, { t: "elle doit dire que f est stricte", e: "tvi.valeur-interieure-exigee" }, { t: "elle doit donner la solution de", e: "tvi.solution-exacte-cherchee" }] },
    q3: { capacites: TVI_IM, juste: 0, options: [{ t: "f décroît : f([2 ; 5]) = [1 ; 7]", e: "aucune" }, { t: "il faut chercher le minimum de f", e: "tvi.extremum-interieur" }, { t: "il faut ]1 ; 7[ : les bornes ne", e: "tvi.bornes-image-exclues" }] },
  },
  gabarits: {
    "tvi-existence": {
      capacites: ["maths-sexp 1.2.3", "maths-sm 1.2.2", "maths-sm 1.2.4"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "valeur visée jugée hors de [f(a) ; f(b)]": "tvi.valeur-hors-intervalle",
        "des signes contraires jugés suffisants, continuité oubliée": "tvi.signes-contraires-suffisent",
        "quotient jugé continu sans regarder son domaine": "tvi.quotient-continu-sans-domaine",
        "une valeur intérieure jugée nécessaire": "tvi.valeur-interieure-exigee",
        "images et antécédents confondus": "tvi.images-antecedents-confondus",
        "unicité conclue du théorème": "tvi.existence-lue-unicite",
        "continuité jugée en défaut": "aucune",
        "k hors de [f(a) ; f(b)] accepté": "tvi.valeur-hors-intervalle",
        "théorème lu comme exigeant f(a) < f(b)": "tvi.theoreme-exige-croissance",
        "stricte monotonie exigée pour l’existence": "tvi.valeur-interieure-exigee",
      },
    },
    "tvi-unicite": {
      capacites: ["maths-sexp 1.2.4", "maths-sm 1.2.4", "maths-sm 1.2.7"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "signe perdu en une borne": "tvi.signe-perdu-borne",
        "valeurs des bornes échangées": "inattention",
        "dérivée mal calculée": "inattention",
        "monotonie lue sur deux valeurs seulement": "aucune",
        "milieu pris pour la solution": "tvi.milieu-pris-pour-solution",
        "unicité sans monotonie": "tvi.existence-lue-unicite",
        "conclusion arrêtée au segment": "tvi.conclusion-segment",
        "f′ jugée jamais nulle": "tvi.monotonie-mal-lue",
        "monotonie lue sur tout l’ensemble de définition": "tvi.monotonie-mal-lue",
        "au moins une, sans savoir combien": "tvi.stricte-monotonie-oubliee",
      },
    },
    "image-intervalle": {
      capacites: ["maths-sexp 1.2.2", "maths-sm 1.2.3"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "bornes de l’image exclues": "tvi.bornes-image-exclues",
        "images et antécédents confondus": "tvi.images-antecedents-confondus",
        "signe du sommet perdu dans la parenthèse": "inattention",
        "extremum intérieur oublié": "tvi.extremum-interieur",
        "maximum lu à la mauvaise borne": "tvi.extremum-interieur",
        "limite prise pour une valeur atteinte": "tvi.limite-prise-pour-valeur",
        "ordre des bornes recopié": "tvi.ordre-bornes-image",
      },
    },
    "encadrer-signe": {
      capacites: ["maths-sexp 1.2.3", "maths-sexp 1.2.4", "maths-sm 1.2.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "encadrement par les valeurs de g": "tvi.images-antecedents-confondus",
        "moitié de même signe": "tvi.moitie-meme-signe",
        "formule jugée nécessaire": "tvi.valeur-interieure-exigee",
        "signe lu sans le sens de variation": "tvi.signe-sans-variation",
        "valeur approchée prise pour la solution": "tvi.images-antecedents-confondus",
      },
    },
    "equation-auxiliaire": {
      capacites: ["maths-sexp 1.2.2", "maths-sexp 1.2.3", "maths-sexp 1.2.4", "maths-sm 1.2.3", "maths-sm 1.2.4", "maths-sm 1.2.7"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "f(x) = x traité comme f(x) = k": "tvi.fonction-auxiliaire",
        "x ajouté au lieu d’être retranché dans φ": "tvi.fonction-auxiliaire",
        "valeurs de f recopiées pour celles de φ": "tvi.fonction-auxiliaire",
        "conclusion arrêtée au segment": "tvi.conclusion-segment",
        "unicité sans monotonie": "tvi.existence-lue-unicite",
        "au moins une, sans savoir combien": "tvi.stricte-monotonie-oubliee",
        "théorème réservé aux segments": "tvi.theoreme-reserve-segments",
        "limite prise pour une valeur atteinte": "tvi.limite-prise-pour-valeur",
        "continuité jugée suffisante, valeur visée non comparée": "tvi.limite-prise-pour-valeur",
      },
    },
    "dichotomie": {
      capacites: ["maths-sm 1.2.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "largeur de départ comptée 1": "tvi.largeur-depart",
        "une coupe par décimale": "tvi.largeur-depart",
        "moitié de même signe": "tvi.moitie-meme-signe",
        "milieu pris pour la solution": "tvi.milieu-pris-pour-solution",
      },
    },
  },
};
