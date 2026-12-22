/**
 * Catalogue d'apprentissage de la leçon `cinetique` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/cinetique-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/cinetique.js` (les libellés `erreur`,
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

const C_REDOX = ["pc-pc 2.1.1.1", "pc-sm 2.1.1.1", "pc-svt 2.1.1.1"];
const C_FACT = ["pc-pc 2.1.1.2", "pc-sm 2.1.1.2", "pc-svt 2.1.1.2", "pc-pc 2.1.2.6", "pc-sm 2.1.2.6", "pc-svt 2.1.2.7"];
const C_DEUXV = ["pc-pc 2.1.1.2", "pc-sm 2.1.1.2", "pc-svt 2.1.1.2"];
const C_TREMPE = ["pc-pc 2.1.2.1", "pc-sm 2.1.2.1", "pc-svt 2.1.2.1"];
const C_TABLEAU = ["pc-pc 2.1.2.4", "pc-sm 2.1.2.4", "pc-svt 2.1.2.4"];
const C_EQUIV = ["pc-pc 2.1.2.1", "pc-sm 2.1.2.1", "pc-svt 2.1.2.1", "pc-pc 2.1.2.2", "pc-sm 2.1.2.2", "pc-svt 2.1.2.2"];
const C_DOSAGE = ["pc-pc 2.1.2.2", "pc-sm 2.1.2.2", "pc-svt 2.1.2.2"];
const C_VDEF = ["pc-pc 2.1.2.5", "pc-sm 2.1.2.5", "pc-svt 2.1.2.5"];
const C_TANG = ["pc-pc 2.1.2.8", "pc-sm 2.1.2.8", "pc-svt 2.1.2.9"];
const C_VT = ["pc-pc 2.1.2.5", "pc-sm 2.1.2.5", "pc-svt 2.1.2.5", "pc-pc 2.1.2.8", "pc-sm 2.1.2.8", "pc-svt 2.1.2.9"];
const C_RALENTIT = ["pc-pc 2.1.2.7", "pc-sm 2.1.2.7", "pc-svt 2.1.2.8"];
const C_DEMI = ["pc-pc 2.1.2.9", "pc-sm 2.1.2.9", "pc-svt 2.1.2.10", "pc-pc 2.1.2.10", "pc-sm 2.1.2.10", "pc-svt 2.1.2.11"];
const C_DEMIN = ["pc-pc 2.1.2.3", "pc-sm 2.1.2.3", "pc-svt 2.1.2.3", "pc-pc 2.1.2.10", "pc-sm 2.1.2.10", "pc-svt 2.1.2.11"];
const C_CHAUD = ["pc-pc 2.1.2.6", "pc-sm 2.1.2.6", "pc-svt 2.1.2.7", "pc-pc 2.1.2.10", "pc-sm 2.1.2.10", "pc-svt 2.1.2.11"];
const C_CHOCS = ["pc-pc 2.1.2.11", "pc-sm 2.1.2.11"];
const C_METHODE = ["pc-pc 2.1.2.3", "pc-sm 2.1.2.3"];
const C_SIGMA = ["pc-pc 2.1.2.3", "pc-sm 2.1.2.3", "pc-pc 2.1.2.10", "pc-sm 2.1.2.10"];
const C_LIRE = ["pc-pc 2.1.2.10", "pc-sm 2.1.2.10", "pc-svt 2.1.2.11"];
const C_VF = ["pc-pc 2.1.1.2", "pc-sm 2.1.1.2", "pc-svt 2.1.1.2"];
const C_DEF = ["pc-pc 2.1.2.9", "pc-sm 2.1.2.9", "pc-svt 2.1.2.10"];

export const CINETIQUE: CatalogueLecon = {
  lecon: "cinetique",
  matiere: "physique",
  signature:
    "sav-test,horloge,demi-h2o2,bilan,deux-vitesses,facteurs,exces-pari,chocs,chocs-chaud,trempe,tableau,equivalence,points,rappel,v-def,tangente-0,tangente-t1,ralentit,demi,demi-n,chaud-pari,chaud-demi,methode,sigma,retour-horloge,bac,bac-vf,bac-demi,bac-v,bac-2a,bac-2b,bac-2c,q1,q2,fin",
  questions: {
    "sav-test": { capacites: C_REDOX, juste: 0, options: [{ t: "I₂ + 2e⁻ ⇄ 2I⁻", e: "aucune" }, { t: "I₂ + e⁻ ⇄ 2I⁻", e: "cin.electrons-non-egalises" }, { t: "I₂ ⇄ 2I⁻ + 2e⁻", e: "cin.electrons-cote" }] },
    horloge: { capacites: [], juste: null, options: [{ t: "la même", e: "aucune" }, { t: "plus longue", e: "aucune" }, { t: "plus courte", e: "aucune" }] },
    "demi-h2o2": { capacites: C_REDOX, juste: 0, options: [{ t: "H₂O₂ + 2H₃O⁺ + 2e⁻ ⇄ 4H₂O", e: "aucune" }, { t: "H₂O₂ + 2H₃O⁺ + 2e⁻ ⇄ 2H₂O", e: "cin.h3o-oublie" }, { t: "H₂O₂ + 2H₃O⁺ ⇄ 4H₂O + 2e⁻", e: "cin.electrons-cote" }] },
    bilan: { capacites: C_REDOX, juste: 0, options: [{ t: "2I⁻ → I₂ + 2e⁻", e: "aucune" }, { t: "I₂ + 2e⁻ → 2I⁻", e: "cin.roles-inverses" }, { t: "2I⁻ + 2e⁻ → I₂", e: "cin.electrons-cote" }] },
    "deux-vitesses": { capacites: C_DEUXV, juste: 0, options: [{ t: "elle paraît achevée dès le mélan", e: "aucune" }, { t: "on peut suivre son évolution pen", e: "cin.critere-temps-inverse" }, { t: "ce n’est pas une oxydoréduction", e: "cin.famille-fixe-vitesse" }] },
    facteurs: { capacites: C_FACT, juste: 0, options: [{ t: "B et C", e: "aucune" }, { t: "A et C", e: "cin.variable-non-isolee" }, { t: "A et B", e: "cin.facteur-confondu" }] },
    "exces-pari": { capacites: [], juste: null, options: [{ t: "au même instant que dans A", e: "aucune" }, { t: "plus tôt que dans A", e: "aucune" }, { t: "plus tard que dans A", e: "aucune" }] },
    chocs: { capacites: [], juste: null, options: [{ t: "aussi nombreux", e: "aucune" }, { t: "plus nombreux", e: "aucune" }, { t: "moins nombreux", e: "aucune" }] },
    "chocs-chaud": { capacites: C_CHOCS, juste: 0, options: [{ t: "plus de chocs, la même part effi", e: "aucune" }, { t: "autant de chocs, une plus grande", e: "cin.temperature-concentration-confondues" }, { t: "plus de chocs, une plus grande p", e: "cin.temperature-concentration-confondues" }] },
    trempe: { capacites: C_TREMPE, juste: 0, options: [{ t: "pour ralentir la réaction pendan", e: "aucune" }, { t: "pour détruire l’eau oxygénée enc", e: "cin.froid-detruit" }, { t: "pour arrêter la réaction de faço", e: "cin.lente-arretee" }] },
    tableau: { capacites: C_TABLEAU, juste: 0, options: [{ t: "x = 1·n(I₂)", e: "aucune" }, { t: "x = n(I₂)/2", e: "cin.coefficient-oublie" }, { t: "x = 2·n(I₂)", e: "cin.coefficient-oublie" }] },
    equivalence: { capacites: C_EQUIV, juste: 0, options: [{ t: "3,3 × 10−5 mol", e: "aucune" }, { t: "6,6 × 10−5 mol", e: "cin.demi-thiosulfate-oublie" }, { t: "1,3 × 10−4 mol", e: "cin.demi-thiosulfate-inverse" }] },
    points: { capacites: [], juste: null, options: [{ t: "sur le prolongement", e: "aucune" }, { t: "sous le prolongement", e: "aucune" }, { t: "au-dessus du prolongement", e: "aucune" }] },
    rappel: { capacites: C_DOSAGE, juste: 0, options: [{ t: "plus rapide que la réaction suiv", e: "aucune" }, { t: "aussi lente que la réaction suiv", e: "cin.dosage-reaction-lente" }, { t: "plus lente que la réaction suivi", e: "cin.dosage-reaction-lente" }] },
    "v-def": { capacites: C_VDEF, juste: 0, options: [{ t: "est la même", e: "aucune" }, { t: "est deux fois plus grande", e: "cin.vitesse-sans-volume" }, { t: "est deux fois plus petite", e: "inattention" }] },
    "tangente-0": { capacites: C_TANG, juste: 0, options: [{ t: "la pente de la tangente en t = 0", e: "aucune" }, { t: "l’ordonnée x en t = 0, divisée p", e: "cin.vitesse-hauteur" }, { t: "la pente de la droite de 0 à 40", e: "cin.vitesse-moyenne" }] },
    "tangente-t1": { capacites: C_TANG, juste: 0, options: [{ t: "0,37 mmol·L⁻¹·min⁻¹", e: "aucune" }, { t: "7,4 × 10−2 mmol·L⁻¹·min⁻¹", e: "cin.vitesse-sans-volume" }, { t: "0,63 mmol·L⁻¹·min⁻¹", e: "cin.vitesse-moyenne" }] },
    ralentit: { capacites: C_RALENTIT, juste: 0, options: [{ t: "l’eau oxygénée s’épuise", e: "aucune" }, { t: "le diiode formé gêne la réaction", e: "cin.ralentissement-cause" }, { t: "le mélange se refroidit en réagi", e: "cin.ralentissement-cause" }] },
    demi: { capacites: C_DEMI, juste: 0, options: [{ t: "7 min", e: "aucune" }, { t: "14 min", e: "cin.demi-moitie-axe" }, { t: "20 min", e: "cin.demi-moitie-duree" }] },
    "demi-n": { capacites: C_DEMIN, juste: 0, options: [{ t: "38 mmol", e: "aucune" }, { t: "20 mmol", e: "cin.demi-n0" }, { t: "39 mmol", e: "cin.coefficient-oublie" }] },
    "chaud-pari": { capacites: [], juste: null, options: [{ t: "plus haut", e: "aucune" }, { t: "à la même hauteur", e: "aucune" }, { t: "plus bas", e: "aucune" }] },
    "chaud-demi": { capacites: C_CHAUD, juste: 0, options: [{ t: "environ 2 min", e: "aucune" }, { t: "environ 7 min", e: "cin.facteur-sans-effet" }, { t: "environ 21 min", e: "cin.facteur-mauvais-sens" }] },
    methode: { capacites: C_METHODE, juste: 0, options: [{ t: "la conductance du mélange", e: "aucune" }, { t: "le volume de gaz dégagé", e: "cin.methode-inadaptee" }, { t: "la pression dans le récipient", e: "cin.methode-inadaptee" }] },
    sigma: { capacites: C_SIGMA, juste: 0, options: [{ t: "1,78 mS", e: "aucune" }, { t: "1,25 mS", e: "cin.g0-sur-2" }, { t: "1,06 mS", e: "cin.xf-non-divise" }] },
    bac: { capacites: C_LIRE, juste: 0, options: [{ t: "lire xf sur le palier", e: "aucune" }, { t: "lire x au point marqué de (T)", e: "cin.point-tangence" }, { t: "relever le milieu de l’axe des t", e: "cin.demi-moitie-duree" }] },
    "bac-vf": { capacites: C_VF, juste: 0, options: [{ t: "x ralentit : à 2 t1/2, il n’a pa", e: "aucune" }, { t: "x vaut xf/2 à t1/2 : il vaut don", e: "cin.deux-demi-termine" }, { t: "la seconde moitié de x dure t1/2", e: "cin.deux-demi-termine" }] },
    "bac-demi": { capacites: C_LIRE, juste: 1, options: [{ t: "6 h", e: "cin.echelle-carreau" }, { t: "24 h", e: "aucune" }, { t: "120 h", e: "cin.demi-moitie-duree" }] },
    "bac-v": { capacites: C_VT, juste: 0, options: [{ t: "1,3 × 10−2 mmol.L⁻¹.h⁻¹", e: "aucune" }, { t: "2,5 × 10−3 mmol.L⁻¹.h⁻¹", e: "cin.vitesse-sans-volume" }, { t: "3,4 × 10−2 mmol.L⁻¹.h⁻¹", e: "cin.vitesse-moyenne" }] },
    "bac-2a": { capacites: C_TABLEAU, juste: 0, options: [{ t: "1,0 × 10−3 mol", e: "aucune" }, { t: "1,0 × 10−2 mol", e: "cin.concentration-quantite" }, { t: "2,0 × 10−3 mol", e: "cin.coefficient-oublie" }] },
    "bac-2b": { capacites: C_DEF, juste: 0, options: [{ t: "la durée au bout de laquelle x a", e: "aucune" }, { t: "la durée totale de la transforma", e: "cin.demi-moitie-duree" }, { t: "la durée où chaque réactif est d", e: "cin.demi-demivie" }] },
    "bac-2c": { capacites: C_SIGMA, juste: 0, options: [{ t: "0,17 S.m⁻¹", e: "aucune" }, { t: "0,125 S.m⁻¹", e: "cin.g0-sur-2" }, { t: "0,08 S.m⁻¹", e: "cin.variation-seule" }] },
    q1: { capacites: C_DEF, juste: 0, options: [{ t: "t1/2 se lit à xf/2, pas à la moi", e: "aucune" }, { t: "aucune erreur : t1/2 est la moit", e: "cin.demi-moitie-duree" }, { t: "t1/2 se lit quand chaque réactif", e: "cin.demi-demivie" }] },
    q2: { capacites: C_VDEF, juste: 0, options: [{ t: "il manque la division par V", e: "aucune" }, { t: "il fallait prendre x(20 min), pa", e: "cin.vitesse-hauteur" }, { t: "aucune erreur : v est la pente d", e: "cin.vitesse-sans-volume" }] },
  },
  gabarits: {
    "cin-redox": {
      capacites: ["pc-pc 2.1.1.1", "pc-sm 2.1.1.1", "pc-svt 2.1.1.1"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "H₃O⁺ oublié": "cin.h3o-oublie",
        "électrons non égalisés": "cin.electrons-non-egalises",
        "électrons du mauvais côté": "cin.electrons-cote",
        "électrons non annulés": "cin.electrons-non-annules",
        "rôles inversés": "cin.roles-inverses",
        "coefficient stœchiométrique oublié": "cin.coefficient-oublie",
      },
    },
    "cin-facteurs": {
      capacites: ["pc-pc 2.1.1.2", "pc-sm 2.1.1.2", "pc-svt 2.1.1.2", "pc-pc 2.1.2.6", "pc-sm 2.1.2.6", "pc-svt 2.1.2.7", "pc-svt 2.1.2.6", "pc-svt 2.1.2.12"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "variable non isolée": "cin.variable-non-isolee",
        "facteur confondu": "cin.facteur-confondu",
        "x_max d’une transformation totale changé par la température": "cin.xmax-temperature",
        "facteur actionné dans le mauvais sens": "cin.facteur-mauvais-sens",
        "facteur sans effet": "cin.facteur-sans-effet",
      },
    },
    "cin-suivi": {
      capacites: ["pc-pc 2.1.2.1", "pc-sm 2.1.2.1", "pc-svt 2.1.2.1", "pc-pc 2.1.2.2", "pc-sm 2.1.2.2", "pc-svt 2.1.2.2", "pc-pc 2.1.2.4", "pc-sm 2.1.2.4", "pc-svt 2.1.2.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "le froid détruit les réactifs": "cin.froid-detruit",
        "lente prise pour arrêtée": "cin.lente-arretee",
        "½ du thiosulfate oublié": "cin.demi-thiosulfate-oublie",
        "½ du thiosulfate inversé": "cin.demi-thiosulfate-inverse",
        "volumes en mL non convertis": "cin.unites-volume",
        "rapport $V/V_p$ oublié ou inversé": "cin.rapport-v-vp",
      },
    },
    "cin-vitesse": {
      capacites: ["pc-pc 2.1.2.5", "pc-sm 2.1.2.5", "pc-svt 2.1.2.5", "pc-pc 2.1.2.7", "pc-sm 2.1.2.7", "pc-svt 2.1.2.8", "pc-pc 2.1.2.8", "pc-sm 2.1.2.8", "pc-svt 2.1.2.9"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "1/V oublié": "cin.vitesse-sans-volume",
        "vitesse moyenne prise pour la vitesse à t₁": "cin.vitesse-moyenne",
        "v(0) rendue pour v(t₁)": "cin.v0-pour-vt1",
        "min et h confondues": "cin.unites-temps",
        "tangente tracée prise pour la plus pentue": "cin.allure-vitesse",
        "vitesse maximale placée plus tard": "cin.v0-pour-vt1",
        "ralentissement attribué au temps": "cin.ralentissement-cause",
        "ralentissement attribué aux produits": "cin.ralentissement-cause",
      },
    },
    "cin-demi": {
      capacites: ["pc-pc 2.1.2.9", "pc-sm 2.1.2.9", "pc-svt 2.1.2.10", "pc-pc 2.1.2.10", "pc-sm 2.1.2.10", "pc-svt 2.1.2.11"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "moitié de la fenêtre": "cin.demi-moitie-duree",
        "moitié de l’axe vertical": "cin.demi-moitie-axe",
        "avancement à 2 t½ pris pour 50 %": "cin.deux-demi-termine",
        "transformation jugée terminée à 2 t½": "cin.deux-demi-termine",
        "n₀/2 pour un réactif en excès": "cin.demi-n0",
        "coefficient oublié": "cin.coefficient-oublie",
      },
    },
    "cin-grandeur": {
      capacites: ["pc-pc 2.1.2.3", "pc-sm 2.1.2.3", "pc-pc 2.1.2.5", "pc-sm 2.1.2.5", "pc-pc 2.1.2.8", "pc-sm 2.1.2.8", "pc-pc 2.1.2.10", "pc-sm 2.1.2.10"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "σ₀/2 lu à la place de σ(t½)": "cin.g0-sur-2",
        "variation seule prise pour σ": "cin.variation-seule",
        "x_f pris à la place de x_f/2": "cin.xf-non-divise",
        "V₀ oublié": "cin.vitesse-sans-volume",
        "L et m³ confondus": "cin.unites-volume",
        "volume supposé variable": "cin.conductance-nombre-ions",
        "conductance liée au seul nombre d’ions": "cin.conductance-nombre-ions",
      },
    },
    "cin-probleme": {
      capacites: ["pc-pc 2.1.1.2", "pc-sm 2.1.1.2", "pc-svt 2.1.1.2", "pc-pc 2.1.2.5", "pc-sm 2.1.2.5", "pc-svt 2.1.2.5", "pc-pc 2.1.2.6", "pc-sm 2.1.2.6", "pc-svt 2.1.2.7", "pc-pc 2.1.2.8", "pc-sm 2.1.2.8", "pc-svt 2.1.2.9", "pc-pc 2.1.2.10", "pc-sm 2.1.2.10", "pc-svt 2.1.2.11"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "concentration niée comme facteur cinétique": "cin.facteur-sans-effet",
        "température niée comme facteur cinétique": "cin.facteur-sans-effet",
        "transformation jugée terminée à 2 t½": "cin.deux-demi-termine",
        "point marqué de la tangente pris pour un repère": "cin.point-tangence",
        "moitié de la fenêtre": "cin.demi-moitie-duree",
        "t½ lu au double": "cin.echelle-carreau",
        "1/V oublié": "cin.vitesse-sans-volume",
        "vitesse moyenne prise pour la vitesse à t₁": "cin.vitesse-moyenne",
      },
    },
    "cin-chocs": {
      capacites: ["pc-pc 2.1.2.6", "pc-sm 2.1.2.6", "pc-pc 2.1.2.11", "pc-sm 2.1.2.11"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "température et concentration confondues": "cin.temperature-concentration-confondues",
        "tout choc fait réagir": "cin.tout-choc",
        "choc efficace lié au froid": "cin.choc-froid",
        "trop rapides, les entités ne réagiraient plus": "cin.trop-vite",
      },
    },
  },
};
