/**
 * Catalogue d'apprentissage de la leçon `conductivite` (format v3)
 * et de ses 6 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/conductivite-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/conductivite.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-12-26). Aucun de ces fichiers n'est modifié.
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

const S = ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1", "pc-svt 2.2.4.1"];
const G = ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1"];
const T = ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1", "pc-svt 2.2.4.1", "pc-pc 2.2.1.5", "pc-sm 2.2.1.5", "pc-svt 2.2.3.5"];
const K = ["pc-pc 2.2.3.5", "pc-sm 2.2.3.5", "pc-svt 2.2.5.5"];

export const CONDUCTIVITE: CatalogueLecon = {
  lecon: "conductivite",
  matiere: "physique",
  signature:
    "enigme,savoir-unite,savoir-tau,sucre,mouvement,lambda,somme,sigma-litre,cellule,retrouver-c,especes,rappel,remonter,calc-h,calc-tau,calc-ph,calc-pka,bac-ions,bac-conc,bac-g,bac-baisse,monte,bac-exprimer,bac-geste,bac-pka,bac-redige,bac-tau,q1,q2,fin",
  questions: {
    enigme: { capacites: [], juste: null, options: [{ t: "l’eau salée", e: "aucune" }, { t: "l’acide chlorhydrique", e: "aucune" }, { t: "autant l’une que l’autre", e: "aucune" }] },
    sucre: { capacites: [], juste: null, options: [{ t: "mieux qu’avant", e: "aucune" }, { t: "presque comme avant", e: "aucune" }, { t: "beaucoup moins bien", e: "aucune" }] },
    mouvement: { capacites: [], juste: null, options: [{ t: "ils partent en sens opposés", e: "aucune" }, { t: "ils partent dans le même sens", e: "aucune" }, { t: "ils restent, des électrons passe", e: "aucune" }] },
    lambda: { capacites: S, juste: 2, options: [{ t: "l’eau salée (Na⁺, Cl⁻)", e: "cdt.nombre-ions" }, { t: "la soude (Na⁺, HO⁻)", e: "aucune" }, { t: "l’acide chlorhydrique (H₃O⁺, Cl⁻", e: "aucune" }] },
    especes: { capacites: S, juste: 0, options: [{ t: "λ₁[H₃O⁺] + λ₂[CH₃COO⁻]", e: "aucune" }, { t: "λ₁[H₃O⁺] + λ₂ C", e: "cdt.faible-ionise" }, { t: "λ₁[H₃O⁺] + λ₃[CH₃COOH]", e: "cdt.molecules" }] },
    rappel: { capacites: S, juste: 0, options: [{ t: "1,0 × 10−1", e: "aucune" }, { t: "1,0 × 10−4", e: "cdt.unite-sigma" }, { t: "8,0 × 10−2", e: "cdt.ion-oublie" }] },
    remonter: { capacites: T, juste: 0, options: [{ t: "σ/(λ₁ + λ₂)", e: "aucune" }, { t: "σ/λ₁", e: "cdt.ion-oublie" }, { t: "σ/λ₁ + σ/λ₂", e: "aucune" }] },
    "bac-ions": { capacites: S, juste: 0, options: [{ t: "Na⁺, OH⁻ et HCO₂⁻", e: "aucune" }, { t: "OH⁻ et HCO₂⁻", e: "cdt.ion-oublie" }, { t: "OH⁻, HCO₂⁻ et CH₃OH", e: "cdt.molecules" }] },
    "bac-conc": { capacites: G, juste: 0, options: [{ t: "(n_B − x)/V", e: "aucune" }, { t: "n_B/V − x", e: "aucune" }, { t: "(n_B − x)V", e: "aucune" }] },
    "bac-baisse": { capacites: G, juste: 0, options: [{ t: "HCO₂⁻ conduit moins bien que OH⁻", e: "aucune" }, { t: "OH⁻ disparaît sans être remplacé", e: "cdt.nombre-ions" }, { t: "HCO₂⁻ se forme de moins en moins", e: "aucune" }] },
    monte: { capacites: G, juste: 0, options: [{ t: "C₄H₉Cl + 2 H₂O → C₄H₉OH + H₃O⁺ +", e: "aucune" }, { t: "HCOOC₂H₅ + HO⁻ → HCOO⁻ + C₂H₅OH", e: "aucune" }, { t: "H₃O⁺ + HO⁻ → 2 H₂O", e: "aucune" }] },
    "bac-exprimer": { capacites: S, juste: 0, options: [{ t: "σ = (λ₁ + λ₂)[H₃O⁺]", e: "aucune" }, { t: "σ = λ₁ λ₂ [H₃O⁺]", e: "aucune" }, { t: "σ = λ₁[H₃O⁺] + λ₂", e: "aucune" }] },
    "bac-geste": { capacites: T, juste: 0, options: [{ t: "[H₃O⁺]f, avec σ et les λ", e: "aucune" }, { t: "le pH, avec −log σ", e: "aucune" }, { t: "KA, avec C et σ", e: "aucune" }] },
    q1: { capacites: K, juste: 0, options: [{ t: "C devait être en mol·L⁻¹", e: "aucune" }, { t: "τ devait être en mol·m⁻³", e: "aucune" }, { t: "il fallait diviser par 1 + τ", e: "aucune" }] },
    q2: { capacites: S, juste: 0, options: [{ t: "l’ion Na⁺ a été oublié", e: "aucune" }, { t: "l’eau a été oubliée", e: "cdt.molecules" }, { t: "il fallait diviser λ par C", e: "aucune" }] },
  },
  gabarits: {
    "cd-sigma": {
      capacites: ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1", "pc-svt 2.2.4.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "relation prise à l’envers": "inattention",
        "réponse dans la mauvaise unité": "inattention",
        "concentration laissée en mol·L⁻¹ dans σ": "cdt.unite-sigma",
        "un ion oublié": "cdt.ion-oublie",
        "10⁻³ des λ oublié": "inattention",
        "nombre d’ions seul regardé": "cdt.nombre-ions",
      },
    },
    "cd-conductance": {
      capacites: ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1", "pc-svt 2.2.4.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "G et σ confondues": "cdt.g-sigma",
        "relation prise à l’envers": "inattention",
        "concentration laissée en mol·L⁻¹ dans σ": "cdt.unite-sigma",
        "un ion oublié": "cdt.ion-oublie",
        "réponse dans la mauvaise unité": "inattention",
      },
    },
    "cd-tau": {
      capacites: ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1", "pc-svt 2.2.4.1", "pc-pc 2.2.1.5", "pc-sm 2.2.1.5", "pc-svt 2.2.3.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "l’acide faible cru entièrement ionisé": "cdt.faible-ionise",
        "une molécule comptée": "cdt.molecules",
        "un ion oublié": "cdt.ion-oublie",
        "réponse dans la mauvaise unité": "inattention",
        "deux unités mélangées dans $\\tau$": "cdt.unite-sigma",
        "relation prise à l’envers": "inattention",
      },
    },
    "cd-pka": {
      capacites: ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1", "pc-svt 2.2.4.1", "pc-pc 2.2.1.5", "pc-sm 2.2.1.5", "pc-svt 2.2.3.5", "pc-pc 2.2.1.3", "pc-sm 2.2.1.3", "pc-svt 2.2.3.3", "pc-pc 2.2.3.5", "pc-sm 2.2.3.5", "pc-svt 2.2.5.5", "pc-pc 2.2.3.6", "pc-sm 2.2.3.6", "pc-svt 2.2.5.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "deux unités mélangées dans $\\tau$": "cdt.unite-sigma",
        "un ion oublié": "cdt.ion-oublie",
        "C en mol·m⁻³ dans le pH ou $K_A$": "cdt.unite-ph-ka",
        "l’acide faible cru entièrement ionisé": "cdt.faible-ionise",
        "−log mal appliqué": "inattention",
        "carré de τ oublié": "inattention",
      },
    },
    "cd-suivi": {
      capacites: ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "un ion oublié": "cdt.ion-oublie",
        "10⁻³ des λ oublié": "inattention",
        "un ion compté trop tôt": "inattention",
        "signe du coefficient perdu": "inattention",
        "volume oublié": "inattention",
        "nombre d’ions seul regardé": "cdt.nombre-ions",
        "vitesse et conductance confondues": "inattention",
      },
    },
    "cd-copie": {
      capacites: ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1", "pc-svt 2.2.4.1", "pc-pc 2.2.1.5", "pc-sm 2.2.1.5", "pc-svt 2.2.3.5", "pc-pc 2.2.1.3", "pc-sm 2.2.1.3", "pc-svt 2.2.3.3", "pc-pc 2.2.3.5", "pc-sm 2.2.3.5", "pc-svt 2.2.5.5", "pc-pc 2.2.3.6", "pc-sm 2.2.3.6", "pc-svt 2.2.5.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "première ligne fausse mal repérée": "inattention",
        "C en mol·m⁻³ dans le pH ou $K_A$": "cdt.unite-ph-ka",
        "l’acide faible cru entièrement ionisé": "cdt.faible-ionise",
        "conversion fausse": "inattention",
        "un ion oublié": "cdt.ion-oublie",
        "réponse dans la mauvaise unité": "inattention",
      },
    },
  },
};
