/**
 * Catalogue d'apprentissage de la leçon `arithmetique-fermat` (format v3)
 * et de ses 9 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/arithmetique-fermat-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/arithmetique-fermat.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-12-25). Aucun de ces fichiers n'est modifié.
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

const CON = ["maths-sm 2.1.7"];
const DEC = ["maths-sm 2.1.1", "maths-sm 2.1.2"];
const PRE = ["maths-sm 2.1.8"];
const PUI = ["maths-sm 2.1.7", "maths-sm 2.1.8"];

export const ARITHMETIQUE_FERMAT: CatalogueLecon = {
  lecon: "arithmetique-fermat",
  matiere: "maths",
  signature:
    "motif,savoir,simplifier,test,cinq-essais,decomposer,diviseur,compter,pgcd,ppcm,premiers-entre-eux,premier-produit,carre,deux-diviseurs,deux-preuve,melange,sans-doublon,produit,preuve-generale,fermat,forme-p,restes,retour-periode,reduire,supposer,rappel,racine-un,moitie,aucune,litteral,deux-exposants,systeme,fondre,bac-geste,bac-fermat,bac-cube,bac-douze,bac-conclure,seul-premiers,seul-lineaire,seul-ensemble,seul-47,seul-527,seul-fin,bac-redige,fin",
  questions: {
    motif: { capacites: [], juste: null, options: [{ t: "5 chiffres", e: "aucune" }, { t: "6 chiffres", e: "aucune" }, { t: "7 chiffres", e: "aucune" }] },
    simplifier: { capacites: CON, juste: 0, options: [{ t: "a ≡ b [7]", e: "aucune" }, { t: "a = b", e: "aucune" }, { t: "3a = 3b", e: "aucune" }] },
    "cinq-essais": { capacites: [], juste: null, options: [{ t: "Il est premier, comme les autres", e: "aucune" }, { t: "Il n’est pas premier", e: "aucune" }, { t: "On ne peut pas le savoir", e: "aucune" }] },
    diviseur: { capacites: DEC, juste: 0, options: [{ t: "36", e: "aucune" }, { t: "48", e: "inattention" }, { t: "54", e: "inattention" }] },
    ppcm: { capacites: DEC, juste: 0, options: [{ t: "Chaque facteur, avec son plus gr", e: "aucune" }, { t: "Chaque facteur, avec son plus pe", e: "ari.pgcd-pour-ppcm" }, { t: "Chaque facteur, avec la somme de", e: "ari.modules-mal-reunis" }] },
    "premiers-entre-eux": { capacites: PRE, juste: 0, options: [{ t: "Ses multiples", e: "aucune" }, { t: "Les nombres non premiers", e: "ari.premier-pour-premiers-entre-eux" }, { t: "Les nombres impairs", e: "aucune" }] },
    "premier-produit": { capacites: PRE, juste: 0, options: [{ t: "p et a sont premiers entre eux", e: "aucune" }, { t: "p est plus grand que le facteur", e: "ari.gauss-sans-hypothese" }, { t: "a est, lui aussi, un nombre prem", e: "ari.premier-pour-premiers-entre-eux" }] },
    carre: { capacites: PRE, juste: 0, options: [{ t: "x est un multiple de p", e: "aucune" }, { t: "x est un multiple de p²", e: "ari.premier-divise-produit" }, { t: "x est exactement égal à p", e: "ari.premier-divise-produit" }] },
    "deux-diviseurs": { capacites: DEC, juste: 0, options: [{ t: "30", e: "aucune" }, { t: "60", e: "ari.modules-mal-reunis" }, { t: "16", e: "ari.modules-mal-reunis" }] },
    "deux-preuve": { capacites: PRE, juste: 0, options: [{ t: "b divise k", e: "aucune" }, { t: "b divise a", e: "ari.gauss-sans-hypothese" }, { t: "k divise b", e: "aucune" }] },
    melange: { capacites: [], juste: null, options: [{ t: "Les six mêmes cases", e: "aucune" }, { t: "Les cases 3 et 6 seulement", e: "aucune" }, { t: "Quatre cases, avec des doublons", e: "aucune" }] },
    "sans-doublon": { capacites: PRE, juste: 0, options: [{ t: "p divise x − y", e: "aucune" }, { t: "p divise x + y", e: "inattention" }, { t: "p divise x et y", e: "ari.premier-divise-produit" }] },
    produit: { capacites: PRE, juste: 0, options: [{ t: "36 ≡ 1 [7]", e: "aucune" }, { t: "36 ≡ 0 [7]", e: "aucune" }, { t: "36 ≡ 6! [7]", e: "aucune" }] },
    "preuve-generale": { capacites: PRE, juste: 0, options: [{ t: "p ne divise aucun des facteurs 1", e: "aucune" }, { t: "p ne divise pas a, et a n’est pa", e: "aucune" }, { t: "p est plus grand que le produit", e: "aucune" }] },
    fermat: { capacites: PRE, juste: 0, options: [{ t: "512 ≡ 1 [13]", e: "aucune" }, { t: "2612 ≡ 1 [13]", e: "ari.fermat-sans-conditions" }, { t: "58 ≡ 1 [9]", e: "ari.fermat-sans-conditions" }] },
    "forme-p": { capacites: PRE, juste: 0, options: [{ t: "À 0, et a aussi", e: "aucune" }, { t: "À 1, mais pas a", e: "ari.fermat-sans-conditions" }, { t: "À 1, et a aussi", e: "aucune" }] },
    "retour-periode": { capacites: PRE, juste: 0, options: [{ t: "Un motif plus court est impossib", e: "aucune" }, { t: "Un module premier ne se divise p", e: "aucune" }, { t: "Un reste est plus petit que le m", e: "aucune" }] },
    supposer: { capacites: PRE, juste: 0, options: [{ t: "Supposons que 11 divise x", e: "aucune" }, { t: "Supposons que x est premier", e: "ari.premier-pour-premiers-entre-eux" }, { t: "D’après Fermat, x10 ≡ 1 [11]", e: "ari.fermat-sans-conditions" }] },
    rappel: { capacites: PUI, juste: 0, options: [{ t: "4", e: "aucune" }, { t: "1", e: "inattention" }, { t: "3", e: "ari.exposant-modulo-p" }] },
    "racine-un": { capacites: PRE, juste: 0, options: [{ t: "7 divise y − 1 ou y + 1", e: "aucune" }, { t: "7 divise y − 1 et y + 1", e: "ari.premier-divise-produit" }, { t: "7 divise seulement y − 1", e: "ari.premier-divise-produit" }] },
    moitie: { capacites: PUI, juste: 0, options: [{ t: "a puissance p − 1", e: "aucune" }, { t: "a puissance (p − 1)²/4", e: "ari.exposants-mal-combines" }, { t: "a puissance (p + 3)/2", e: "ari.exposants-mal-combines" }] },
    litteral: { capacites: PUI, juste: 0, options: [{ t: "(p − 1)/2", e: "aucune" }, { t: "p − 1", e: "ari.exposants-mal-combines" }, { t: "p − 2", e: "ari.exposants-mal-combines" }] },
    "deux-exposants": { capacites: PUI, juste: 0, options: [{ t: "x21", e: "aucune" }, { t: "x17", e: "aucune" }, { t: "x14", e: "aucune" }] },
    fondre: { capacites: PRE, juste: 0, options: [{ t: "35", e: "aucune" }, { t: "12", e: "ari.modules-mal-reunis" }, { t: "70", e: "aucune" }] },
    "bac-geste": { capacites: PRE, juste: 0, options: [{ t: "Supposer que 13 divise x", e: "aucune" }, { t: "Supposer que x est premier", e: "ari.premier-pour-premiers-entre-eux" }, { t: "Supposer que 13 divise y", e: "aucune" }] },
    "bac-fermat": { capacites: PRE, juste: 0, options: [{ t: "13 est premier, et x n’est pas u", e: "aucune" }, { t: "x est premier, et 13 n’est pas u", e: "ari.fermat-sans-conditions" }, { t: "13 est premier, et 12 n’est pas", e: "ari.fermat-sans-conditions" }] },
    "bac-douze": { capacites: PUI, juste: 0, options: [{ t: "Je les élève à la puissance 4", e: "aucune" }, { t: "Je les élève à la puissance 9", e: "ari.exposants-mal-combines" }, { t: "Je les multiplie tous les deux p", e: "ari.puissance-mal-reduite" }] },
    "bac-conclure": { capacites: CON, juste: 0, options: [{ t: "Le module ne divise pas 3 − 1", e: "aucune" }, { t: "L’exposant est un multiple de 3", e: "aucune" }, { t: "1 n’est pas égal à 3", e: "aucune" }] },
    "seul-premiers": { capacites: PRE, juste: 0, options: [{ t: "43 diviserait 4", e: "aucune" }, { t: "43 diviserait 41", e: "aucune" }, { t: "43 diviserait 42", e: "aucune" }] },
    "seul-lineaire": { capacites: PUI, juste: 0, options: [{ t: "x42 = x × x41 ≡ 4x [43]", e: "aucune" }, { t: "x42 = x + x41 ≡ x + 4 [43]", e: "ari.exposants-mal-combines" }, { t: "x42 = 42 × x ≡ −x [43]", e: "ari.puissance-mal-reduite" }] },
    "seul-ensemble": { capacites: PUI, juste: 0, options: [{ t: "11 × 1141 ≡ 1 ≡ 11 × 4 [43]", e: "aucune" }, { t: "1141 ≡ 11 × 41 ≡ 21 [43]", e: "ari.puissance-mal-reduite" }, { t: "1141 ≡ 1 [43], donc x41 ≡ 1", e: "aucune" }] },
    "seul-47": { capacites: PRE, juste: 0, options: [{ t: "x47 ≡ x [47]", e: "aucune" }, { t: "x47 ≡ 1 [47]", e: "ari.fermat-sans-conditions" }, { t: "x47 ≡ 0 [47]", e: "ari.puissance-mal-reduite" }] },
    "seul-527": { capacites: PRE, juste: 0, options: [{ t: "43 et 47 divisent x − 527", e: "aucune" }, { t: "43 et 47 divisent 527", e: "aucune" }, { t: "43 et 47 divisent x", e: "aucune" }] },
    "seul-fin": { capacites: PUI, juste: 0, options: [{ t: "x41 ≡ 1141 ≡ 4 [43]", e: "aucune" }, { t: "x41 ≡ 41 × 11 ≡ 21 [43]", e: "ari.puissance-mal-reduite" }, { t: "x41 ≡ 1041 ≡ 4 [43]", e: "aucune" }] },
  },
  gabarits: {
    "premier": {
      capacites: ["maths-sm 2.1.8"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "test de primalité poussé trop loin": "ari.test-premier-borne",
        "test de primalité arrêté trop tôt": "ari.test-premier-borne",
        "1 compté comme un diviseur utile": "inattention",
        "autre facteur donné à la place du plus petit": "inattention",
        "nombre composé pris pour un nombre premier": "ari.compose-pris-pour-premier",
        "diviseur non premier essayé": "ari.compose-pris-pour-premier",
        "dernier essai pris pour un diviseur": "ari.test-premier-borne",
      },
    },
    "facteurs": {
      capacites: ["maths-sm 2.1.1", "maths-sm 2.1.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "exposant 0 oublié": "ari.exposant-zero-oublie",
        "choix additionnés au lieu d’être multipliés": "ari.exposant-zero-oublie",
        "1 ou le nombre lui-même oublié": "inattention",
        "PGCD et PPCM échangés": "ari.pgcd-pour-ppcm",
        "un nombre de trop dans le PGCD": "inattention",
        "facteur commun compté deux fois": "ari.modules-mal-reunis",
        "un des trois nombres oublié": "inattention",
      },
    },
    "puissance": {
      capacites: ["maths-sm 2.1.7", "maths-sm 2.1.8"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "facteurs restants oubliés": "inattention",
        "exposant réduit modulo p au lieu de p − 1": "ari.exposant-modulo-p",
        "résultat non réduit": "inattention",
        "exposant pris pour un facteur": "ari.puissance-mal-reduite",
        "exposant réduit donné à la place du reste": "ari.puissance-mal-reduite",
        "reste négatif": "ari.reste-mal-pris",
      },
    },
    "conditions": {
      capacites: ["maths-sm 2.1.8"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "Fermat avec un module composé": "ari.fermat-sans-conditions",
        "Fermat quand p divise a": "ari.fermat-sans-conditions",
        "rôles de p et de a échangés": "ari.fermat-sans-conditions",
        "premier et premiers entre eux confondus": "ari.premier-pour-premiers-entre-eux",
        "les deux formes de Fermat confondues": "ari.fermat-sans-conditions",
        "exposant pris pour un facteur": "ari.puissance-mal-reduite",
        "résultat non réduit": "inattention",
      },
    },
    "systeme": {
      capacites: ["maths-sm 2.1.7", "maths-sm 2.1.8"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "k donné à la place de x": "inattention",
        "pas la plus petite solution": "inattention",
        "reste négatif": "ari.reste-mal-pris",
        "une seule des deux congruences respectée": "aucune",
        "écart trop grand entre deux solutions": "ari.modules-mal-reunis",
        "modules additionnés au lieu d’être multipliés": "ari.modules-mal-reunis",
        "facteur commun compté deux fois": "ari.modules-mal-reunis",
      },
    },
    "sans-solution": {
      capacites: ["maths-sm 2.1.8"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "mauvaise impossibilité": "aucune",
        "mauvaise puissance pour retrouver l’exposant de Fermat": "ari.exposants-mal-combines",
        "valeur connue donnée à la place du second calcul": "aucune",
        "reste négatif": "ari.reste-mal-pris",
        "exposant pris pour un facteur": "ari.puissance-mal-reduite",
        "résultat non réduit": "inattention",
      },
    },
    "carre": {
      capacites: ["maths-sm 2.1.8"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "« et » au lieu de « ou »": "ari.premier-divise-produit",
        "une solution perdue": "ari.premier-divise-produit",
        "reste négatif": "ari.reste-mal-pris",
        "carré donné à la place de la solution": "inattention",
      },
    },
    "type-bac": {
      capacites: ["maths-sm 2.1.7", "maths-sm 2.1.8"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "exposants additionnés ou mal combinés": "ari.exposants-mal-combines",
        "exposant pris pour un facteur": "ari.puissance-mal-reduite",
        "nombre donné à la place de son inverse": "ari.inverse-mauvais-coefficient",
        "signe perdu": "inattention",
        "reste négatif": "ari.reste-mal-pris",
        "une seule des deux congruences respectée": "aucune",
        "pas la plus petite solution": "inattention",
      },
    },
    "en-lettres": {
      capacites: ["maths-sm 2.1.8"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "mauvaise impossibilité": "aucune",
        "exposant pris pour un facteur": "ari.puissance-mal-reduite",
        "exposants additionnés ou mal combinés": "ari.exposants-mal-combines",
        "mauvaise puissance pour retrouver l’exposant de Fermat": "ari.exposants-mal-combines",
        "raison qui ne suffit pas": "ari.gauss-sans-hypothese",
      },
    },
  },
};
