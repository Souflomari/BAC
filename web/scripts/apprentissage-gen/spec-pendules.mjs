import { entete } from "./entete.mjs";
// Les étiquettes des options fausses, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour aucune, « i » pour une inattention.
// Les pendules : 1.4.4.13 à 28 et 31 en SM et PC, mêmes numéros ; rien en SVT.
const R = (...n) => n.flatMap((k) => [`pc-sm 1.4.4.${k}`, `pc-pc 1.4.4.${k}`]);
const C = (id) => `pen.${id}`;
const q = (caps, ...labs) => [caps, ...labs.map((x) => (x === "-" || x === "i" ? x : C(x)))];
export default {
  nom: "PENDULES", matiere: "physique", entete: entete("pendules", 8, false).replace("2026-11-24", "2026-12-25"),
  nouvelles: [],
  caps: {
    COUPLE: R(13), EDTOR: R(14), T0TOR: R(17, 18), PERTOR: R(18), PHASE: R(15, 16), LIRETOR: R(15, 19), TYPES: R(20), EDPES: R(21), HORPES: R(22, 23), T0PES: R(24, 25), PERPES: R(25), SYNC: R(27), SIMPLE: R(28), COMPOSE: R(31), LIRESIM: R(26, 28),
  },
  q: {
    "sav-equation": q("PERTOR", "-", "racine", "inverse"),
    couple: q("COUPLE", "-", "signe", "-"),
    "unite-c": q("COUPLE", "-", "unite", "unite"),
    "ed-torsion": q("EDTOR", "-", "inverse", "signe"),
    "t0-torsion": q("T0TOR", "-", "inverse", "translation"),
    inertie: q("PERTOR", "-", "racine", "effet"),
    "lire-theta": q("PHASE", "-", "phase", "phase"),
    bras: q("EDPES", "-", "bras", "bras"),
    "ed-pesant": q("EDPES", "-", "translation", "signe"),
    "ed-petit": q("EDPES", "-", "tout-en-g", "inverse"),
    "t0-pesant": q("T0PES", "-", "tout-en-g", "inverse"),
    "grand-angle": q("PERPES", "-", "petit-angle", "effet"),
    "barre-t0": q("PERPES", "-", "longueur", "tout-en-g"),
    simple: q("SIMPLE", "-", "inverse", "i"),
    synchrone: q("SYNC", "-", "inverse", "i"),
    rappel: q("PERTOR", "-", "inverse", "deux-pi"),
    homogene: q("SIMPLE", "-", "unite", "unite"),
    types: q("TYPES", "-", "types", "types"),
    compose: q("COMPOSE", "-", "signe", "translation"),
    spirale: q("EDTOR", "-", "signe", "deux-rappels"),
    "pc13-a": q("EDPES", "-", "longueur", "translation"),
    "pc13-b": q("HORPES", "-", "phase", "phase"),
    "pc14-a": q("LIRESIM", "-", "demi-periode", "demi-periode"),
    "pc25-a": q("EDTOR", "-", "signe", "translation"),
    "pc25-b": q("LIRETOR", "-", "lecture-vitesse", "lecture-vitesse"),
    "sm12-a": q("EDTOR", "-", "deux-rappels", "i"),
    retour: q("SYNC", "-", "-", "longueur"),
  },
  g: {
    "pen-torsion": { "fraction retournée": C("inverse"), "racine oubliée": C("racine"), "2π oublié": C("deux-pi"), "carré oublié": C("racine"), "4π² oublié": C("deux-pi"), "période et fréquence confondues": "i", "période liée à l’amplitude": C("amplitude"), "effet inversé": C("effet"), "signe d’un moment": C("signe"), "moment non proportionnel à l’angle": "-" },
    "pen-simple": { "fraction retournée": C("inverse"), "2π oublié": C("deux-pi"), "carré oublié": C("racine"), "4π² oublié": C("deux-pi"), "racine oubliée": C("racine"), "durée totale prise pour la période": C("demi-periode"), "période liée à la masse": C("masse"), "période liée à l’amplitude": C("amplitude"), "effet inversé": C("effet") },
    "pen-mesures": { "carré oublié": C("racine"), "durée totale prise pour la période": C("demi-periode"), "4π² oublié": C("deux-pi"), "fraction retournée": C("inverse"), "période liée à l’amplitude": C("amplitude"), "grand angle traité comme un petit": C("petit-angle"), "effet inversé": C("effet"), "puissance de 10 oubliée": "i" },
    "pen-lire": { "demi-période prise pour la période": C("demi-periode"), "signe de la phase": C("phase"), "vitesse maximale prise pour l’amplitude": C("lecture-vitesse"), "2π oublié": C("deux-pi"), "racine oubliée": C("racine"), "carré oublié": C("racine"), "4π² oublié": C("deux-pi"), "fraction retournée": C("inverse"), "type de frottement": C("types"), "amplitude crête à crête": "i", "facteur oublié": "i" },
    "pen-synchrone": { "toute la masse placée en G": C("tout-en-g"), "dimension du corps prise pour L": C("longueur"), "fraction retournée": C("inverse"), "racine oubliée": C("racine"), "2π oublié": C("deux-pi"), "masse oubliée": "i", "coefficient de J_Δ oublié": "i", "g gardé en trop": "i", "carré oublié": "i", "période liée à la masse": C("masse"), "effet inversé": C("effet") },
    "pen-spiral": { "signe d’un moment": C("signe"), "rappel du poids oublié": C("deux-rappels"), "fraction retournée": C("inverse"), "racine oubliée": C("racine"), "2π oublié": C("deux-pi"), "dimension mal lue": C("unite"), "longueur oubliée": C("bras") },
    "pen-compose": { "inertie de la poulie oubliée": C("poulie"), "signe en regroupant": C("signe"), "R mal placé": "i", "racine oubliée": C("racine"), "2π oublié": C("deux-pi"), "fraction retournée": C("inverse"), "raideur retournée": "i", "effet inversé": C("effet"), "poids oublié": "i", "cm non convertis": "i" },
    "pen-pesant-ed": { "bras de levier faux": C("bras"), "signe d’un moment": C("signe"), "toute la masse placée en G": C("tout-en-g"), "fraction retournée": C("inverse"), "racine oubliée": C("racine"), "2π oublié": C("deux-pi"), "grand angle traité comme un petit": C("petit-angle"), "toute la masse placée au bout": C("longueur") },
  },
};
