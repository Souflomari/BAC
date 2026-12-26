/**
 * Catalogue d'apprentissage de la leçon `lumiere` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/lumiere-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/lumiere.js` (les libellés `erreur`,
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

const C_THETA = ["pc-pc 1.1.3.12", "pc-sm 1.1.3.12", "pc-svt 1.1.3.12"];
const C_ONDE = ["pc-pc 1.1.3.1", "pc-sm 1.1.3.1", "pc-svt 1.1.3.1"];
const C_LAMBDA_NU = ["pc-pc 1.1.3.4", "pc-sm 1.1.3.4", "pc-svt 1.1.3.4", "pc-pc 1.1.3.5", "pc-sm 1.1.3.5", "pc-svt 1.1.3.5"];
const C_SPECTRE = ["pc-pc 1.1.3.6", "pc-sm 1.1.3.6", "pc-svt 1.1.3.6"];
const C_THETA_A = ["pc-pc 1.1.3.12", "pc-sm 1.1.3.12", "pc-svt 1.1.3.12", "pc-pc 1.1.3.2", "pc-sm 1.1.3.2", "pc-svt 1.1.3.2"];
const C_LFORM = ["pc-pc 1.1.3.12", "pc-sm 1.1.3.12", "pc-svt 1.1.3.12", "pc-pc 1.1.3.3", "pc-sm 1.1.3.3", "pc-svt 1.1.3.3"];
const C_PRODUIT = ["pc-pc 1.1.3.2", "pc-sm 1.1.3.2", "pc-svt 1.1.3.2"];
const C_MONTAGE = ["pc-pc 1.1.3.11", "pc-sm 1.1.3.11", "pc-svt 1.1.3.11"];
const C_DROITE = ["pc-pc 1.1.3.13", "pc-sm 1.1.3.13", "pc-svt 1.1.3.13", "pc-pc 1.1.3.3", "pc-sm 1.1.3.3", "pc-svt 1.1.3.3"];
const C_INDICE = ["pc-pc 1.1.3.9", "pc-sm 1.1.3.9", "pc-svt 1.1.3.9"];
const C_LAMBDA_MILIEU = ["pc-pc 1.1.3.7", "pc-sm 1.1.3.7", "pc-svt 1.1.3.7", "pc-pc 1.1.3.4", "pc-sm 1.1.3.4", "pc-svt 1.1.3.4"];
const C_DISP = ["pc-pc 1.1.3.8", "pc-sm 1.1.3.8", "pc-svt 1.1.3.8", "pc-pc 1.1.3.9", "pc-sm 1.1.3.9", "pc-svt 1.1.3.9"];
const C_INDICE_NU = ["pc-pc 1.1.3.10", "pc-sm 1.1.3.10", "pc-svt 1.1.3.10", "pc-pc 1.1.3.4", "pc-sm 1.1.3.4", "pc-svt 1.1.3.4"];
const C_BAC = ["pc-pc 1.1.3.3", "pc-sm 1.1.3.3", "pc-svt 1.1.3.3", "pc-pc 1.1.3.12", "pc-sm 1.1.3.12", "pc-svt 1.1.3.12"];
const C_NU = ["pc-pc 1.1.3.7", "pc-sm 1.1.3.7", "pc-svt 1.1.3.7"];
const C_BAC_N = ["pc-pc 1.1.3.7", "pc-sm 1.1.3.7", "pc-svt 1.1.3.7", "pc-pc 1.1.3.10", "pc-sm 1.1.3.10", "pc-svt 1.1.3.10"];
const C_DEFS = ["pc-pc 1.1.3.1", "pc-sm 1.1.3.1", "pc-svt 1.1.3.1", "pc-pc 1.1.3.5", "pc-sm 1.1.3.5", "pc-svt 1.1.3.5", "pc-pc 1.1.3.6", "pc-sm 1.1.3.6", "pc-svt 1.1.3.6", "pc-pc 1.1.3.7", "pc-sm 1.1.3.7", "pc-svt 1.1.3.7", "pc-pc 1.1.3.8", "pc-sm 1.1.3.8", "pc-svt 1.1.3.8"];

export const LUMIERE: CatalogueLecon = {
  lecon: "lumiere",
  matiere: "physique",
  signature:
    "fente-pari,sav-test,onde,bleu-pari,vide,lambda-nu,spectre,theta,ecran-pari,L-formule,glisse-a,produit,cheveu-pari,montage,droite,rappel,indice,nu-pari,lambda-milieu,dispersion,prisme-pari,newton-pari,indice-nu,retour,bac,bac-ed,bac2-L,bac2-n,bac2-v,bac-redige,q1,q2,q3,fin",
  questions: {
    "fente-pari": { capacites: [], juste: null, options: [{ t: "trois fois plus étroite", e: "aucune" }, { t: "aussi large", e: "aucune" }, { t: "trois fois plus large", e: "aucune" }] },
    "sav-test": { capacites: C_THETA, juste: 0, options: [{ t: "3,0 cm", e: "aucune" }, { t: "0,052 cm", e: "lumiere.unites" }, { t: "133 m", e: "lumiere.calcul-relations" }] },
    onde: { capacites: C_ONDE, juste: 0, options: [{ t: "de la diffraction, comme dans la", e: "aucune" }, { t: "l’ombre floue de la fente", e: "lumiere.ombre" }, { t: "un faisceau trop large pour diff", e: "lumiere.condition-a" }] },
    "bleu-pari": { capacites: [], juste: null, options: [{ t: "plus étroite", e: "aucune" }, { t: "aussi large", e: "aucune" }, { t: "plus large", e: "aucune" }] },
    vide: { capacites: [], juste: 0, options: [{ t: "une onde qui n’a pas besoin de m", e: "aucune" }, { t: "une onde mécanique, comme le son", e: "lumiere.onde-mecanique" }, { t: "pas une onde du tout", e: "lumiere.onde-mecanique" }] },
    "lambda-nu": { capacites: C_LAMBDA_NU, juste: 0, options: [{ t: "5,0·1014 Hz", e: "aucune" }, { t: "1,8·102 Hz", e: "lumiere.calcul-relations" }, { t: "5,0·105 Hz", e: "lumiere.unites" }] },
    spectre: { capacites: C_SPECTRE, juste: 0, options: [{ t: "infrarouge", e: "aucune" }, { t: "ultraviolet", e: "lumiere.spectre" }, { t: "visible", e: "lumiere.spectre" }] },
    theta: { capacites: C_THETA_A, juste: 0, options: [{ t: "6,0·10−3 rad", e: "aucune" }, { t: "6,0·103 rad", e: "lumiere.unites" }, { t: "1,0·10−4 rad", e: "lumiere.unites" }] },
    "ecran-pari": { capacites: [], juste: null, options: [{ t: "double", e: "aucune" }, { t: "est divisé par deux", e: "aucune" }, { t: "ne change pas", e: "aucune" }] },
    "L-formule": { capacites: C_LFORM, juste: 0, options: [{ t: "(L/2)/D", e: "aucune" }, { t: "L/D", e: "lumiere.demi-largeur" }, { t: "D/(L/2)", e: "lumiere.calcul-relations" }] },
    produit: { capacites: C_PRODUIT, juste: 0, options: [{ t: "le produit a·L", e: "aucune" }, { t: "le rapport L/a", e: "lumiere.ombre" }, { t: "la différence L − a", e: "lumiere.calcul-relations" }] },
    "cheveu-pari": { capacites: [], juste: null, options: [{ t: "3,0 cm", e: "aucune" }, { t: "1,5 cm", e: "aucune" }, { t: "0,080 mm", e: "aucune" }] },
    montage: { capacites: C_MONTAGE, juste: 0, options: [{ t: "verticalement", e: "aucune" }, { t: "horizontalement, comme la fente", e: "lumiere.ombre" }, { t: "en anneaux autour de l’axe", e: "lumiere.montage" }] },
    droite: { capacites: C_DROITE, juste: 0, options: [{ t: "6,0·10−7 m", e: "aucune" }, { t: "1,2·10−6 m", e: "lumiere.pente" }, { t: "2,4·10−6 m", e: "lumiere.pente" }] },
    rappel: { capacites: C_THETA, juste: 0, options: [{ t: "3,0 cm", e: "aucune" }, { t: "1,5 cm", e: "lumiere.demi-largeur" }, { t: "3,0·102 m", e: "lumiere.calcul-relations" }] },
    indice: { capacites: C_INDICE, juste: 0, options: [{ t: "1,33", e: "aucune" }, { t: "0,75", e: "lumiere.indice" }, { t: "7,5·107", e: "lumiere.indice" }] },
    "nu-pari": { capacites: [], juste: null, options: [{ t: "plus lentement", e: "aucune" }, { t: "au même rythme", e: "aucune" }, { t: "plus vite", e: "aucune" }] },
    "lambda-milieu": { capacites: C_LAMBDA_MILIEU, juste: 0, options: [{ t: "489 nm", e: "aucune" }, { t: "865 nm", e: "lumiere.nu-milieu" }, { t: "650 nm", e: "lumiere.nu-milieu" }] },
    dispersion: { capacites: C_DISP, juste: 0, options: [{ t: "le violet", e: "aucune" }, { t: "le rouge", e: "lumiere.indice" }, { t: "aucune : les deux vont à c/1,52", e: "lumiere.dispersion" }] },
    "prisme-pari": { capacites: [], juste: null, options: [{ t: "le rouge", e: "aucune" }, { t: "aucune : toutes autant", e: "aucune" }, { t: "le violet", e: "aucune" }] },
    "newton-pari": { capacites: [], juste: null, options: [{ t: "un nouveau spectre", e: "aucune" }, { t: "du rouge seul, dévié", e: "aucune" }, { t: "de la lumière blanche", e: "aucune" }] },
    "indice-nu": { capacites: C_INDICE_NU, juste: 0, options: [{ t: "1,5", e: "aucune" }, { t: "0,67", e: "lumiere.indice" }, { t: "2,0·108", e: "lumiere.indice" }] },
    bac: { capacites: C_BAC, juste: 0, options: [{ t: "égaler la pente à 2λ/a", e: "aucune" }, { t: "égaler la pente à λ/a", e: "lumiere.demi-largeur" }, { t: "égaler la pente à 2a/λ", e: "lumiere.calcul-relations" }] },
    "bac2-L": { capacites: C_THETA, juste: 0, options: [{ t: "L/(2D)", e: "aucune" }, { t: "L/D", e: "lumiere.demi-largeur" }, { t: "2D/L", e: "lumiere.calcul-relations" }] },
    "bac2-n": { capacites: C_BAC_N, juste: 0, options: [{ t: "λa/nL", e: "aucune" }, { t: "nL·λa", e: "lumiere.nu-milieu" }, { t: "λa, inchangée", e: "lumiere.nu-milieu" }] },
    "bac2-v": { capacites: C_INDICE, juste: 0, options: [{ t: "2,26·108 m·s⁻¹", e: "aucune" }, { t: "3,99·108 m·s⁻¹", e: "lumiere.indice" }, { t: "3,00·108 m·s⁻¹", e: "lumiere.indice" }] },
    q1: { capacites: C_THETA, juste: 0, options: [{ t: "les unités : en mètres, θ = 6,0·", e: "aucune" }, { t: "aucune : λ/a est la bonne formul", e: "lumiere.unites" }, { t: "la formule : θ = a/λ = 1,7·102 r", e: "lumiere.calcul-relations" }] },
    q2: { capacites: C_NU, juste: 0, options: [{ t: "aucune : ν ne change pas", e: "aucune" }, { t: "la fréquence : ν diminue avec v", e: "lumiere.nu-milieu" }, { t: "la longueur d’onde : λ ne change", e: "lumiere.nu-milieu" }] },
    q3: { capacites: C_THETA, juste: 0, options: [{ t: "le côté opposé : λ = a·L/(2D)", e: "aucune" }, { t: "aucune : λ = a·L/D est exact", e: "lumiere.demi-largeur" }, { t: "la formule : θ = a/λ, donc λ = 2", e: "lumiere.calcul-relations" }] },
  },
  gabarits: {
    "lum-definitions": {
      capacites: ["pc-pc 1.1.3.1", "pc-sm 1.1.3.1", "pc-svt 1.1.3.1", "pc-pc 1.1.3.5", "pc-sm 1.1.3.5", "pc-svt 1.1.3.5", "pc-pc 1.1.3.6", "pc-sm 1.1.3.6", "pc-svt 1.1.3.6", "pc-pc 1.1.3.7", "pc-sm 1.1.3.7", "pc-svt 1.1.3.7", "pc-pc 1.1.3.8", "pc-sm 1.1.3.8", "pc-svt 1.1.3.8"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "monochromatique et polychromatique confondues": "aucune",
        "unités du visible non converties": "lumiere.unites",
        "lumière prise pour une onde mécanique": "lumiere.onde-mecanique",
        "diffraction prise pour une ombre": "lumiere.ombre",
        "indice pris pour une célérité": "lumiere.indice",
        "indice inférieur à 1": "lumiere.indice",
        "la fréquence change avec la célérité": "lumiere.nu-milieu",
        "la lumière nécessiterait un milieu": "lumiere.onde-mecanique",
        "ultraviolet et infrarouge échangés": "lumiere.spectre",
        "visible mal borné": "lumiere.spectre",
        "condition sur a lue à l’envers": "lumiere.condition-a",
        "dispersif lu à l’envers": "lumiere.dispersion",
        "dispersif pris pour absorbant": "lumiere.dispersion",
        "le rouge est le plus dévié": "lumiere.dispersion",
        "tous les rayons autant déviés": "lumiere.dispersion",
      },
    },
    "lum-relations": {
      capacites: ["pc-pc 1.1.3.4", "pc-sm 1.1.3.4", "pc-svt 1.1.3.4", "pc-pc 1.1.3.9", "pc-sm 1.1.3.9", "pc-svt 1.1.3.9", "pc-pc 1.1.3.7", "pc-sm 1.1.3.7", "pc-svt 1.1.3.7"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "c·λ au lieu de c/λ": "lumiere.calcul-relations",
        "longueur d’onde en nanomètres non convertie": "lumiere.unites",
        "v/c au lieu de c/v": "lumiere.indice",
        "n·λ₀ au lieu de λ₀/n": "lumiere.nu-milieu",
        "λ inchangée d’un milieu à l’autre": "lumiere.nu-milieu",
        "n·c au lieu de c/n": "lumiere.indice",
        "n/c au lieu de c/n": "lumiere.indice",
      },
    },
    "lum-theta": {
      capacites: ["pc-pc 1.1.3.12", "pc-sm 1.1.3.12", "pc-svt 1.1.3.12", "pc-pc 1.1.3.2", "pc-sm 1.1.3.2", "pc-svt 1.1.3.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "a/λ au lieu de λ/a": "lumiere.theta-formule",
        "nanomètres et millimètres non convertis": "lumiere.unites",
        "θ pris pour des degrés": "lumiere.unites",
        "θ supposé indépendant de λ": "lumiere.theta-formule",
        "la tache serait l’ombre de la fente": "lumiere.ombre",
        "θ supposé dépendre de D": "lumiere.theta-formule",
      },
    },
    "lum-tache": {
      capacites: ["pc-pc 1.1.3.12", "pc-sm 1.1.3.12", "pc-svt 1.1.3.12", "pc-pc 1.1.3.3", "pc-sm 1.1.3.3", "pc-svt 1.1.3.3", "pc-pc 1.1.3.2", "pc-sm 1.1.3.2", "pc-svt 1.1.3.2"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "L et L/2 confondues": "lumiere.demi-largeur",
        "tangente inversée": "lumiere.theta-formule",
        "a laissée en mètres": "lumiere.unites",
        "L prise en centimètres": "lumiere.unites",
        "taches alignées comme l’objet": "lumiere.ombre",
        "une fente donnerait des anneaux": "lumiere.montage",
        "rapport des largeurs inversé": "lumiere.calcul-relations",
        "proportionnalité prise pour une différence": "lumiere.calcul-relations",
        "fente verticale lue horizontale": "lumiere.ombre",
        "a/λ au lieu de λ/a": "lumiere.theta-formule",
        "isolement inversé": "lumiere.theta-formule",
        "unités non converties": "lumiere.unites",
      },
    },
    "lum-droite": {
      capacites: ["pc-pc 1.1.3.13", "pc-sm 1.1.3.13", "pc-svt 1.1.3.13", "pc-pc 1.1.3.3", "pc-sm 1.1.3.3", "pc-svt 1.1.3.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "tache prise pour une ombre": "lumiere.ombre",
        "relation inversée": "lumiere.calcul-relations",
        "demi-largeur confondue avec la tache": "lumiere.demi-largeur",
        "unités non converties": "lumiere.unites",
        "pente prise pour λ·D ou λ": "lumiere.pente",
        "facteur 2 mal placé": "lumiere.calcul-relations",
        "dépendance de θ en a oubliée": "lumiere.theta-formule",
      },
    },
    "lum-montage": {
      capacites: ["pc-pc 1.1.3.11", "pc-sm 1.1.3.11", "pc-svt 1.1.3.11"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "élément indispensable jugé inutile": "lumiere.montage",
        "faisceau élargi pris pour un étalement": "lumiere.ombre",
        "écran contre la fente": "lumiere.montage",
        "ordre du montage inversé": "lumiere.montage",
        "précaution confondue avec un confort d’observation": "lumiere.montage",
        "laser dirigé vers un œil": "lumiere.montage",
        "une fente donnerait des anneaux": "lumiere.montage",
        "tache alignée comme la fente": "lumiere.ombre",
      },
    },
    "lum-milieu": {
      capacites: ["pc-pc 1.1.3.4", "pc-sm 1.1.3.4", "pc-svt 1.1.3.4", "pc-pc 1.1.3.7", "pc-sm 1.1.3.7", "pc-svt 1.1.3.7", "pc-pc 1.1.3.8", "pc-sm 1.1.3.8", "pc-svt 1.1.3.8", "pc-pc 1.1.3.9", "pc-sm 1.1.3.9", "pc-svt 1.1.3.9", "pc-pc 1.1.3.10", "pc-sm 1.1.3.10", "pc-svt 1.1.3.10"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "durée divisée par la longueur": "lumiere.indice",
        "durée non convertie": "lumiere.unites",
        "v/c au lieu de c/v": "lumiere.indice",
        "produit au lieu du quotient": "lumiere.calcul-relations",
        "n·λ₀ au lieu de λ₀/n": "lumiere.nu-milieu",
        "λ inchangée d’un milieu à l’autre": "lumiere.nu-milieu",
        "terme dispersif négligé": "lumiere.dispersion",
        "n·c au lieu de c/n": "lumiere.indice",
        "n/c au lieu de c/n": "lumiere.indice",
        "célérité divisée par la longueur": "lumiere.indice",
        "longueur d’onde du milieu utilisée pour le vide": "lumiere.nu-milieu",
        "longueur d’onde du vide utilisée dans le milieu": "lumiere.nu-milieu",
        "dispersif pris pour absorbant": "lumiere.dispersion",
        "dispersion niée": "lumiere.dispersion",
        "rapport L'/L au lieu de L/L'": "lumiere.indice",
        "célérité du vide gardée": "lumiere.indice",
      },
    },
  },
};
