import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre de l'auteur : un identifiant de conception (registre dans
// graphe-transversal.ts), « - » pour aucune (et pour l'option juste), « i » pour une inattention.
// Les étapes `calc` (nombre tapé) ne sont pas des questions du catalogue.
const C = (id) => `cdt.${id}`;
const q = (caps, ...labs) => [caps, ...labs.map((x) => (x === "-" || x === "i" ? x : C(x)))];
const U = "concentration laissée en mol·L⁻¹ dans σ", S = "un ion oublié", KA = "C en mol·m⁻³ dans le pH ou $K_A$", INV = "relation prise à l’envers", DIX = "10⁻³ des λ oublié", NB = "nombre d’ions seul regardé";
const UNI = "réponse dans la mauvaise unité", MIX = "deux unités mélangées dans $\\tau$", LOG = "−log mal appliqué", FAIBLE = "l’acide faible cru entièrement ionisé";
export default {
  nom: "CONDUCTIVITE", matiere: "physique", entete: entete("conductivite", 6, false).replace("2026-11-24", "2026-12-26"),
  nouvelles: [],
  caps: {
    S: ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1", "pc-svt 2.2.4.1"],
    G: ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1"],
    T: ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1", "pc-svt 2.2.4.1", "pc-pc 2.2.1.5", "pc-sm 2.2.1.5", "pc-svt 2.2.3.5"],
    K: ["pc-pc 2.2.3.5", "pc-sm 2.2.3.5", "pc-svt 2.2.5.5"],
  },
  q: {
    "lambda": q("S", "nombre-ions", "-", "-"),
    "especes": q("S", "-", "faible-ionise", "molecules"),
    "rappel": q("S", "-", "unite-sigma", "ion-oublie"),
    "remonter": q("T", "-", "ion-oublie", "-"),
    "bac-ions": q("S", "-", "ion-oublie", "molecules"),
    "bac-conc": q("G", "-", "-", "-"),
    "bac-baisse": q("G", "-", "nombre-ions", "-"),
    "monte": q("G", "-", "-", "-"),
    "bac-exprimer": q("S", "-", "-", "-"),
    "bac-geste": q("T", "-", "-", "-"),
    "q1": q("K", "-", "-", "-"),
    "q2": q("S", "-", "molecules", "-"),
  },
  g: {
    "cd-sigma": { [UNI]: "i", [U]: C("unite-sigma"), [INV]: "i", [S]: C("ion-oublie"), [DIX]: "i", [NB]: C("nombre-ions") },
    "cd-conductance": { "G et σ confondues": C("g-sigma"), [U]: C("unite-sigma"), [UNI]: "i", [S]: C("ion-oublie"), [INV]: "i" },
    "cd-tau": { "une molécule comptée": C("molecules"), [FAIBLE]: C("faible-ionise"), [S]: C("ion-oublie"), [UNI]: "i", [MIX]: C("unite-sigma"), [INV]: "i" },
    "cd-pka": { [MIX]: C("unite-sigma"), [S]: C("ion-oublie"), [KA]: C("unite-ph-ka"), [FAIBLE]: C("faible-ionise"), [LOG]: "i", "carré de τ oublié": "i" },
    "cd-suivi": { [S]: C("ion-oublie"), "un ion compté trop tôt": "i", "volume oublié": "i", "signe du coefficient perdu": "i", [DIX]: "i", [NB]: C("nombre-ions"), "vitesse et conductance confondues": "i" },
    "cd-copie": { "première ligne fausse mal repérée": "i", "conversion fausse": "i", [S]: C("ion-oublie"), [UNI]: "i", [KA]: C("unite-ph-ka"), [FAIBLE]: C("faible-ionise") },
  },
};
