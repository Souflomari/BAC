import { entete } from "./entete.mjs";
export default {
  nom: "COMPLEXES_3", matiere: "maths", entete: entete("complexes-3", 5, false),
  nouvelles: [],
  caps: {
    EUL: ["maths-sexp 2.4.1", "maths-sexp 2.4.3", "maths-sm 2.2.1", "maths-sm 2.2.4"],
    LIN: ["maths-sexp 2.4.3", "maths-sm 2.2.4"],
    GEO: ["maths-sexp 2.4.4", "maths-sexp 2.4.7", "maths-sm 2.2.2", "maths-sm 2.2.3", "maths-sm 2.2.10"],
    ARG: ["maths-sexp 2.4.1", "maths-sexp 2.4.2", "maths-sm 2.2.1", "maths-sm 2.2.4"],
  },
  // les étiquettes se lisent dans l'ordre où les options sont écrites dans le moteur (pas dans l'ordre mélangé de l'écran)
  q: {
    "sav-test": ["", "-", "cx2.conj-oppose-arg", "cx2.conj-oppose-arg"],
    "euler-somme": ["EUL", "cx3.somme-produit-exp", "-", "cx3.somme-diff-confondues"],
    "euler-diff": ["EUL", "cx3.i-perdu", "-", "cx3.difference-ordre"],
    carre: ["LIN", "-", "cx3.deux-euler-oublie", "cx3.produit-exp-nul"],
    "sin-carre": ["LIN", "-", "cx3.linearisation-facteur", "cx3.cos-recopie-sin"],
    rappel: ["EUL", "-", "cx3.puissance-angle-multiple", "cx3.i-perdu"],
    "retour-cube": ["LIN", "cx3.deux-euler-oublie", "-", "cx3.linearisation-facteur"],
    mediatrice: ["GEO", "cx3.lieux-confondus", "-", "cx3.lieux-confondus"],
    "mediatrice-calc": ["GEO", "cx3.module-signe-lu", "-", "cx3.lieux-confondus"],
    "cercle-module": ["GEO", "cx3.facteur-rayon", "-", "cx3.facteur-rayon"],
    bac: ["ARG", "-", "cx3.attaque-de-front", "cx2.montrer-par-le-resultat"],
    "bac-b": ["ARG", "cx3.identification-module", "-", "cx2.cos-sin-inverses"],
    "bac-2": ["ARG", "-", "cx2.arg-operation-fausse", "cx3.module-somme-parties"],
    "bac-2-b": ["ARG", "cx2.cos-sin-inverses", "-", "cx3.identification-module"],
    q1: ["GEO", "cx3.module-signe-lu", "-", "cx3.facteur-rayon"],
    q2: ["GEO", "cx3.module-signe-lu", "-", "cx3.lieux-confondus"],
    q3: ["LIN", "cx3.cos-recopie-sin", "-", "cx3.deux-euler-oublie"],
    q4: ["ARG", "cx2.cos-sin-inverses", "-", "cx3.identification-module"],
  },
  g: {
    euler: { "règle du produit appliquée à la somme": "cx3.somme-produit-exp", "somme et différence échangées": "cx3.somme-diff-confondues", "i perdu dans la différence": "cx3.i-perdu", "différence prise dans l’autre ordre": "cx3.difference-ordre", "opposé pris pour le conjugué": "cx2.conj-oppose-arg", "opposé du conjugué pris pour le conjugué": "cx2.conj-oppose-arg", "dénominateur 2i de sin utilisé pour cos": "cx3.formules-euler-confondues", "2 d’Euler oublié": "cx3.deux-euler-oublie", "2i oublié dans la formule du sinus": "cx3.formules-euler-confondues", "signe plus pris pour le signe moins dans sin": "cx3.formules-euler-confondues" },
    lineariser: { "2 d’Euler oublié en regroupant": "cx3.deux-euler-oublie", "$e^{ix}e^{-ix}$ pris pour 0": "cx3.produit-exp-nul", "$(2i)^n$ pris pour $2^n$ dans un sinus": "cx3.linearisation-facteur", "dénominateur $2^n$ oublié": "cx3.linearisation-facteur", "i perdu dans 2i sin kx": "cx3.i-perdu", "puissance lue comme un angle multiplié": "cx3.puissance-angle-multiple", "formule de cos² recopiée pour sin²": "cx3.cos-recopie-sin", "binôme 1, 1, 1, 1 au lieu de 1, 3, 3, 1": "cx3.binome-faux", "signe de (2i)³ perdu": "cx3.linearisation-facteur" },
    mediatrice: { "signe de l’affixe lu à l’envers": "cx3.module-signe-lu", "cercle de diamètre confondu avec la médiatrice": "cx3.lieux-confondus", "droite (AB) confondue avec la médiatrice": "cx3.lieux-confondus", "médiatrice du segment aux affixes de signe changé": "cx3.module-signe-lu" },
    "cercle-module": { "rayon non divisé par le facteur": "cx3.facteur-rayon", "rayon multiplié par le facteur": "cx3.facteur-rayon", "facteur divisé deux fois": "cx3.facteur-rayon", "rayon pris dans l’affixe du centre": "cx3.centre-rayon-echanges", "centre de signe faux": "cx3.module-signe-lu", "facteur non divisé dans le centre": "cx3.facteur-rayon", "centre w au lieu de w barre": "cx3.conjugue-dans-module", "centre et rayon échangés": "cx3.centre-rayon-echanges", "rayon pris pour son carré": "-", "rayon confondu avec |w|": "-" },
    "valeur-exacte": { "modules additionnés dans un produit": "cx2.modules-somme-diff", "modules retranchés dans un quotient": "cx2.modules-somme-diff", "module de a + ib pris pour |a| + |b|": "cx3.module-somme-parties", "opération fausse sur les arguments": "cx2.arg-operation-fausse", "quadrant confondu avec son symétrique (π − θ)": "cx2.arg-operation-fausse", "module oublié à l’identification": "cx3.identification-module", "cos et sin intervertis": "cx2.cos-sin-inverses", "cos seul pris pour tan": "cx3.identification-module", "tangente prise à l’envers": "cx2.cos-sin-inverses" },
  },
};
