import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const C = (...L) => L.map((n) => `maths-sm 2.1.${n}`);
const A = (id) => `ari.${id}`;
const BO = A("test-premier-borne"), CO = A("compose-pris-pour-premier"), ZE = A("exposant-zero-oublie"), PP = A("pgcd-pour-ppcm"), DP = A("premier-divise-produit"), FC = A("fermat-sans-conditions"), EX = A("exposant-modulo-p"), CE = A("exposants-mal-combines"), MO = A("modules-mal-reunis"),
  PR = A("premier-pour-premiers-entre-eux"), GA = A("gauss-sans-hypothese"), PU = A("puissance-mal-reduite"), IN = A("inverse-mauvais-coefficient"), RE = A("reste-mal-pris");
// les libellés d'erreur des gabarits
const L = {
  "test de primalité arrêté trop tôt": BO, "test de primalité poussé trop loin": BO, "nombre composé pris pour un nombre premier": CO, "diviseur non premier essayé": CO, "autre facteur donné à la place du plus petit": "i", "1 compté comme un diviseur utile": "i",
  "exposant 0 oublié": ZE, "choix additionnés au lieu d’être multipliés": ZE, "PGCD et PPCM échangés": PP, "facteur commun compté deux fois": MO, "un des trois nombres oublié": "i",
  "exposant réduit modulo p au lieu de p − 1": EX, "facteurs restants oubliés": "i", "exposant pris pour un facteur": PU, "résultat non réduit": "i",
  "Fermat avec un module composé": FC, "Fermat quand p divise a": FC, "rôles de p et de a échangés": FC, "premier et premiers entre eux confondus": PR, "les deux formes de Fermat confondues": FC,
  "une seule des deux congruences respectée": "-", "modules additionnés au lieu d’être multipliés": MO, "pas la plus petite solution": "i", "k donné à la place de x": "i",
  "mauvaise puissance pour retrouver l’exposant de Fermat": CE, "mauvaise impossibilité": "-", "« et » au lieu de « ou »": DP, "une solution perdue": DP, "reste négatif": RE, "carré donné à la place de la solution": "i",
  "nombre donné à la place de son inverse": IN, "exposants additionnés ou mal combinés": CE, "raison qui ne suffit pas": GA,
  "dernier essai pris pour un diviseur": BO, "1 ou le nombre lui-même oublié": "i", "un nombre de trop dans le PGCD": "i", "exposant réduit donné à la place du reste": PU, "valeur connue donnée à la place du second calcul": "-", "signe perdu": "i", "un multiple du PPCM donné à la place du PPCM": "i", "écart trop grand entre deux solutions": MO,
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/arithmetique-fermat.js");
export default {
  nom: "ARITHMETIQUE_FERMAT", matiere: "maths", entete: entete("arithmetique-fermat", 9, false).replace("2026-11-24", "2026-12-25"),
  nouvelles: [BO, CO, ZE, PP, DP, FC, EX, CE, MO],
  caps: { CON: C(7), DEC: C(1, 2), PRE: C(8), PUI: C(7, 8) },
  q: {
    simplifier: ["CON", "-", "-", "-"],
    diviseur: ["DEC", "-", "i", "i"],
    ppcm: ["DEC", "-", PP, MO],
    "premiers-entre-eux": ["PRE", "-", PR, "-"],
    "premier-produit": ["PRE", "-", GA, PR],
    carre: ["PRE", "-", DP, DP],
    "deux-diviseurs": ["DEC", "-", MO, MO],
    "deux-preuve": ["PRE", "-", GA, "-"],
    "sans-doublon": ["PRE", "-", "i", DP],
    produit: ["PRE", "-", "-", "-"],
    "preuve-generale": ["PRE", "-", "-", "-"],
    fermat: ["PRE", "-", FC, FC],
    "forme-p": ["PRE", "-", FC, "-"],
    "retour-periode": ["PRE", "-", "-", "-"],
    supposer: ["PRE", "-", PR, FC],
    rappel: ["PUI", "-", "i", EX],
    "racine-un": ["PRE", "-", DP, DP],
    moitie: ["PUI", "-", CE, CE],
    litteral: ["PUI", "-", CE, CE],
    "deux-exposants": ["PUI", "-", "-", "-"],
    fondre: ["PRE", "-", MO, "-"],
    "bac-geste": ["PRE", "-", PR, "-"],
    "bac-fermat": ["PRE", "-", FC, FC],
    "bac-douze": ["PUI", "-", CE, PU],
    "bac-conclure": ["CON", "-", "-", "-"],
    "seul-premiers": ["PRE", "-", "-", "-"],
    "seul-lineaire": ["PUI", "-", CE, PU],
    "seul-ensemble": ["PUI", "-", EX, FC],
    "seul-47": ["PRE", "-", FC, CE],
    "seul-527": ["PRE", "-", "-", "-"],
    "seul-fin": ["PUI", "-", PU, "-"],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => { if (!L[x]) throw new Error(`étiquette absente : ${x}`); return [x, L[x]]; }))])),
};
