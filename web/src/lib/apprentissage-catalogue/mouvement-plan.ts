/**
 * Catalogue d'apprentissage de la leçon `mouvement-plan` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/mouvement-plan-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/mouvement-plan.js` (les libellés `erreur`,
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

const A11 = ["pc-pc 1.4.2.11", "pc-sm 1.4.2.11", "pc-svt 1.4.2.7"];
const A12 = ["pc-pc 1.4.2.12", "pc-sm 1.4.2.12", "pc-svt 1.4.2.8"];
const A7 = ["pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.3"];
const A8 = ["pc-pc 1.4.2.8", "pc-sm 1.4.2.8", "pc-svt 1.4.2.4"];
const A1112 = ["pc-pc 1.4.2.11", "pc-sm 1.4.2.11", "pc-svt 1.4.2.7", "pc-pc 1.4.2.12", "pc-sm 1.4.2.12", "pc-svt 1.4.2.8"];
const A128 = ["pc-pc 1.4.2.12", "pc-sm 1.4.2.12", "pc-svt 1.4.2.8", "pc-pc 1.4.2.8", "pc-sm 1.4.2.8", "pc-svt 1.4.2.4"];
const A117 = ["pc-pc 1.4.2.11", "pc-sm 1.4.2.11", "pc-svt 1.4.2.7", "pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.3"];

export const MOUVEMENT_PLAN: CatalogueLecon = {
  lecon: "mouvement-plan",
  matiere: "physique",
  signature:
    "ensemble-pari,galere,sav-test,dv-pari,chute-libre,ombre-x,ombre-y,sommet-pari,symetrie-pari,vitesse-xy,horaires,graphes,eliminer,rappel,fleche,portee,angle-pari,tir,origine,impact,retour,bac,bac-ed,bac-a,bac-b,bac2-ed,bac2-a,bac2-b,bac-redige,q1,q2,q3,q4,fin",
  questions: {
    "ensemble-pari": { capacites: [], juste: null, options: [{ t: "la balle lâchée", e: "aucune" }, { t: "les deux en même temps", e: "aucune" }, { t: "la balle lancée", e: "aucune" }] },
    galere: { capacites: [], juste: null, options: [{ t: "un peu derrière le mât", e: "aucune" }, { t: "au pied du mât", e: "aucune" }, { t: "loin derrière le mât", e: "aucune" }] },
    "sav-test": { capacites: A11, juste: 0, options: [{ t: "17,3 m·s⁻¹", e: "aucune" }, { t: "10 m·s⁻¹", e: "mvp.signe-projection" }, { t: "20 m·s⁻¹", e: "mvp.v0-non-projetee" }] },
    "dv-pari": { capacites: [], juste: null, options: [{ t: "vertical, vers le bas", e: "aucune" }, { t: "tangent à la trajectoire", e: "aucune" }, { t: "perpendiculaire à la trajectoire", e: "aucune" }] },
    "chute-libre": { capacites: A12, juste: 0, options: [{ t: "la même", e: "aucune" }, { t: "dix fois plus grande", e: "mvp.masse-chute-libre" }, { t: "dix fois plus petite", e: "mvp.masse-chute-libre" }] },
    "ombre-x": { capacites: [], juste: null, options: [{ t: "diminuent", e: "aucune" }, { t: "restent égaux", e: "aucune" }, { t: "augmentent", e: "aucune" }] },
    "ombre-y": { capacites: [], juste: null, options: [{ t: "diminuent", e: "aucune" }, { t: "restent égaux", e: "aucune" }, { t: "augmentent", e: "aucune" }] },
    "sommet-pari": { capacites: [], juste: null, options: [{ t: "nulle", e: "aucune" }, { t: "horizontale, non nulle", e: "aucune" }, { t: "verticale, non nulle", e: "aucune" }] },
    "symetrie-pari": { capacites: [], juste: null, options: [{ t: "moins que la montée", e: "aucune" }, { t: "autant que la montée", e: "aucune" }, { t: "plus que la montée", e: "aucune" }] },
    "vitesse-xy": { capacites: A1112, juste: 0, options: [{ t: "dvx/dt = 0 ; dvy/dt = −g", e: "aucune" }, { t: "dvx/dt = −g ; dvy/dt = −g", e: "mvp.poids-horizontale" }, { t: "dvx/dt = 0 ; dvy/dt = g", e: "mvp.signe-projection" }] },
    horaires: { capacites: A7, juste: 0, options: [{ t: "−½·g·t² + v0·sin α·t", e: "aucune" }, { t: "−g·t² + v0·sin α·t", e: "mvp.erreur-cinematique" }, { t: "−½·g·t² + v0·cos α·t", e: "mvp.signe-projection" }] },
    graphes: { capacites: A8, juste: 0, options: [{ t: "15 m·s⁻¹", e: "aucune" }, { t: "21 m·s⁻¹", e: "mvp.vitesse-composee" }, { t: "12 m·s⁻¹", e: "mvp.vy0-pris-pour-v0" }] },
    eliminer: { capacites: A12, juste: 0, options: [{ t: "y = −g·x²/(2·v0²·cos²α) + x·tan", e: "aucune" }, { t: "y = −g·x²/(v0²·cos²α) + x·tan α", e: "mvp.equation-trajectoire" }, { t: "y = −g·x²/(2·v0²) + x·tan α", e: "mvp.equation-trajectoire" }] },
    rappel: { capacites: A11, juste: 0, options: [{ t: "égale à g⃗", e: "aucune" }, { t: "nulle", e: "mvp.acceleration-nulle-sommet" }, { t: "horizontale", e: "mvp.accel-sens-vitesse" }] },
    fleche: { capacites: A7, juste: 0, options: [{ t: "vy² − (v0·sin α)² = −2·g·y", e: "aucune" }, { t: "vy² − (v0·sin α)² = −g·y", e: "mvp.erreur-cinematique" }, { t: "vy² − (v0·sin α)² = +2·g·y", e: "mvp.signe-projection" }] },
    portee: { capacites: A12, juste: 0, options: [{ t: "8,7 m", e: "aucune" }, { t: "4,3 m", e: "mvp.portee-fleche-angle" }, { t: "17 m", e: "mvp.v0-non-projetee" }] },
    "angle-pari": { capacites: [], juste: null, options: [{ t: "plus grande", e: "aucune" }, { t: "la même", e: "aucune" }, { t: "plus petite", e: "aucune" }] },
    origine: { capacites: A12, juste: 0, options: [{ t: "−½·g·t² + v0·sin α·t + h", e: "aucune" }, { t: "−½·g·t² + v0·sin α·t", e: "mvp.origine-sol-h" }, { t: "−½·g·t² + v0·sin α·t − h", e: "mvp.origine-sol-h" }] },
    impact: { capacites: A12, juste: 0, options: [{ t: "2,11 s", e: "aucune" }, { t: "1,73 s", e: "mvp.origine-sol-h" }, { t: "0,89 s", e: "mvp.chute-sans-vitesse" }] },
    bac: { capacites: A12, juste: 0, options: [{ t: "définir système et référentiel", e: "aucune" }, { t: "projeter V⃗C sur les axes", e: "mvp.copie-sauter-loi" }, { t: "dériver les expressions données", e: "mvp.copie-sauter-loi" }] },
    "bac-a": { capacites: A12, juste: 0, options: [{ t: "23,5 m", e: "aucune" }, { t: "11,8 m", e: "mvp.portee-fleche-angle" }, { t: "1,9 m", e: "mvp.portee-fleche-angle" }] },
    "bac-b": { capacites: A12, juste: 0, options: [{ t: "22,6 m·s⁻¹", e: "aucune" }, { t: "25,5 m·s⁻¹", e: "mvp.portee-fleche-angle" }, { t: "31,2 m·s⁻¹", e: "mvp.equation-trajectoire" }] },
    "bac2-ed": { capacites: A12, juste: 0, options: [{ t: "−½·g·t² + V₀·sin α·t + h", e: "aucune" }, { t: "−½·g·t² + V₀·sin α·t", e: "mvp.origine-sol-h" }, { t: "−½·g·t² + V₀·cos α·t + h", e: "mvp.signe-projection" }] },
    "bac2-a": { capacites: A12, juste: 0, options: [{ t: "3,96 m", e: "aucune" }, { t: "4,21 m", e: "mvp.equation-trajectoire" }, { t: "9,19 m", e: "mvp.equation-trajectoire" }] },
    "bac2-b": { capacites: A12, juste: 0, options: [{ t: "xs = V₀·cos α·ts ≈ 21,5 m", e: "aucune" }, { t: "xs = V₀·ts ≈ 22,6 m", e: "mvp.v0-non-projetee" }, { t: "xs = V₀·sin α·ts ≈ 7,0 m", e: "mvp.signe-projection" }] },
    q1: { capacites: A12, juste: 0, options: [{ t: "le signe : il faut ay = −g", e: "aucune" }, { t: "la projection : il faut v0·cos α", e: "mvp.signe-projection" }, { t: "aucune : ay vaut g sur tout axe", e: "mvp.signe-projection" }] },
    q2: { capacites: A11, juste: 0, options: [{ t: "seule vy est nulle : v = v0·cos", e: "aucune" }, { t: "seule vx est nulle : v = v0·sin", e: "mvp.vx-varie" }, { t: "aucune : au sommet, la balle s’a", e: "mvp.vitesse-nulle-sommet" }] },
    q3: { capacites: A12, juste: 0, options: [{ t: "la portée varie comme v0² : elle", e: "aucune" }, { t: "la portée dépend de α seul : ell", e: "mvp.portee-fleche-angle" }, { t: "aucune : la portée suit v0", e: "mvp.portee-fleche-angle" }] },
    q4: { capacites: A12, juste: 0, options: [{ t: "le + h manque : au départ, y doi", e: "aucune" }, { t: "le cos² est en trop : il faut x²", e: "mvp.equation-trajectoire" }, { t: "aucune : h ne compte qu’au dépar", e: "mvp.origine-sol-h" }] },
  },
  gabarits: {
    "tir-composantes": {
      capacites: ["pc-pc 1.4.2.11", "pc-sm 1.4.2.11", "pc-pc 1.4.2.12", "pc-sm 1.4.2.12", "pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.7", "pc-svt 1.4.2.8", "pc-svt 1.4.2.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "sin et cos permutés": "mvp.signe-projection",
        "v₀ non projetée": "mvp.v0-non-projetee",
        "signe de g sur un axe montant": "mvp.signe-projection",
        "poids oublié sur l’axe vertical": "mvp.erreur-cinematique",
        "v_x qui diminue": "mvp.vx-varie",
        "poids sur l’horizontale": "mvp.poids-horizontale",
        "a⃗ dans le sens de la vitesse": "mvp.accel-sens-vitesse",
        "a⃗ nulle au sommet": "mvp.acceleration-nulle-sommet",
        "a⃗ perpendiculaire à la trajectoire": "mvp.accel-sens-vitesse",
      },
    },
    "tir-horaires-trajectoire": {
      capacites: ["pc-pc 1.4.2.12", "pc-sm 1.4.2.12", "pc-svt 1.4.2.8"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "½ oublié": "mvp.equation-trajectoire",
        "cos² oublié": "mvp.equation-trajectoire",
        "signe du terme en x²": "mvp.equation-trajectoire",
        "h oublié ou soustrait": "mvp.origine-sol-h",
        "tan α remplacé par sin α": "mvp.signe-projection",
        "point non vérifié par le calcul": "aucune",
      },
    },
    "tir-fleche-portee": {
      capacites: ["pc-pc 1.4.2.12", "pc-sm 1.4.2.12", "pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.8", "pc-svt 1.4.2.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "v₀²/g pour la flèche": "mvp.erreur-cinematique",
        "v₀² sans sin²": "mvp.signe-projection",
        "durée de vol prise pour t_S": "mvp.descente-courte",
        "portée prise pour x_S": "mvp.portee-fleche-angle",
        "sin 2α oublié": "mvp.equation-trajectoire",
        "portée multipliée par k": "mvp.portee-fleche-angle",
        "même flèche à angles complémentaires": "mvp.portee-fleche-angle",
        "angle optimal le plus grand": "mvp.portee-fleche-angle",
        "angle optimal le plus petit": "mvp.portee-fleche-angle",
      },
    },
    "tir-graphes": {
      capacites: ["pc-pc 1.4.2.11", "pc-sm 1.4.2.11", "pc-pc 1.4.2.8", "pc-sm 1.4.2.8", "pc-pc 1.4.2.12", "pc-sm 1.4.2.12", "pc-svt 1.4.2.7", "pc-svt 1.4.2.4", "pc-svt 1.4.2.8"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "v_y(0) pris pour v₀": "mvp.vy0-pris-pour-v0",
        "g lue avec son signe": "mvp.signe-projection",
        "α = arctan(v_0x/v_0y)": "mvp.signe-projection",
        "v₀ = v_0x + v_0y": "mvp.vitesse-composee",
        "vitesse sans sa coordonnée verticale": "mvp.vitesse-composee",
        "vitesse sans sa coordonnée horizontale": "mvp.vitesse-composee",
        "la masse change la trajectoire": "mvp.masse-chute-libre",
        "deux facteurs changés ensemble": "aucune",
        "sin α au lieu de sin 2α": "mvp.portee-fleche-angle",
        "portée proportionnelle à l’angle": "mvp.portee-fleche-angle",
        "cm non convertis": "inattention",
        "Δt = 2τ au lieu de τ": "inattention",
        "Δt = τ au lieu de 2τ": "inattention",
        "τ au lieu de τ²": "inattention",
      },
    },
    "tir-obstacle": {
      capacites: ["pc-pc 1.4.2.12", "pc-sm 1.4.2.12", "pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.8", "pc-svt 1.4.2.3"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "V₀ proportionnelle à la portée": "mvp.portee-fleche-angle",
        "durée de vol prise pour t_S": "mvp.descente-courte",
        "x = V₀·t : V₀ non projetée": "mvp.v0-non-projetee",
        "√(2h/g) : vitesse de départ oubliée": "mvp.chute-sans-vitesse",
        "racine négative gardée": "inattention",
        "comparaison de x_s à la zone mal faite": "inattention",
        "sin 2α oublié": "mvp.equation-trajectoire",
        "h oublié ou soustrait": "mvp.origine-sol-h",
        "cos² oublié": "mvp.equation-trajectoire",
        "signe du terme en x²": "mvp.equation-trajectoire",
        "tan α remplacé par sin α": "mvp.signe-projection",
        "comparaison de y(D) à H_f mal faite": "inattention",
      },
    },
    "tir-impact": {
      capacites: ["pc-pc 1.4.2.12", "pc-sm 1.4.2.12", "pc-svt 1.4.2.8"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "signe de y au point d’arrivée": "mvp.signe-projection",
        "cos² oublié": "mvp.equation-trajectoire",
        "signe de g sur un axe montant": "mvp.signe-projection",
        "vitesse sans sa coordonnée horizontale": "mvp.vitesse-composee",
        "composantes de la vitesse additionnées": "mvp.vitesse-composee",
        "instant d’impact pris au sommet": "mvp.descente-courte",
        "tan β remplacé par sin β": "mvp.signe-projection",
        "facteur 2 oublié": "mvp.equation-trajectoire",
        "distance le long de la pente prise pour x_E": "mvp.distance-pente",
      },
    },
    "tir-idees": {
      capacites: ["pc-pc 1.4.2.11", "pc-sm 1.4.2.11", "pc-pc 1.4.2.12", "pc-sm 1.4.2.12", "pc-svt 1.4.2.7", "pc-svt 1.4.2.8"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "plus de vitesse, plus vite au sol": "mvp.vitesse-soutient",
        "la vitesse horizontale soutient la balle": "mvp.vitesse-soutient",
        "mouvement non plan": "aucune",
        "mouvement pris pour vertical": "aucune",
        "descente plus courte que la montée": "mvp.descente-courte",
        "descente plus longue que la montée": "mvp.descente-longue",
        "la masse change la trajectoire": "mvp.masse-chute-libre",
        "chute libre confondue avec chute verticale": "aucune",
        "l’élan du navire s’use en tombant": "mvp.mouvement-entretenu",
        "la pierre est poussée vers l’avant": "mvp.vitesse-soutient",
        "vitesse nulle au sommet": "mvp.vitesse-nulle-sommet",
        "vitesse verticale au sommet": "mvp.vitesse-nulle-sommet",
        "a⃗ nulle au sommet": "mvp.acceleration-nulle-sommet",
        "a⃗ dans le sens de la vitesse": "mvp.accel-sens-vitesse",
        "portée proportionnelle à l’angle": "mvp.portee-fleche-angle",
        "angle optimal le plus petit": "mvp.portee-fleche-angle",
      },
    },
  },
};
