/**
 * Catalogue d'apprentissage de la leçon `energie-pendules` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/energie-pendules-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/energie-pendules.js` (les libellés `erreur`,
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

const TRAV = ["pc-sm 1.4.5.7", "pc-pc 1.4.5.7", "pc-sm 1.4.5.9", "pc-pc 1.4.5.9"];
const EPT = ["pc-sm 1.4.5.8", "pc-pc 1.4.5.8"];
const EMT = ["pc-sm 1.4.5.10", "pc-pc 1.4.5.10"];
const CONST = ["pc-sm 1.4.5.11", "pc-pc 1.4.5.11"];
const DIAG = ["pc-sm 1.4.5.12", "pc-pc 1.4.5.12"];
const DIAGT = ["pc-sm 1.4.5.11", "pc-pc 1.4.5.11", "pc-sm 1.4.5.12", "pc-pc 1.4.5.12"];
const EPP = ["pc-sm 1.4.5.13", "pc-pc 1.4.5.13"];
const CONSP = ["pc-sm 1.4.5.14", "pc-pc 1.4.5.14"];
const EC = ["pc-sm 1.4.5.10", "pc-pc 1.4.5.10", "pc-sm 1.4.5.13", "pc-pc 1.4.5.13"];

export const ENERGIE_PENDULES: CatalogueLecon = {
  lecon: "energie-pendules",
  matiere: "physique",
  signature:
    "tour-pari,sav-ec,aire-torsion,w-couple,em-torsion,vitesse-torsion,lire-cuvette,amorti-torsion,hauteur,epp,petit,ralentit,bas,tension,ed-energie,vallee,deux-lignes,trois-reglages,rappel,pc19-a,pc19-k,pc19-m,pc19-b,pc16-a,pc16-l,pc16-b,pc16-c,pc16-d,pc23,pc25-a,pc25-em,pc25-w,sm10-a,sm10-b,sm10-c,sm19-a,pc16r,bac-redige,retour,fin",
  questions: {
    "tour-pari": { capacites: [], juste: null, options: [{ t: "monte à 142° et revient", e: "aucune" }, { t: "fait un tour complet", e: "aucune" }, { t: "monte à 71°, mais plus vite", e: "aucune" }] },
    "sav-ec": { capacites: EC, juste: 0, options: [{ t: "1,0 J", e: "aucune" }, { t: "2,0 J", e: "ep.demi" }, { t: "0,10 J", e: "ep.carre" }] },
    "aire-torsion": { capacites: EPT, juste: 0, options: [{ t: "½·C·θm²", e: "aucune" }, { t: "C·θm²", e: "ep.moment-constant" }, { t: "½·C·θm", e: "ep.carre" }] },
    "w-couple": { capacites: TRAV, juste: 0, options: [{ t: "½·C·(θ1² − θ2²)", e: "aucune" }, { t: "½·C·(θ2² − θ1²)", e: "ep.signe-travail" }, { t: "½·C·(θ1 − θ2)²", e: "ep.carre-difference" }] },
    "em-torsion": { capacites: EMT, juste: 0, options: [{ t: "½·JΔ·θ̇² + ½·C·θ²", e: "aucune" }, { t: "½·m·θ̇² + ½·C·θ²", e: "ep.translation" }, { t: "½·JΔ·θ̇² + ½·JΔ·θ²", e: "ep.ept-barre" }] },
    "lire-cuvette": { capacites: DIAGT, juste: 0, options: [{ t: "1,9 mJ", e: "aucune" }, { t: "1,3 mJ", e: "ep.moitie" }, { t: "0,6 mJ", e: "ep.echangees" }] },
    "amorti-torsion": { capacites: CONST, juste: 0, options: [{ t: "−0,90 mJ", e: "aucune" }, { t: "0 mJ", e: "ep.frottement" }, { t: "0,90 mJ", e: "ep.variation" }] },
    hauteur: { capacites: EPP, juste: 0, options: [{ t: "d·(1 − cos θ)", e: "aucune" }, { t: "d·cos θ", e: "ep.cosinus" }, { t: "d·(1 − sin θ)", e: "ep.cosinus" }] },
    epp: { capacites: EPP, juste: 0, options: [{ t: "m·g·d·(1 − cos θ)", e: "aucune" }, { t: "−m·g·d·cos θ", e: "ep.reference" }, { t: "m·g·ℓ·(1 − cos θ)", e: "ep.bout" }] },
    petit: { capacites: EPP, juste: 0, options: [{ t: "½·m·g·d·θ²", e: "aucune" }, { t: "m·g·d·θ²", e: "ep.demi" }, { t: "−½·m·g·d·θ²", e: "ep.signe-perdu" }] },
    ralentit: { capacites: [], juste: null, options: [{ t: "diminue", e: "aucune" }, { t: "reste la même", e: "aucune" }, { t: "augmente", e: "aucune" }] },
    bas: { capacites: CONSP, juste: 0, options: [{ t: "0,63 m·s⁻¹", e: "aucune" }, { t: "0,39 m·s⁻¹", e: "ep.carre" }, { t: "1,98 m·s⁻¹", e: "ep.arc" }] },
    tension: { capacites: [], juste: null, options: [{ t: "plus grande que le poids", e: "aucune" }, { t: "égale au poids", e: "aucune" }, { t: "plus petite que le poids", e: "aucune" }] },
    "ed-energie": { capacites: CONSP, juste: 0, options: [{ t: "JΔ·θ̈ + m·g·d·θ = 0", e: "aucune" }, { t: "JΔ·θ̇ + m·g·d·θ = 0", e: "ep.derivee-carre" }, { t: "JΔ·θ̈ + ½·m·g·d·θ² = 0", e: "ep.derivee-carre" }] },
    vallee: { capacites: DIAG, juste: 0, options: [{ t: "2·m·g·d", e: "aucune" }, { t: "m·g·d", e: "ep.horizontale" }, { t: "m·g·d·π²/2", e: "ep.petits-partout" }] },
    "deux-lignes": { capacites: DIAG, juste: 0, options: [{ t: "1,41 J", e: "aucune" }, { t: "0 J", e: "ep.ligne" }, { t: "5,33 J", e: "ep.ec-em" }] },
    rappel: { capacites: TRAV, juste: 0, options: [{ t: "6,0 mJ", e: "aucune" }, { t: "−6,0 mJ", e: "ep.signe-travail" }, { t: "2,0 mJ", e: "ep.carre-difference" }] },
    "pc19-a": { capacites: DIAG, juste: 0, options: [{ t: "la hauteur d’une crête", e: "aucune" }, { t: "la valeur à t1 = 0,3 s", e: "inattention" }, { t: "le nombre le plus haut de l’axe", e: "ep.graduation" }] },
    "pc19-m": { capacites: DIAGT, juste: 0, options: [{ t: "nulle", e: "aucune" }, { t: "maximale", e: "ep.echangees" }, { t: "égale à Ept", e: "ep.egales" }] },
    "pc16-a": { capacites: EPP, juste: 0, options: [{ t: "½·m·L²·θ̇² + ½·m·g·L·θ²", e: "aucune" }, { t: "½·m·θ̇² + ½·m·g·L·θ²", e: "ep.translation" }, { t: "½·m·L²·θ̇² + m·g·L·θ²", e: "ep.demi" }] },
    "pc16-l": { capacites: DIAG, juste: 0, options: [{ t: "0,2 rad", e: "aucune" }, { t: "0,4 rad", e: "ep.largeur" }, { t: "0,1 rad", e: "inattention" }] },
    "pc25-a": { capacites: CONST, juste: 0, options: [{ t: "quand θ̇ est la plus grande", e: "aucune" }, { t: "quand θ̇ est nulle", e: "ep.echangees" }, { t: "à n’importe quel instant", e: "ep.ec-em" }] },
    "sm10-a": { capacites: DIAG, juste: 0, options: [{ t: "tourne toujours dans le même sen", e: "aucune" }, { t: "oscille entre −π et π", e: "ep.ligne" }, { t: "monte et reste debout, en haut", e: "ep.ligne" }] },
    "sm10-c": { capacites: DIAG, juste: 0, options: [{ t: "0,5 J et 2,5 J", e: "aucune" }, { t: "0 J et 2,5 J", e: "ep.ligne" }, { t: "0 J et 2,0 J", e: "ep.echangees" }] },
    "sm19-a": { capacites: EPP, juste: 0, options: [{ t: "½·(C − m·g·ℓ)·θ² + m·g·ℓ", e: "aucune" }, { t: "½·(C + m·g·ℓ)·θ² + m·g·ℓ", e: "ep.signe-perdu" }, { t: "½·(C − m·g·ℓ)·θ²", e: "ep.reference" }] },
    retour: { capacites: DIAG, juste: 0, options: [{ t: "Elle revient sur ses pas.", e: "aucune" }, { t: "Elle fait un tour complet.", e: "ep.ligne" }, { t: "Elle s’arrête à l’horizontale.", e: "ep.ligne" }] },
  },
  gabarits: {
    "ep-torsion": {
      capacites: ["pc-sm 1.4.5.7", "pc-pc 1.4.5.7", "pc-sm 1.4.5.8", "pc-pc 1.4.5.8", "pc-sm 1.4.5.9", "pc-pc 1.4.5.9"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "unités non converties": "inattention",
        "moment du bout pour tout le trajet": "ep.moment-constant",
        "carré oublié": "ep.carre",
        "signe du travail": "ep.signe-travail",
        "carré de la différence": "ep.carre-difference",
        "½ oublié": "ep.demi",
        "Eₚₜ dépend de la barre": "ep.ept-barre",
        "degrés dans une formule en radians": "ep.degres",
      },
    },
    "ep-torsion-v": {
      capacites: ["pc-sm 1.4.5.10", "pc-pc 1.4.5.10", "pc-sm 1.4.5.11", "pc-pc 1.4.5.11"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "énergie cinétique de translation": "ep.translation",
        "carré oublié": "ep.carre",
        "unités non converties": "inattention",
        "½ oublié": "ep.demi",
        "racine oubliée": "ep.carre",
        "fraction retournée": "inattention",
        "C·θₘ/J_Δ pris pour la vitesse": "inattention",
        "Eₘ prise pour E_c": "ep.ec-em",
        "E_c et Eₚₜ échangées": "ep.echangees",
        "vitesse proportionnelle à la distance": "ep.moitie",
      },
    },
    "ep-pesant": {
      capacites: ["pc-sm 1.4.5.13", "pc-pc 1.4.5.13", "pc-sm 1.4.5.14", "pc-pc 1.4.5.14"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "hauteur en cosinus": "ep.cosinus",
        "unités non converties": "inattention",
        "degrés dans une formule en radians": "ep.degres",
        "½ oublié": "ep.demi",
        "arc pris pour la hauteur": "ep.arc",
        "carré oublié": "ep.carre",
        "racine oubliée": "ep.carre",
        "vitesse angulaire prise pour la vitesse": "ep.translation",
        "toute la longueur prise pour d": "ep.bout",
        "un ½ perdu": "inattention",
      },
    },
    "ep-diagramme-t": {
      capacites: ["pc-sm 1.4.5.7", "pc-pc 1.4.5.7", "pc-sm 1.4.5.8", "pc-pc 1.4.5.8", "pc-sm 1.4.5.9", "pc-pc 1.4.5.9", "pc-sm 1.4.5.11", "pc-pc 1.4.5.11", "pc-sm 1.4.5.12", "pc-pc 1.4.5.12"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "nombre imprimé pris pour la valeur lue": "ep.graduation",
        "période de l’énergie prise pour T₀": "ep.periode-energie",
        "un quart de période pris pour T₀": "inattention",
        "½ oublié": "ep.demi",
        "unités non converties": "inattention",
        "carré oublié": "ep.carre",
        "E_c et Eₚₜ échangées": "ep.echangees",
        "Eₘ prise pour E_c": "ep.ec-em",
        "signe du travail": "ep.signe-travail",
        "énergie de départ oubliée": "inattention",
      },
    },
    "ep-diagramme-theta": {
      capacites: ["pc-sm 1.4.5.10", "pc-pc 1.4.5.10", "pc-sm 1.4.5.12", "pc-pc 1.4.5.12", "pc-sm 1.4.5.13", "pc-pc 1.4.5.13", "pc-sm 1.4.5.14", "pc-pc 1.4.5.14"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "largeur totale prise pour θₘ": "ep.largeur",
        "nombre imprimé pris pour la valeur lue": "ep.graduation",
        "½ oublié": "ep.demi",
        "unités non converties": "inattention",
        "E_c et E_p échangées": "ep.echangees",
        "moitié de l’angle, moitié de l’énergie": "ep.moitie",
        "racine oubliée": "ep.carre",
      },
    },
    "ep-tour": {
      capacites: ["pc-sm 1.4.5.12", "pc-pc 1.4.5.12"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "la ligne et la courbe mal comparées": "ep.ligne",
        "E_c et E_p échangées": "ep.echangees",
        "l’horizontale prise pour le sommet": "ep.horizontale",
        "largeur totale prise pour θₘ": "ep.largeur",
      },
    },
    "ep-cretes": {
      capacites: ["pc-sm 1.4.5.13", "pc-pc 1.4.5.13", "pc-sm 1.4.5.14", "pc-pc 1.4.5.14"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "unités non converties": "inattention",
        "½ oublié": "ep.demi",
        "carré oublié": "ep.carre",
        "signe de la variation": "ep.variation",
        "le frottement oublié": "ep.frottement",
        "carré de la différence": "ep.carre-difference",
        "perte totale prise pour une oscillation": "inattention",
        "le travail mal attribué": "inattention",
      },
    },
    "ep-demontre": {
      capacites: ["pc-sm 1.4.5.10", "pc-pc 1.4.5.10", "pc-sm 1.4.5.11", "pc-pc 1.4.5.11", "pc-sm 1.4.5.13", "pc-pc 1.4.5.13", "pc-sm 1.4.5.14", "pc-pc 1.4.5.14"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "½ oublié": "ep.demi",
        "signe perdu": "ep.signe-perdu",
        "carré oublié": "ep.carre",
        "énergie cinétique de translation": "ep.translation",
        "dérivée d’un carré": "ep.derivee-carre",
        "racine oubliée": "ep.carre",
        "fraction retournée": "inattention",
        "2π oublié": "inattention",
        "barre prise pour un pendule simple": "inattention",
      },
    },
  },
};
