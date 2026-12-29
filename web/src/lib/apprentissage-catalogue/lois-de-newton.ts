/**
 * Catalogue d'apprentissage de la leçon `lois-de-newton` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/lois-de-newton-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/lois-de-newton.js` (les libellés `erreur`,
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

const C_DERIV = ["pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.3"];
const C_VIT = ["pc-pc 1.4.1.1", "pc-sm 1.4.1.1", "pc-svt 1.4.1.1"];
const C_FREINET = ["pc-pc 1.4.1.3", "pc-sm 1.4.1.3", "pc-svt 1.4.1.3"];
const C_NATURE = ["pc-pc 1.4.1.4", "pc-sm 1.4.1.4", "pc-svt 1.4.1.4"];
const C_DIM = ["pc-pc 1.4.1.10", "pc-sm 1.4.1.10", "pc-svt 1.4.1.10"];
const C_L2 = ["pc-pc 1.4.1.6", "pc-sm 1.4.1.6", "pc-svt 1.4.1.6"];
const C_L3 = ["pc-pc 1.4.1.9", "pc-sm 1.4.1.9", "pc-svt 1.4.1.9"];
const C_APPL = ["pc-pc 1.4.1.8", "pc-sm 1.4.1.8", "pc-svt 1.4.1.8", "pc-pc 1.4.2.10", "pc-sm 1.4.2.10", "pc-svt 1.4.2.6"];
const C_MRUV = ["pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.3"];
const C_VT = ["pc-pc 1.4.2.8", "pc-sm 1.4.2.8", "pc-svt 1.4.2.4"];

export const LOIS_DE_NEWTON: CatalogueLecon = {
  lecon: "lois-de-newton",
  matiere: "physique",
  signature:
    "glisse-pari,galilee,sav-test,referentiel,vitesse,pousse-pari,cote-pari,delta,frein,accel,virage-pari,an-calc,nature,masse-pari,banc,dimension,rappel,cheval,livre,horizontal,coupe-pari,composante,plan-ed,normale,reaction,horaire-x,horaire,pente-t2,retour,bac,bac-ed,bac-a,bac2-ed,bac2-a,bac2-b,bac-redige,q1,q2,q3,q4,fin",
  questions: {
    "glisse-pari": { capacites: [], juste: null, options: [{ t: "diminuent peu à peu", e: "aucune" }, { t: "restent égaux", e: "aucune" }, { t: "tombent aussitôt à zéro", e: "aucune" }] },
    galilee: { capacites: [], juste: null, options: [{ t: "finit par s’arrêter", e: "aucune" }, { t: "roule sans jamais s’arrêter", e: "aucune" }, { t: "s’arrête au bas du plan", e: "aucune" }] },
    "sav-test": { capacites: C_DERIV, juste: 0, options: [{ t: "4t + 3", e: "aucune" }, { t: "2t + 3", e: "lois.derivee-mal-faite" }, { t: "2t² + 3", e: "lois.derivee-mal-faite" }] },
    referentiel: { capacites: [], juste: null, options: [{ t: "garde sa vitesse", e: "aucune" }, { t: "est poussée vers l’avant", e: "aucune" }, { t: "s’arrête avec le bus", e: "aucune" }] },
    vitesse: { capacites: C_VIT, juste: 0, options: [{ t: "0,50 m·s⁻¹", e: "aucune" }, { t: "1,0 m·s⁻¹", e: "lois.duree-un-intervalle" }, { t: "50 m·s⁻¹", e: "lois.cm-non-convertis" }] },
    "pousse-pari": { capacites: [], juste: null, options: [{ t: "restent égaux, mais plus grands", e: "aucune" }, { t: "augmentent régulièrement", e: "aucune" }, { t: "augmentent, puis redeviennent ég", e: "aucune" }] },
    "cote-pari": { capacites: [], juste: null, options: [{ t: "dans le sens du lancer", e: "aucune" }, { t: "dans le sens de la force", e: "aucune" }, { t: "en biais, entre les deux", e: "aucune" }] },
    delta: { capacites: C_VIT, juste: 0, options: [{ t: "1,5 m·s⁻²", e: "aucune" }, { t: "0,18 m·s⁻²", e: "lois.delta-sans-duree" }, { t: "3,0 m·s⁻²", e: "lois.duree-un-intervalle" }] },
    frein: { capacites: [], juste: null, options: [{ t: "diminuent régulièrement", e: "aucune" }, { t: "restent égaux, puis tombent à zé", e: "aucune" }, { t: "restent égaux un moment, puis di", e: "aucune" }] },
    accel: { capacites: C_MRUV, juste: 0, options: [{ t: "−0,80 m·s⁻²", e: "aucune" }, { t: "−0,40 m·s⁻²", e: "lois.erreur-cinematique" }, { t: "0,50 m·s⁻²", e: "lois.erreur-cinematique" }] },
    "virage-pari": { capacites: [], juste: null, options: [{ t: "est nulle", e: "aucune" }, { t: "est dirigée vers le centre", e: "aucune" }, { t: "est dirigée vers l’extérieur", e: "aucune" }] },
    "an-calc": { capacites: C_FREINET, juste: 0, options: [{ t: "4,0 m·s⁻²", e: "aucune" }, { t: "8,0 m·s⁻²", e: "lois.acceleration-nombre" }, { t: "16 m·s⁻²", e: "inattention" }] },
    nature: { capacites: C_NATURE, juste: 0, options: [{ t: "négatif", e: "aucune" }, { t: "positif", e: "lois.acceleration-nombre" }, { t: "nul", e: "aucune" }] },
    "masse-pari": { capacites: [], juste: null, options: [{ t: "est multipliée par deux", e: "aucune" }, { t: "est divisée par deux", e: "aucune" }, { t: "reste la même", e: "aucune" }] },
    dimension: { capacites: C_DIM, juste: 0, options: [{ t: "M·L·T⁻²", e: "aucune" }, { t: "M·L·T⁻¹", e: "aucune" }, { t: "L·T⁻¹", e: "lois.dimension-masse-oubliee" }] },
    rappel: { capacites: C_L2, juste: 0, options: [{ t: "dirigée vers le centre", e: "aucune" }, { t: "dirigée vers l’extérieur", e: "aucune" }, { t: "dirigée dans le sens du mouvemen", e: "lois.mouvement-entretenu" }] },
    cheval: { capacites: [], juste: null, options: [{ t: "pas du tout", e: "aucune" }, { t: "aussi fort", e: "aucune" }, { t: "moins fort", e: "aucune" }] },
    livre: { capacites: C_L3, juste: 0, options: [{ t: "l’action du livre sur la table", e: "aucune" }, { t: "le poids P⃗, action de la Terre", e: "lois.paire-meme-corps" }, { t: "l’action du livre sur la Terre", e: "lois.reciproque-autre-interaction" }] },
    horizontal: { capacites: C_APPL, juste: 0, options: [{ t: "2,5 m·s⁻²", e: "aucune" }, { t: "5,5 m·s⁻²", e: "lois.frottement-mal-traite" }, { t: "0,25 m·s⁻²", e: "lois.resultante-mal-composee" }] },
    "coupe-pari": { capacites: [], juste: null, options: [{ t: "s’arrête aussitôt", e: "aucune" }, { t: "ralentit régulièrement", e: "aucune" }, { t: "garde sa vitesse un moment", e: "aucune" }] },
    composante: { capacites: C_APPL, juste: 0, options: [{ t: "m·g·sin α", e: "aucune" }, { t: "m·g·cos α", e: "lois.projection-plan" }, { t: "m·g", e: "lois.projection-plan" }] },
    "plan-ed": { capacites: C_APPL, juste: 0, options: [{ t: "m·g·sin α − f = m·ax", e: "aucune" }, { t: "m·g·sin α + f = m·ax", e: "lois.frottement-mal-traite" }, { t: "m·g·cos α + f = m·ax", e: "lois.projection-plan" }] },
    normale: { capacites: C_APPL, juste: 0, options: [{ t: "4,3 N", e: "aucune" }, { t: "5,0 N", e: "lois.normale-egale-poids" }, { t: "2,5 N", e: "lois.projection-plan" }] },
    reaction: { capacites: C_APPL, juste: 0, options: [{ t: "4,4 N", e: "aucune" }, { t: "5,3 N", e: "lois.resultante-mal-composee" }, { t: "5,0 N", e: "lois.normale-egale-poids" }] },
    "horaire-x": { capacites: C_MRUV, juste: 0, options: [{ t: "1,5·t²", e: "aucune" }, { t: "3,0·t²", e: "lois.erreur-cinematique" }, { t: "3,0·t", e: "lois.erreur-cinematique" }] },
    horaire: { capacites: C_MRUV, juste: 0, options: [{ t: "4,0 s", e: "aucune" }, { t: "16,0 s", e: "lois.t2-pour-t" }, { t: "2,8 s", e: "lois.erreur-cinematique" }] },
    "pente-t2": { capacites: C_MRUV, juste: 0, options: [{ t: "1,0 m·s⁻²", e: "aucune" }, { t: "0,50 m·s⁻²", e: "lois.pente-mal-lue" }, { t: "0,25 m·s⁻²", e: "lois.pente-mal-lue" }] },
    bac: { capacites: C_APPL, juste: 0, options: [{ t: "définir le système et le référen", e: "aucune" }, { t: "lire la pente de la figure 2", e: "lois.copie-resultat" }, { t: "écrire ax1 = g·sin α − f/m", e: "lois.copie-resultat" }] },
    "bac-a": { capacites: C_VT, juste: 0, options: [{ t: "≈ 0,6 m·s⁻²", e: "aucune" }, { t: "≈ 0,8 m·s⁻²", e: "lois.pente-mal-lue" }, { t: "≈ 0,3 m·s⁻²", e: "lois.delta-sans-duree" }] },
    "bac2-ed": { capacites: C_APPL, juste: 0, options: [{ t: "R⃗N est perpendiculaire à (O, i⃗", e: "aucune" }, { t: "R⃗N compense le poids P⃗", e: "lois.normale-egale-poids" }, { t: "R⃗N compense la force F⃗", e: "lois.bilan-incorrect" }] },
    "bac2-a": { capacites: C_MRUV, juste: 0, options: [{ t: "2 m·s⁻²", e: "aucune" }, { t: "1 m·s⁻²", e: "lois.pente-mal-lue" }, { t: "0,5 m·s⁻²", e: "lois.pente-mal-lue" }] },
    "bac2-b": { capacites: C_APPL, juste: 0, options: [{ t: "−4,0 m·s⁻²", e: "aucune" }, { t: "−3,0 m·s⁻²", e: "lois.frottement-mal-traite" }, { t: "0 m·s⁻²", e: "lois.sans-force-plus-d-acceleration" }] },
    q1: { capacites: C_APPL, juste: 0, options: [{ t: "le signe : Px = −m·g·sin α", e: "aucune" }, { t: "la fonction : Px = m·g·cos α", e: "aucune" }, { t: "aucune erreur : Px vaut toujours", e: "lois.projection-plan" }] },
    q2: { capacites: C_MRUV, juste: 0, options: [{ t: "la pente vaut a/2 : a = 1,6 m·s⁻", e: "aucune" }, { t: "la pente vaut 2a : a = 0,40 m·s⁻", e: "lois.pente-mal-lue" }, { t: "aucune erreur : la pente est l’a", e: "lois.pente-mal-lue" }] },
    q3: { capacites: C_APPL, juste: 0, options: [{ t: "il faut RN = m·g·cos α", e: "aucune" }, { t: "il faut RN = m·g·sin α", e: "lois.projection-plan" }, { t: "aucune erreur : RN compense le p", e: "lois.normale-egale-poids" }] },
    q4: { capacites: C_MRUV, juste: 0, options: [{ t: "il faut x = ½·a·t² : 9,0 m", e: "aucune" }, { t: "il faut x = a·t : 6,0 m", e: "lois.erreur-cinematique" }, { t: "aucune erreur : x = a·t² depuis", e: "lois.erreur-cinematique" }] },
  },
  gabarits: {
    "newton-cinematique": {
      capacites: ["pc-pc 1.4.1.1", "pc-sm 1.4.1.1", "pc-svt 1.4.1.1", "pc-pc 1.4.1.2", "pc-sm 1.4.1.2", "pc-svt 1.4.1.2", "pc-pc 1.4.1.3", "pc-sm 1.4.1.3", "pc-svt 1.4.1.3", "pc-pc 1.4.1.4", "pc-sm 1.4.1.4", "pc-svt 1.4.1.4", "pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "coefficient de t² pris pour a": "lois.erreur-cinematique",
        "v₀ pris pour a": "lois.erreur-cinematique",
        "a⃗ ≠ 0 ignoré": "lois.acceleration-nombre",
        "nature lue sur le signe de a seul": "lois.acceleration-nombre",
        "v₀ oublié": "lois.erreur-cinematique",
        "Mᵢ₋₁Mᵢ₊₁/τ au lieu de /2τ": "lois.duree-un-intervalle",
        "cm non convertis": "lois.cm-non-convertis",
        "Δv sans ÷Δt": "lois.delta-sans-duree",
        "v⃗ perpendiculaire à la trajectoire": "lois.vitesse-scalaire",
        "v⃗ vers le centre de la courbure": "lois.vitesse-scalaire",
        "produit a·v mal lu": "lois.acceleration-nombre",
      },
    },
    "newton-freinet": {
      capacites: ["pc-pc 1.4.1.3", "pc-sm 1.4.1.3", "pc-svt 1.4.1.3", "pc-pc 1.4.1.4", "pc-sm 1.4.1.4", "pc-svt 1.4.1.4", "pc-pc 1.4.1.10", "pc-sm 1.4.1.10", "pc-svt 1.4.1.10"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "v/ρ au lieu de v²/ρ": "lois.acceleration-nombre",
        "v²·ρ au lieu de v²/ρ": "lois.acceleration-nombre",
        "a_T + a_N au lieu de √(a_T² + a_N²)": "lois.acceleration-nombre",
        "a⃗ vers l’extérieur": "aucune",
        "a⃗ nulle à vitesse constante": "lois.acceleration-nombre",
        "dimension de a_N confondue": "aucune",
      },
    },
    "newton-lois": {
      capacites: ["pc-pc 1.4.1.5", "pc-sm 1.4.1.5", "pc-svt 1.4.1.5", "pc-pc 1.4.1.6", "pc-sm 1.4.1.6", "pc-svt 1.4.1.6", "pc-pc 1.4.1.7", "pc-sm 1.4.1.7", "pc-svt 1.4.1.7", "pc-pc 1.4.1.9", "pc-sm 1.4.1.9", "pc-svt 1.4.1.9", "pc-pc 1.4.1.10", "pc-sm 1.4.1.10", "pc-svt 1.4.1.10"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "référentiel accéléré pris pour galiléen": "lois.referentiel-galileen",
        "a = F·m": "lois.resultante-mal-composee",
        "dimension confondue": "aucune",
        "forces réciproques inégales": "lois.reciproques-inegales",
        "forces réciproques de même sens": "lois.reciproques-inegales",
        "sans frottement, il accélère": "lois.frottement-absent-accelere",
        "l’élan s’épuise": "lois.mouvement-entretenu",
        "paire confondue avec un équilibre": "lois.paire-meme-corps",
        "réciproque cherchée dans une autre interaction": "lois.reciproque-autre-interaction",
        "mouvement absolu": "lois.mouvement-absolu",
        "le mouvement a besoin d’une force": "lois.mouvement-entretenu",
      },
    },
    "newton-horizontal": {
      capacites: ["pc-pc 1.4.1.8", "pc-sm 1.4.1.8", "pc-svt 1.4.1.8", "pc-pc 1.4.2.10", "pc-sm 1.4.2.10", "pc-svt 1.4.2.6", "pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "(F + f)/m : frottement ajouté": "lois.frottement-mal-traite",
        "division par m·g": "lois.resultante-mal-composee",
        "frottement oublié": "lois.frottement-mal-traite",
        "R_N = F (force horizontale projetée sur Oy)": "lois.force-verticale-horizontale",
        "R = R_N": "lois.frottement-mal-traite",
        "R = R_N + f": "lois.resultante-mal-composee",
        "a = 0 après la coupure": "lois.sans-force-plus-d-acceleration",
        "v_C − v_B au lieu des carrés": "lois.erreur-cinematique",
      },
    },
    "newton-incline": {
      capacites: ["pc-pc 1.4.1.8", "pc-sm 1.4.1.8", "pc-svt 1.4.1.8", "pc-pc 1.4.2.10", "pc-sm 1.4.2.10", "pc-svt 1.4.2.6", "pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "cos au lieu de sin": "lois.projection-plan",
        "signe de P_x sur un axe montant": "lois.projection-plan",
        "R_N = m·g": "lois.normale-egale-poids",
        "R = R_N + f": "lois.resultante-mal-composee",
        "½ oublié": "lois.erreur-cinematique",
        "t² pris pour t": "lois.t2-pour-t",
        "frottement ajouté": "lois.frottement-mal-traite",
      },
    },
    "newton-graphe": {
      capacites: ["pc-pc 1.4.1.6", "pc-sm 1.4.1.6", "pc-svt 1.4.1.6", "pc-pc 1.4.1.8", "pc-sm 1.4.1.8", "pc-svt 1.4.1.8", "pc-pc 1.4.2.10", "pc-sm 1.4.2.10", "pc-svt 1.4.2.6", "pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.3", "pc-pc 1.4.2.8", "pc-sm 1.4.2.8", "pc-svt 1.4.2.4"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "v₂/t₂ par l’origine": "lois.pente-mal-lue",
        "signe de a dans f": "lois.frottement-mal-traite",
        "m·a pris pour f": "lois.bilan-incorrect",
        "accélération oubliée": "lois.bilan-incorrect",
        "Δv sans ÷Δt": "lois.delta-sans-duree",
        "pente de x(t²) prise pour a": "lois.pente-mal-lue",
        "pente divisée par 2": "lois.pente-mal-lue",
        "signe de P_x": "lois.projection-plan",
        "P et f oubliés": "lois.bilan-incorrect",
        "F et m changés ensemble": "aucune",
        "mauvaise grandeur variée": "aucune",
      },
    },
    "newton-probleme": {
      capacites: ["pc-pc 1.4.1.8", "pc-sm 1.4.1.8", "pc-svt 1.4.1.8", "pc-pc 1.4.1.10", "pc-sm 1.4.1.10", "pc-svt 1.4.1.10", "pc-pc 1.4.2.10", "pc-sm 1.4.2.10", "pc-svt 1.4.2.6", "pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.3", "pc-pc 1.4.2.8", "pc-sm 1.4.2.8", "pc-svt 1.4.2.4"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "signe de P_x sur un axe descendant": "lois.projection-plan",
        "cos au lieu de sin": "lois.projection-plan",
        "pente doublée": "lois.pente-mal-lue",
        "F = m·a : composante du poids oubliée": "lois.bilan-incorrect",
        "poids ajouté au lieu d’être retranché": "lois.projection-plan",
        "composante du poids prise pour F": "lois.bilan-incorrect",
        "x = a·t²": "lois.erreur-cinematique",
        "t_B = 2·AB/a": "lois.erreur-cinematique",
      },
    },
  },
};
