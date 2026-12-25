/**
 * Catalogue d'apprentissage de la leçon `chute-verticale` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/chute-verticale-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/chute-verticale.js` (les libellés `erreur`,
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

const MR = ["pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.3"];
const CL = ["pc-pc 1.4.2.5", "pc-sm 1.4.2.5", "pc-svt 1.4.2.1"];
const ED = ["pc-pc 1.4.2.6", "pc-sm 1.4.2.6", "pc-svt 1.4.2.2"];
const VT = ["pc-pc 1.4.2.8", "pc-sm 1.4.2.8", "pc-svt 1.4.2.4"];
const MOD = ["pc-pc 1.4.2.1", "pc-sm 1.4.2.1"];
const EDF = ["pc-pc 1.4.2.3", "pc-sm 1.4.2.3"];
const COU = ["pc-pc 1.4.2.2", "pc-sm 1.4.2.2"];
const EUL = ["pc-pc 1.4.2.4", "pc-sm 1.4.2.4"];

export const CHUTE_VERTICALE: CatalogueLecon = {
  lecon: "chute-verticale",
  matiere: "physique",
  signature:
    "pluie-pari,sav-mruv,apollo-pari,definition,ed-libre,horaires,sommet-pari,hauteur,axe-bas,diagramme,pente-libre,bac23-libre,trace,fleches-pari,modeles,lacher,vlim-pari,ed,vlim,masse-pari,rappel,tau,regimes,tau-g,reglages,archimede,volume,quadratique,experience,trop-vite,euler-idee,euler-a,euler-v,pas-pari,bac24-geste,bac24-lire,bac24-mu,bac24-rho,bac18-a,bac18-v,bac23-euler,bac-redige,retour,fin",
  questions: {
    "pluie-pari": { capacites: [], juste: null, options: [{ t: "augmente encore", e: "aucune" }, { t: "ne change presque plus", e: "aucune" }, { t: "diminue", e: "aucune" }] },
    "sav-mruv": { capacites: MR, juste: 0, options: [{ t: "11 m·s−1", e: "aucune" }, { t: "8,0 m·s−1", e: "cv.vitesse-initiale" }, { t: "14 m·s−1", e: "cv.vitesse-initiale" }] },
    "apollo-pari": { capacites: [], juste: null, options: [{ t: "le marteau", e: "aucune" }, { t: "la plume", e: "aucune" }, { t: "aucun : ils arrivent ensemble", e: "aucune" }] },
    definition: { capacites: CL, juste: 0, options: [{ t: "en montant et en descendant", e: "aucune" }, { t: "seulement en descendant", e: "cv.chute-vers-bas" }, { t: "seulement à partir du sommet", e: "cv.chute-vers-bas" }] },
    "ed-libre": { capacites: ED, juste: 0, options: [{ t: "dvz/dt = −g", e: "aucune" }, { t: "dvz/dt = g", e: "cv.signe-axe" }, { t: "dvz/dt = −m g", e: "cv.poids-masse" }] },
    horaires: { capacites: MR, juste: 0, options: [{ t: "−½ g t2 + v0 t + z0", e: "aucune" }, { t: "−g t2 + v0 t + z0", e: "cv.primitive" }, { t: "−½ g t2 + v0 + z0", e: "cv.primitive" }] },
    "sommet-pari": { capacites: [], juste: null, options: [{ t: "nulle", e: "aucune" }, { t: "dirigée vers le haut", e: "aucune" }, { t: "dirigée vers le bas", e: "aucune" }] },
    hauteur: { capacites: MR, juste: 0, options: [{ t: "3,2 m", e: "aucune" }, { t: "6,4 m", e: "cv.primitive" }, { t: "0,80 m", e: "cv.date-hauteur" }] },
    "axe-bas": { capacites: ED, juste: 1, options: [{ t: "La ligne 2", e: "cv.signe-axe" }, { t: "La ligne 3", e: "aucune" }, { t: "La ligne 4", e: "cv.signe-axe" }] },
    diagramme: { capacites: VT, juste: 0, options: [{ t: "descend", e: "aucune" }, { t: "monte", e: "cv.courbe-trajectoire" }, { t: "est au sommet", e: "cv.courbe-trajectoire" }] },
    "pente-libre": { capacites: CL, juste: 0, options: [{ t: "chute libre, car la pente vaut g", e: "aucune" }, { t: "chute libre, car la droite part", e: "cv.droite-chute" }, { t: "pas chute libre, car v augmente", e: "cv.droite-chute" }] },
    "bac23-libre": { capacites: ED, juste: 0, options: [{ t: "−12 m·s−1", e: "aucune" }, { t: "+12 m·s−1", e: "cv.signe-axe" }, { t: "0 m·s−1", e: "cv.sommet" }] },
    "fleches-pari": { capacites: [], juste: null, options: [{ t: "augmente aussi", e: "aucune" }, { t: "reste égale à g", e: "aucune" }, { t: "diminue", e: "aucune" }] },
    modeles: { capacites: MOD, juste: 0, options: [{ t: "quatre fois plus grande", e: "aucune" }, { t: "deux fois plus grande", e: "cv.v-carre" }, { t: "huit fois plus grande", e: "cv.v-carre" }] },
    "vlim-pari": { capacites: [], juste: null, options: [{ t: "plus petite que P", e: "aucune" }, { t: "égale à P", e: "aucune" }, { t: "nulle", e: "aucune" }] },
    ed: { capacites: EDF, juste: 0, options: [{ t: "dv/dt + (k/m) v = g", e: "aucune" }, { t: "dv/dt − (k/m) v = g", e: "cv.signe-axe" }, { t: "dv/dt + (k/m) v = m g", e: "cv.poids-masse" }] },
    vlim: { capacites: EDF, juste: 0, options: [{ t: "m g/k", e: "aucune" }, { t: "m/k", e: "cv.vl-mg-k" }, { t: "k/(m g)", e: "cv.vl-mg-k" }] },
    "masse-pari": { capacites: [], juste: null, options: [{ t: "la même", e: "aucune" }, { t: "deux fois plus grande", e: "aucune" }, { t: "deux fois plus petite", e: "aucune" }] },
    rappel: { capacites: EDF, juste: 0, options: [{ t: "2,0 m·s−1", e: "aucune" }, { t: "0,20 m·s−1", e: "cv.vl-mg-k" }, { t: "2000 m·s−1", e: "cv.grammes" }] },
    tau: { capacites: COU, juste: 1, options: [{ t: "0,14 s", e: "cv.tau-lecture" }, { t: "0,20 s", e: "aucune" }, { t: "1,0 s", e: "cv.tau-lecture" }] },
    regimes: { capacites: COU, juste: 0, options: [{ t: "v est constante et a est nulle", e: "aucune" }, { t: "v est nulle et a est constante", e: "cv.frottement-disparait" }, { t: "v augmente et a est constante", e: "cv.accel-indefinie" }] },
    "tau-g": { capacites: COU, juste: 0, options: [{ t: "0,30 s", e: "aucune" }, { t: "0,20 s", e: "cv.tau-relation" }, { t: "30 s", e: "cv.tau-relation" }] },
    archimede: { capacites: EDF, juste: 0, options: [{ t: "le palier et la pente au départ", e: "aucune" }, { t: "seulement le temps caractéristiq", e: "cv.archimede" }, { t: "seulement la pente au départ", e: "cv.archimede" }] },
    volume: { capacites: EDF, juste: 0, options: [{ t: "g (1 − ρℓ/ρs)", e: "aucune" }, { t: "g ρℓ/ρs", e: "cv.archimede" }, { t: "g (1 − ρs/ρℓ)", e: "cv.archimede" }] },
    quadratique: { capacites: MOD, juste: 0, options: [{ t: "√(m g/k)", e: "aucune" }, { t: "m g/k", e: "cv.v-carre" }, { t: "(m g/k)2", e: "cv.v-carre" }] },
    experience: { capacites: MOD, juste: 0, options: [{ t: "Comparer les vℓ de deux billes d", e: "aucune" }, { t: "Mesurer la vℓ d’une seule de ces", e: "inattention" }, { t: "Comparer les vℓ d’une même bille", e: "inattention" }] },
    "trop-vite": { capacites: [], juste: null, options: [{ t: "vers le bas", e: "aucune" }, { t: "vers le haut", e: "aucune" }, { t: "nulle part : elle est nulle", e: "aucune" }] },
    "euler-idee": { capacites: EUL, juste: 0, options: [{ t: "v + a Δt", e: "aucune" }, { t: "v + a", e: "cv.euler-sans-dt" }, { t: "a Δt", e: "cv.euler-terme" }] },
    "euler-a": { capacites: EUL, juste: 0, options: [{ t: "7,5 m·s−2", e: "aucune" }, { t: "10 m·s−2", e: "cv.euler-a-figee" }, { t: "2,5 m·s−2", e: "cv.euler-terme" }] },
    "euler-v": { capacites: EUL, juste: 0, options: [{ t: "0,88 m·s−1", e: "aucune" }, { t: "1,00 m·s−1", e: "cv.euler-a-figee" }, { t: "8,00 m·s−1", e: "cv.euler-sans-dt" }] },
    "pas-pari": { capacites: [], juste: null, options: [{ t: "ne change pas", e: "aucune" }, { t: "diminue de moitié environ", e: "aucune" }, { t: "disparaît", e: "aucune" }] },
    "bac24-geste": { capacites: EDF, juste: 0, options: [{ t: "système et bilan des forces", e: "aucune" }, { t: "écrire v(t) sous forme d’exponen", e: "cv.premier-geste" }, { t: "lire vℓ et τ sur la courbe de la", e: "cv.premier-geste" }] },
    "bac24-lire": { capacites: COU, juste: 0, options: [{ t: "7,0 m·s−2", e: "aucune" }, { t: "10,0 m·s−2", e: "cv.archimede" }, { t: "0,070 m·s−2", e: "cv.tau-lecture" }] },
    "bac24-mu": { capacites: COU, juste: 0, options: [{ t: "5,0·10−2 kg·s−1", e: "aucune" }, { t: "50 kg·s−1", e: "cv.grammes" }, { t: "5,0·10−4 kg·s−1", e: "cv.tau-relation" }] },
    "bac24-rho": { capacites: EDF, juste: 0, options: [{ t: "1,66·103 kg·m−3", e: "aucune" }, { t: "3,87·103 kg·m−3", e: "cv.archimede" }, { t: "7,89·103 kg·m−3", e: "cv.archimede" }] },
    "bac18-a": { capacites: EUL, juste: 0, options: [{ t: "6,93 m·s−2", e: "aucune" }, { t: "9,26 m·s−2", e: "cv.euler-a-figee" }, { t: "2,33 m·s−2", e: "cv.euler-terme" }] },
    "bac18-v": { capacites: EUL, juste: 0, options: [{ t: "0,161 m·s−1", e: "aucune" }, { t: "7,05 m·s−1", e: "cv.euler-sans-dt" }, { t: "0,035 m·s−1", e: "cv.euler-terme" }] },
    "bac23-euler": { capacites: EUL, juste: 0, options: [{ t: "−10 m·s−1", e: "aucune" }, { t: "−3,3 m·s−1", e: "cv.euler-terme" }, { t: "+10 m·s−1", e: "cv.signe-axe" }] },
    retour: { capacites: EDF, juste: 0, options: [{ t: "presque la même", e: "aucune" }, { t: "deux fois plus grande", e: "cv.accel-indefinie" }, { t: "1,4 fois plus grande", e: "inattention" }] },
  },
  gabarits: {
    "cv-libre": {
      capacites: ["pc-pc 1.4.2.6", "pc-sm 1.4.2.6", "pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.2", "pc-svt 1.4.2.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "signe et axe": "cv.signe-axe",
        "date du sommet et date du retour confondues": "cv.date-hauteur",
        "date et hauteur confondues": "cv.date-hauteur",
        "½ oublié": "cv.primitive",
        "vitesse nulle au sommet, accélération nulle": "cv.sommet",
      },
    },
    "cv-diagramme": {
      capacites: ["pc-pc 1.4.2.5", "pc-sm 1.4.2.5", "pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-pc 1.4.2.8", "pc-sm 1.4.2.8", "pc-svt 1.4.2.1", "pc-svt 1.4.2.3", "pc-svt 1.4.2.4"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "pente mal calculée": "inattention",
        "toute droite est une chute libre": "cv.droite-chute",
        "chute libre refusée sans lire la pente": "cv.droite-chute",
      },
    },
    "cv-lire-tau": {
      capacites: ["pc-pc 1.4.2.2", "pc-sm 1.4.2.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "v_ℓ et τ confondus": "cv.tau-lecture",
        "τ lu à 5τ": "cv.tau-lecture",
        "grammes non convertis": "cv.grammes",
        "k mal isolé dans τ = m/k": "cv.tau-relation",
      },
    },
    "cv-ed": {
      capacites: ["pc-pc 1.4.2.3", "pc-sm 1.4.2.3", "pc-pc 1.4.2.6", "pc-sm 1.4.2.6", "pc-svt 1.4.2.2"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "force inventée": "cv.sommet",
        "force oubliée": "cv.archimede",
        "signe et axe": "cv.signe-axe",
        "m non simplifiée": "cv.poids-masse",
        "Archimède mal placée": "cv.archimede",
        "pas de force au sommet": "cv.sommet",
      },
    },
    "cv-archimede": {
      capacites: ["pc-pc 1.4.2.2", "pc-sm 1.4.2.2", "pc-pc 1.4.2.3", "pc-sm 1.4.2.3"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "a₀ = g": "cv.archimede",
        "pente mal calculée": "inattention",
        "grammes non convertis": "cv.grammes",
        "Archimède mal placée": "cv.archimede",
      },
    },
    "cv-euler": {
      capacites: ["pc-pc 1.4.2.4", "pc-sm 1.4.2.4"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "terme constant oublié": "cv.euler-terme",
        "signe et axe": "cv.signe-axe",
        "vitesse d’avant le pas gardée": "cv.euler-sans-dt",
        "Δt oublié": "cv.euler-sans-dt",
        "vitesse de départ oubliée": "cv.euler-terme",
        "a non recalculée": "cv.euler-a-figee",
      },
    },
    "cv-v2": {
      capacites: ["pc-pc 1.4.2.3", "pc-sm 1.4.2.3", "pc-pc 1.4.2.1", "pc-sm 1.4.2.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "v² traité comme v": "cv.v-carre",
        "grammes non convertis": "cv.grammes",
        "racine oubliée": "cv.v-carre",
        "effet de la masse mal compris": "cv.masse-jamais",
      },
    },
    "cv-idees": {
      capacites: ["pc-pc 1.4.2.5", "pc-sm 1.4.2.5", "pc-pc 1.4.2.1", "pc-sm 1.4.2.1", "pc-pc 1.4.2.2", "pc-sm 1.4.2.2", "pc-pc 1.4.2.4", "pc-sm 1.4.2.4", "pc-svt 1.4.2.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "le pas d’Euler sans effet": "cv.euler-exact",
        "Euler donne la valeur exacte": "cv.euler-exact",
        "la masse change la chute libre": "cv.masse-chute",
        "frottement qui disparaît à v_ℓ": "cv.frottement-disparait",
        "forces non compensées à v_ℓ": "cv.frottement-disparait",
        "effet de la masse inversé": "cv.masse-jamais",
        "la masse ne compte jamais": "cv.masse-jamais",
      },
    },
  },
};
