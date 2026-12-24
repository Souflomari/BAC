/**
 * Catalogue d'apprentissage de la leçon `variable-aleatoire` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/variable-aleatoire-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/variable-aleatoire.js` (les libellés `erreur`,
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

const PRO = ["maths-sexp 2.5.2", "maths-sm 2.3.2"];
const LOI = ["maths-sexp 2.5.5", "maths-sm 2.3.5"];
const BIN = ["maths-sexp 2.5.6", "maths-sm 2.3.7"];

export const VARIABLE_ALEATOIRE: CatalogueLecon = {
  lecon: "variable-aleatoire",
  matiere: "maths",
  signature:
    "savoir,jeu,nombre,valeurs,ranger,loi,somme,evenement,gain,longue,esperance,centre,juste,deux-jeux,carres,moyenne-carres,variance,rappel,chemin,chemins,combien,formule,galton,reconnaitre,cartes,moyenne-bin,bac-geste,bac-copie,bac-zero,bac-controle,bac-esperance,seul-param,seul-x2,seul-tableau,seul-esperance,seul-trois,seul-arret,seul-loi,seul-noire,seul-produit,fin",
  questions: {
    savoir: { capacites: PRO, juste: 0, options: [{ t: "3/10", e: "aucune" }, { t: "6/10", e: "aucune" }, { t: "3/20", e: "den.haut-bas-differents" }] },
    jeu: { capacites: [], juste: null, options: [{ t: "Avec bien plus de points", e: "aucune" }, { t: "Avec bien moins de points", e: "aucune" }, { t: "À peu près comme au début", e: "aucune" }] },
    nombre: { capacites: [], juste: 0, options: [{ t: "1", e: "aucune" }, { t: "1/10", e: "va.valeur-probabilite" }, { t: "2", e: "inattention" }] },
    valeurs: { capacites: LOI, juste: 0, options: [{ t: "0, 1 et 2", e: "aucune" }, { t: "1 et 2", e: "va.valeurs-mal-listees" }, { t: "0, 1, 2 et 3", e: "va.valeurs-mal-listees" }, { t: "1, 2 et 3", e: "va.valeurs-mal-listees" }] },
    loi: { capacites: [], juste: null, options: [{ t: "Trois colonnes de même hauteur", e: "aucune" }, { t: "La plus haute au-dessus de 2", e: "aucune" }, { t: "La plus haute au-dessus de 1", e: "aucune" }] },
    somme: { capacites: LOI, juste: 0, options: [{ t: "4/10", e: "aucune" }, { t: "1/4", e: "va.valeurs-egales" }, { t: "6/10", e: "inattention" }] },
    evenement: { capacites: LOI, juste: 0, options: [{ t: "6/10", e: "aucune" }, { t: "2/10", e: "va.evenement-mal-traduit" }, { t: "4/10", e: "va.evenement-mal-traduit" }] },
    gain: { capacites: LOI, juste: 0, options: [{ t: "p(G=20) = 1/6 et p(G=−5) = 5/6", e: "aucune" }, { t: "p(G=20) = 1/6 et p(G=5) = 5/6", e: "va.perte-signe" }, { t: "p(G=20) = 1/2 et p(G=5) = 1/2", e: "va.valeurs-egales" }, { t: "p(G=20) = 1/2 et p(G=−5) = 1/2", e: "va.valeurs-egales" }] },
    longue: { capacites: [], juste: 0, options: [{ t: "Environ −500", e: "aucune" }, { t: "Environ +1 500", e: "inattention" }, { t: "Environ 0", e: "aucune" }] },
    esperance: { capacites: [], juste: 0, options: [{ t: "20 × 1/6 + (−5) × 5/6", e: "aucune" }, { t: "20 × 1/2 + (−5) × 1/2", e: "va.valeurs-egales" }, { t: "20 × 1/6 + (−5) × 1/6", e: "inattention" }] },
    centre: { capacites: LOI, juste: 0, options: [{ t: "1,7", e: "aucune" }, { t: "1,5", e: "va.moyenne-simple" }, { t: "2", e: "va.moyenne-simple" }] },
    juste: { capacites: LOI, juste: 0, options: [{ t: "25 points", e: "aucune" }, { t: "5 points", e: "va.valeurs-egales" }, { t: "30 points", e: "inattention" }] },
    "deux-jeux": { capacites: [], juste: null, options: [{ t: "Même moyenne, mais pas le même j", e: "aucune" }, { t: "Même moyenne, donc le même jeu", e: "aucune" }, { t: "Le second rapporte plus en moyen", e: "aucune" }] },
    carres: { capacites: [], juste: 0, options: [{ t: "La moyenne des carrés des écarts", e: "aucune" }, { t: "La moyenne des écarts, sans carr", e: "aucune" }, { t: "Le carré de la moyenne des écart", e: "aucune" }] },
    "moyenne-carres": { capacites: LOI, juste: 0, options: [{ t: "1² × 3/10 + 2² × 4/10 + 3² × 2/1", e: "aucune" }, { t: "1 × (3/10)² + 2 × (4/10)² + 3 ×", e: "va.carre-mal-place" }, { t: "(1 × 3/10 + 2 × 4/10 + 3 × 2/10)", e: "va.carre-mal-place" }] },
    variance: { capacites: LOI, juste: 0, options: [{ t: "3,7 − 1,7²", e: "aucune" }, { t: "3,7 − 1,7", e: "va.carre-mal-place" }, { t: "(3,7 − 1,7)²", e: "va.carre-mal-place" }] },
    rappel: { capacites: LOI, juste: 0, options: [{ t: "1", e: "aucune" }, { t: "1,5", e: "va.moyenne-simple" }, { t: "1/3", e: "va.valeur-probabilite" }] },
    chemin: { capacites: BIN, juste: 0, options: [{ t: "1/3 × 2/3 × 2/3", e: "aucune" }, { t: "1/3 × 1/3 × 1/3", e: "inattention" }, { t: "1/3 + 1/3 + 1/3", e: "cond.arbre-operations" }] },
    chemins: { capacites: BIN, juste: 0, options: [{ t: "3 × 4/27", e: "aucune" }, { t: "1 × 4/27", e: "va.chemins-oublies" }, { t: "6 × 4/27", e: "aucune" }] },
    combien: { capacites: BIN, juste: 0, options: [{ t: "6", e: "aucune" }, { t: "12", e: "den.ordre-mal-retire" }, { t: "8", e: "aucune" }] },
    formule: { capacites: BIN, juste: 0, options: [{ t: "C(4,2) (1/3)² (2/3)²", e: "aucune" }, { t: "C(4,2) (1/3)²", e: "va.echecs-oublies" }, { t: "C(4,2) (1/3)² (1/3)²", e: "aucune" }] },
    galton: { capacites: [], juste: null, options: [{ t: "Dans les cases du bord", e: "aucune" }, { t: "Dans la case du milieu", e: "aucune" }, { t: "Autant dans chaque case", e: "aucune" }] },
    reconnaitre: { capacites: [], juste: null, options: [{ t: "Elle oublie un des deux ordres", e: "aucune" }, { t: "Il faut au moins trois tirages", e: "aucune" }, { t: "La première boule change la suit", e: "aucune" }] },
    cartes: { capacites: BIN, juste: 0, options: [{ t: "On tire quatre boules avec remis", e: "aucune" }, { t: "On tire trois boules sans remise", e: "va.binomiale-mal-reconnue" }, { t: "On lance un dé jusqu’au premier", e: "va.binomiale-mal-reconnue" }] },
    "moyenne-bin": { capacites: BIN, juste: 0, options: [{ t: "20", e: "aucune" }, { t: "30", e: "va.valeurs-egales" }, { t: "1/3", e: "va.valeur-probabilite" }] },
    "bac-geste": { capacites: LOI, juste: 0, options: [{ t: "Écrire que X prend les valeurs 0", e: "aucune" }, { t: "Écrire que X prend les valeurs 0", e: "va.valeurs-mal-listees" }, { t: "Écrire que X suit une loi binomi", e: "va.binomiale-mal-reconnue" }] },
    "bac-copie": { capacites: LOI, juste: 0, options: [{ t: "C(2,2) × C(8,2) = 28", e: "aucune" }, { t: "C(2,2) × C(10,2) = 45", e: "aucune" }, { t: "C(2,2) × C(5,2) = 10", e: "aucune" }] },
    "bac-zero": { capacites: LOI, juste: 0, options: [{ t: "C(8,4) = 70", e: "aucune" }, { t: "C(8,2) = 28", e: "aucune" }, { t: "C(10,4) − 28 = 182", e: "va.evenement-mal-traduit" }] },
    "bac-controle": { capacites: LOI, juste: 0, options: [{ t: "La somme des trois cases", e: "aucune" }, { t: "La case 112/210, trop grande", e: "aucune" }, { t: "Les trois cases, inégales", e: "va.valeurs-egales" }] },
    "bac-esperance": { capacites: LOI, juste: 0, options: [{ t: "0 × 5/15 + 1 × 8/15 + 2 × 2/15", e: "aucune" }, { t: "(0 × 5/15 + 1 × 8/15 + 2 × 2/15)", e: "va.moyenne-simple" }, { t: "0 × 1/3 + 1 × 1/3 + 2 × 1/3", e: "va.moyenne-simple" }] },
    "seul-param": { capacites: BIN, juste: 0, options: [{ t: "n = 3 et p = 1/6", e: "aucune" }, { t: "n = 9 et p = 1/6", e: "va.parametres-confondus" }, { t: "n = 9 et p = 1/3", e: "va.parametres-confondus" }] },
    "seul-x2": { capacites: BIN, juste: 0, options: [{ t: "3 × 1/36 × 5/6", e: "aucune" }, { t: "1 × 1/36 × 5/6", e: "va.chemins-oublies" }, { t: "3 × 1/36 × 1/6", e: "va.echecs-oublies" }] },
    "seul-tableau": { capacites: BIN, juste: 0, options: [{ t: "54/125", e: "aucune" }, { t: "18/125", e: "va.chemins-oublies" }, { t: "36/125", e: "inattention" }] },
    "seul-esperance": { capacites: BIN, juste: 0, options: [{ t: "6/5", e: "aucune" }, { t: "2/5", e: "va.valeur-probabilite" }, { t: "3/2", e: "va.moyenne-simple" }] },
    "seul-trois": { capacites: BIN, juste: 0, options: [{ t: "C(5,3) (7/15)³ (8/15)²", e: "aucune" }, { t: "C(5,3) (7/15)² (8/15)³", e: "va.parametres-confondus" }, { t: "(7/15)³ (8/15)²", e: "va.chemins-oublies" }, { t: "C(5,3) (7/15)³", e: "va.echecs-oublies" }] },
    "seul-arret": { capacites: LOI, juste: 0, options: [{ t: "2/6 × 4/5", e: "aucune" }, { t: "2/6 × 4/6", e: "cond.univers-garde" }, { t: "C(2,1) × 2/6 × 4/6", e: "va.binomiale-mal-reconnue" }] },
    "seul-loi": { capacites: LOI, juste: 0, options: [{ t: "1/15", e: "aucune" }, { t: "11/15", e: "va.somme-non-controlee" }, { t: "1/3", e: "aucune" }] },
    "seul-noire": { capacites: LOI, juste: 0, options: [{ t: "5/15", e: "aucune" }, { t: "1/15", e: "va.evenement-mal-traduit" }, { t: "14/15", e: "va.evenement-mal-traduit" }] },
    "seul-produit": { capacites: LOI, juste: 0, options: [{ t: "1/12", e: "aucune" }, { t: "1/15", e: "cond.univers-garde" }, { t: "1/18", e: "cond.univers-garde" }] },
  },
  gabarits: {
    "loi-urne": {
      capacites: ["maths-sexp 2.5.5", "maths-sm 2.3.5"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "une valeur oubliée, ou de trop": "va.valeurs-mal-listees",
        "des valeurs crues également probables": "va.valeurs-egales",
        "un tirage mal compté": "aucune",
        "un événement mal traduit": "va.evenement-mal-traduit",
      },
    },
    "esperance": {
      capacites: ["maths-sexp 2.5.5", "maths-sm 2.3.5"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "des valeurs crues également probables": "va.valeurs-egales",
        "la somme non contrôlée": "va.somme-non-controlee",
        "un événement mal traduit": "va.evenement-mal-traduit",
        "l’espérance prise pour la moyenne simple": "va.moyenne-simple",
        "valeur et probabilité confondues": "va.valeur-probabilite",
        "une perte comptée positive": "va.perte-signe",
        "un tirage mal compté": "aucune",
      },
    },
    "variance": {
      capacites: ["maths-sexp 2.5.5", "maths-sm 2.3.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "l’espérance prise pour la moyenne simple": "va.moyenne-simple",
        "le carré mal placé": "va.carre-mal-place",
        "la variance à l’envers": "va.carre-mal-place",
      },
    },
    "binomiale": {
      capacites: ["maths-sexp 2.5.6", "maths-sm 2.3.7"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "les échecs oubliés": "va.echecs-oublies",
        "le nombre de chemins oublié": "va.chemins-oublies",
        "les paramètres confondus": "va.parametres-confondus",
        "un événement mal traduit": "va.evenement-mal-traduit",
        "des probabilités ajoutées à tort": "cond.arbre-operations",
        "valeur et probabilité confondues": "va.valeur-probabilite",
        "des valeurs crues également probables": "va.valeurs-egales",
        "la formule de V(X) incomplète": "va.parametres-confondus",
      },
    },
    "binomiale-ou-non": {
      capacites: ["maths-sexp 2.5.6", "maths-sm 2.3.7"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "loi binomiale mal reconnue": "va.binomiale-mal-reconnue",
        "les paramètres confondus": "va.parametres-confondus",
      },
    },
    "type-bac": {
      capacites: ["maths-sexp 2.5.5", "maths-sm 2.3.5", "maths-sexp 2.5.6", "maths-sm 2.3.7"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "un tirage mal compté": "aucune",
        "un événement mal traduit": "va.evenement-mal-traduit",
        "le nombre de chemins oublié": "va.chemins-oublies",
        "les échecs oubliés": "va.echecs-oublies",
        "valeur et probabilité confondues": "va.valeur-probabilite",
        "l’espérance prise pour la moyenne simple": "va.moyenne-simple",
        "l’urne qui change, oubliée": "cond.univers-garde",
        "des valeurs crues également probables": "va.valeurs-egales",
        "un chemin arrêté trop tôt": "aucune",
        "loi binomiale mal reconnue": "va.binomiale-mal-reconnue",
        "des probabilités ajoutées à tort": "cond.arbre-operations",
        "la somme non contrôlée": "va.somme-non-controlee",
      },
    },
    "type-bac-sm": {
      capacites: ["maths-sm 2.3.5", "maths-sm 2.3.7"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "les paramètres confondus": "va.parametres-confondus",
        "le nombre de chemins oublié": "va.chemins-oublies",
        "les échecs oubliés": "va.echecs-oublies",
        "des valeurs crues également probables": "va.valeurs-egales",
        "valeur et probabilité confondues": "va.valeur-probabilite",
        "l’espérance prise pour la moyenne simple": "va.moyenne-simple",
        "la formule de V(X) incomplète": "va.parametres-confondus",
        "l’urne qui change, oubliée": "cond.univers-garde",
        "le carré mal placé": "va.carre-mal-place",
        "la variance à l’envers": "va.carre-mal-place",
      },
    },
  },
};
