import { entete } from "./entete.mjs";
// Les étiquettes des options, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour l'option juste ou pour aucune, « i » pour une inattention.
const deux = (...L) => L.flatMap((c) => [`svt-svt ${c}`, `svt-pc 4${c.slice(1)}`]);
const CARACT = deux("6.1.1"), PLAQUES = deux("6.1.2"), ETAPES = deux("6.1.3"), CLASSER = deux("6.2.1"), CARTES = deux("6.2.2"), NAPPES = deux("6.2.3");
const B = (id) => `geo.${id}`;
const PLI = B("pli-a-sa-forme"), REPERE = B("reperes-du-pli"), TIRE = B("compression-etirement"), BLOC = B("bloc-du-dessus"), CALCUL = B("decalage"), KLIPPE = B("klippe-fenetre"), DESSUS = B("paquet-du-dessus"), DEPOT = B("contact-pris-pour-depot"), SENS = B("sens-de-la-nappe"),
  PILE = B("roche-de-continent"), RANG = B("niveaux-de-l-ocean"), ORIGINE = B("origine-ophiolite"), DESSOUS = B("obduction-subduction"), CROUTE = B("deux-croutes"), INDICE = B("indice-sans-son-sens"), DECOR = B("paysage-pris-pour-indice"), ORDRE = B("etapes-en-desordre"), PHENO = B("phenomenes-confondus"),
  CHAINE = B("types-de-chaines"), COMMUN = B("observation-commune"), COMPARER = B("decrire-sans-comparer"), PROBLEME = B("probleme-hypothese");
// les libellés d'erreur des gabarits
const L = {
  "un pli lu à sa forme, ou à un âge mal compris": PLI, "un repère du pli pris pour un autre": REPERE, "la position du plan axial mal lue": REPERE, "une contrainte prise pour une autre": TIRE, "le bloc qui monte mal repéré": BLOC, "faille inverse et faille normale échangées": BLOC, "un décalage mal calculé": CALCUL,
  "klippe et fenêtre échangées": KLIPPE, "le paquet du dessus mal repéré": DESSUS, "un contact du vieux sur le jeune pris pour un dépôt": DEPOT, "le sens du déplacement inversé": SENS, "une roche de continent mise dans l’océan": PILE, "un niveau de l’océan pris pour un autre": RANG, "l’origine de la pile mal déduite": ORIGINE,
  "un indice donné pour un autre sens": INDICE, "un détail du paysage pris pour un indice": DECOR, "des étapes dans le désordre": ORDRE, "un phénomène pris pour un autre": PHENO, "une chaîne prise pour une autre": CHAINE, "une observation commune donnée pour preuve": COMMUN, "un item lu trop vite": "-",
};
const { EXERCICES } = await import("../../src/components/pilote/exercices/geologie-chaines.js");
export default {
  nom: "GEOLOGIE_CHAINES", matiere: "svt", entete: entete("geologie-chaines", 8, false),
  nouvelles: [PLI, REPERE, TIRE, BLOC, CALCUL, KLIPPE, DESSUS, DEPOT, SENS, PILE, RANG, ORIGINE, DESSOUS, CROUTE, INDICE, DECOR, ORDRE, PHENO, CHAINE, COMMUN, COMPARER, PROBLEME],
  caps: { CARACT, PLAQUES, ETAPES, CLASSER, CARTES, NAPPES },
  q: {
    "sav-ordre": ["CARTES", "-", DEPOT, "-"],
    "sav-plaques": ["PLAQUES", "-", "-", "-"],
    anticlinal: ["CLASSER", "-", PLI, PLI],
    klippe: ["NAPPES", "-", KLIPPE, KLIPPE],
    "carte-signe": ["CARTES", "-", DESSUS, DESSUS],
    rappel: ["CARTES", "-", TIRE, DEPOT],
    ophiolite: ["CARACT", PILE, "-", PILE],
    "sav-croute": ["CARACT", CROUTE, CROUTE, "-", CROUTE],
    obduction: ["PLAQUES", DESSOUS, "-", DESSOUS, DESSOUS],
    "bac17-decrire": ["CARTES", "-", "-", "-"],
    "bac17-comparer": ["CARACT", "-", COMPARER, COMPARER],
    "bac17-etapes": ["ETAPES", ORDRE, "-", TIRE],
    "bac-probleme": ["CARACT", PROBLEME, "-", PROBLEME],
  },
  g: Object.fromEntries(EXERCICES.map((e) => [e.id, Object.fromEntries(e.erreurs.map((x) => [x, L[x]]))])),
};
