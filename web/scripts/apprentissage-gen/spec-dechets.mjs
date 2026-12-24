import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const n = (...k) => k.map((x) => `svt-pc 3.1.${x}`);
const PB = n(1), CAR = n(2), MOY = n(3), DON = n(4), DC = n(2, 4), VAL = n(3, 5), IMP = n(6), REP = n(6, 7), MES = n(8), EXP = n(4, 6);
const B = (id) => `dec.${id}`;
const O2 = B("avec-sans-o2"), TECH = B("techniques-se-valent"), DUR = B("abondant-durable"), VIE = B("sans-air-rien-ne-vit"), FEU = B("feu-fait-disparaitre"), SOL = B("sol-nettoie"),
  LU = B("valeurs-sans-phrase"), SENS = B("sens-incomplet"), INTE = B("economique-ecologique"), MAILLON = B("maillon"), DEF = B("definition-incomplete"), HYP = B("probleme-hypothese"), MESURE = B("mesure-a-cote"), DBO = B("dbo-reserve");
// les libellés d'erreur des gabarits
const L = {
  "avec et sans dioxygène échangés": O2, "technique qui ne va pas avec le but ou le déchet": TECH, "enfouir pris pour valoriser": TECH, "part et durée confondues": DUR, "sans air, plus rien ne vit": VIE,
  "brûler fait tout disparaître": FEU, "le sol nettoie tout": SOL, "valeurs lues sans la phrase qui va avec": LU, "sens sans valeur, ou changement de sens oublié": SENS, "critères ou lieux échangés": "i",
  "économique et écologique échangés": INTE, "maillon oublié ou mal placé": MAILLON, "définition incomplète ou voisine": DEF, "hypothèse prise pour un problème": HYP, "mesure qui protège autre chose": MESURE, "écart mal calculé": "i", "la DBO₅ prise pour une réserve": DBO, "domaines échangés": INTE, "mesure qui pollue": MESURE, "tableau lu à l’envers": "i",
  "taux pris pour une quantité": "-", "baisse lente prise pour stable": "-", "opinion prise pour un problème": "-",
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/dechets.js");
export default {
  nom: "DECHETS", matiere: "svt", entete: entete("dechets", 8, false),
  nouvelles: [O2, TECH, DUR, VIE, FEU, SOL, LU, SENS, INTE, MAILLON, DEF, HYP, MESURE, DBO],
  caps: { PB, CAR, MOY, DON, DC, VAL, IMP, REP, MES, EXP },
  q: {
    boue: ["MOY", "-", "-", "-"],
    metaux: ["DON", "-", SENS, SENS],
    risque: ["DC", "-", DUR, "-"],
    deduire: ["CAR", "-", LU, "-"],
    nommer: ["MOY", O2, "-", "-", "-"],
    bruler: ["MOY", "-", "-", "-"],
    lequel: ["MOY", "-", TECH, TECH],
    rappel: ["MOY", "-", O2, VIE],
    tri: ["MOY", "-", "i", "i", "i"],
    cendres: ["REP", "-", FEU, O2],
    probleme: ["PB", "-", HYP, "-"],
    casier: ["MOY", TECH, TECH, "-", TECH],
    mesures: ["MES", "-", SOL, MESURE],
    "bac-verbes": ["DON", "-", LU, "-"],
    "bac-valoriser": ["VAL", "-", TECH, TECH],
    dbo: ["DON", "-", DBO, DBO],
    "seul-comparer": ["DON", "-", LU, LU],
    "seul-expliquer": ["EXP", "-", MAILLON, MAILLON],
    definir: ["MOY", "-", DEF, DEF],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
