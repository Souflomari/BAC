/**
 * Le tirage et les calculs des exercices « Génétique » (transmission de deux gènes). Notations du bac SVT :
 * phénotypes entre crochets [L, J] ; génotypes avec doubles traits (L//ℓ J//j pour deux gènes indépendants,
 * L J // ℓ j pour deux gènes liés) ; gamètes avec un trait : L/ J/ (gènes indépendants), L J (gènes liés).
 * Aucun effectif, aucun génotype, aucun phénotype n'est écrit à la main : tout vient des jeux d'allèles ci-dessous
 * et du hasard (graine), puis du produit des gamètes.
 */
import { hasard } from "../../../exercices/hasard";
import { frNum } from "../../outils";

export type Gene = { dom: string; rec: string; domNom: string; recNom: string };
export type Jeu = { etre: string; genes: [Gene, Gene] };

/** Quelques jeux cohérents : un être vivant, deux caractères, deux lettres (dominant en majuscule). */
export const JEUX: Jeu[] = [
  { etre: "le pois", genes: [{ dom: "L", rec: "ℓ", domNom: "graine lisse", recNom: "graine ridée" }, { dom: "J", rec: "j", domNom: "graine jaune", recNom: "graine verte" }] },
  { etre: "la souris", genes: [{ dom: "G", rec: "g", domNom: "pelage gris", recNom: "pelage blanc" }, { dom: "L", rec: "ℓ", domNom: "poil lisse", recNom: "poil crépu" }] },
  { etre: "la tomate", genes: [{ dom: "R", rec: "r", domNom: "fruit rond", recNom: "fruit allongé" }, { dom: "C", rec: "c", domNom: "chair rouge", recNom: "chair jaune" }] },
  { etre: "la drosophile", genes: [{ dom: "A", rec: "a", domNom: "ailes longues", recNom: "ailes vestigiales" }, { dom: "B", rec: "b", domNom: "corps clair", recNom: "corps noir" }] },
];

export type Gamete = [string, string];
export type Mode = "indep" | "lie";

/** Les quatre classes, dominant d'abord, gène par gène : [D, D], [D, r], [r, D], [r, r]. */
export const classes = (J: Jeu): Gamete[] => [
  [J.genes[0].dom, J.genes[1].dom],
  [J.genes[0].dom, J.genes[1].rec],
  [J.genes[0].rec, J.genes[1].dom],
  [J.genes[0].rec, J.genes[1].rec],
];
/** Les quatre gamètes du double hétérozygote : les mêmes allèles que les classes. */
export const gametesF1 = classes;

export const idGam = (g: Gamete) => g.join("");
/** « L/ J/ » (indépendants) ou « L J » (liés) */
export const texteGam = (g: Gamete, mode: Mode) => (mode === "indep" ? `${g[0]}/ ${g[1]}/` : `${g[0]} ${g[1]}`);
/** [L, J] */
export const phenotype = (_J: Jeu, a: Gamete) => `[${a[0]},\u00a0${a[1]}]`;
/** le phénotype d'une case : l'allèle dominant s'exprime dès qu'il est présent */
export function phenoCase(J: Jeu, col: Gamete, row: Gamete): { classe: number; texte: string } {
  const e = [0, 1].map((i) => (col[i] === J.genes[i].dom || row[i] === J.genes[i].dom ? J.genes[i].dom : J.genes[i].rec)) as Gamete;
  return { classe: classes(J).findIndex((c) => c[0] === e[0] && c[1] === e[1]), texte: phenotype(J, e) };
}
/** le génotype d'une case : indépendants « L//ℓ J//j » (dominant d'abord) ; liés « LJ//ℓj » (abrégé pour tenir dans la case) */
export function genotypeCase(J: Jeu, col: Gamete, row: Gamete, mode: Mode): string {
  if (mode === "lie") return `${col.join("")}//${row.join("")}`;
  return [0, 1]
    .map((i) => {
      const [a, b] = col[i] === J.genes[i].dom ? [col[i], row[i]] : row[i] === J.genes[i].dom ? [row[i], col[i]] : [col[i], row[i]];
      return `${a}//${b}`;
    })
    .join(" ");
}
/** le génotype de F1, lisible hors grille */
export const genotypeF1 = (J: Jeu, mode: Mode, phase: "cis" | "trans" = "cis") => {
  const [g0, g1] = J.genes;
  if (mode === "indep") return `${g0.dom}//${g0.rec} ${g1.dom}//${g1.rec}`;
  return phase === "cis" ? `${g0.dom} ${g1.dom} // ${g0.rec} ${g1.rec}` : `${g0.dom} ${g1.rec} // ${g0.rec} ${g1.dom}`;
};
export const genotypeTesteur = (J: Jeu, mode: Mode) => (mode === "indep" ? `${J.genes[0].rec}//${J.genes[0].rec} ${J.genes[1].rec}//${J.genes[1].rec}` : `${J.genes[0].rec} ${J.genes[1].rec} // ${J.genes[0].rec} ${J.genes[1].rec}`);

/** Les choix de la palette des gamètes : les quatre vrais, plus deux erreurs classiques (un génotype écrit à la place d'un gamète ; deux allèles du même gène). */
export function paletteGametes(J: Jeu, mode: Mode, phase: "cis" | "trans", melange: <T>(a: T[]) => T[]) {
  const vrais = gametesF1(J).map((g) => ({ id: idGam(g), label: texteGam(g, mode) }));
  const faux = [
    { id: "geno", label: genotypeF1(J, mode, phase).replace(" // ", "//") },
    { id: "meme", label: mode === "indep" ? `${J.genes[0].dom}/ ${J.genes[0].rec}/` : `${J.genes[0].dom} ${J.genes[0].rec}` },
  ];
  return melange([...vrais, ...faux]);
}
export const paletteClasses = (J: Jeu) => classes(J).map((c, i) => ({ id: String(i), label: phenotype(J, c) }));

/** Les gamètes d'un tirage : les classes valides et les doublons, pour un retour par en-tête. */
export function retourEntetes(valeurs: (string | null)[], J: Jeu): { ok: boolean[]; doublons: boolean; faux: string[] } {
  const bons = new Set(gametesF1(J).map(idGam));
  const vus = new Set<string>();
  let doublons = false;
  const faux: string[] = [];
  const ok = valeurs.map((v) => {
    if (v === null) return false;
    if (!bons.has(v)) {
      faux.push(v);
      return false;
    }
    if (vus.has(v)) {
      doublons = true;
      return false;
    }
    vus.add(v);
    return true;
  });
  return { ok, doublons, faux };
}
/** Les en-têtes « effectifs » : les gamètes valides gardés tels quels, les autres remplacés par les gamètes qui manquent (ordre canonique). */
export function entetesCorriges(valeurs: (string | null)[], J: Jeu): string[] {
  const { ok } = retourEntetes(valeurs, J);
  const pris = new Set(valeurs.filter((_, i) => ok[i]) as string[]);
  const reste = gametesF1(J).map(idGam).filter((x) => !pris.has(x));
  return valeurs.map((v, i) => (ok[i] ? (v as string) : (reste.shift() as string)));
}
export const gametDepuisId = (J: Jeu, id: string): Gamete => gametesF1(J).find((g) => idGam(g) === id) as Gamete;

/* ---------- le test-cross de l'exercice de type bac ---------- */
export type TestCross = {
  jeu: Jeu;
  mode: Mode;
  phase: "cis" | "trans";
  /** effectifs des classes [D,D], [D,r], [r,D], [r,r] */
  effectifs: number[];
  total: number;
  /** les classes parentales (indices dans `effectifs`) */
  parentales: number[];
  recombinees: number[];
  /** pourcentage de recombinés, calculé sur le total */
  pctRec: number;
  /** le pourcentage de la part parentale */
  pctPar: number;
};

export function tirageTestCross(graine: number): TestCross {
  const h = hasard(graine + 7919);
  const jeu: Jeu = h.pick(JEUX);
  const mode: Mode = h.pick(["indep", "lie", "lie", "indep"]) as Mode;
  const phase: "cis" | "trans" = mode === "lie" ? (h.pick(["cis", "trans"]) as "cis" | "trans") : "cis";
  const N = h.pick([400, 500, 600, 800, 1000]);
  const parentales = phase === "cis" ? [0, 3] : [1, 2];
  const recombinees = [0, 1, 2, 3].filter((i) => !parentales.includes(i));
  const effectifs = [0, 0, 0, 0];
  if (mode === "indep") {
    for (let i = 0; i < 4; i++) effectifs[i] = Math.round((N / 4) * (1 + h.dec(-0.08, 0.08, 3)));
  } else {
    const d = h.pick([0.08, 0.1, 0.12, 0.14, 0.16, 0.2, 0.24]);
    for (const i of parentales) effectifs[i] = Math.round(((N * (1 - d)) / 2) * (1 + h.dec(-0.05, 0.05, 3)));
    for (const i of recombinees) effectifs[i] = Math.round(((N * d) / 2) * (1 + h.dec(-0.12, 0.12, 3)));
  }
  const total = effectifs.reduce((a, b) => a + b, 0);
  const rec = recombinees.reduce((a, i) => a + effectifs[i], 0);
  return { jeu, mode, phase, effectifs, total, parentales, recombinees, pctRec: (100 * rec) / total, pctPar: (100 * (total - rec)) / total };
}

/** 1 234 : espace insécable fine entre les milliers */
export const ent = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
export const pct = (x: number, d = 1) => `${frNum(x, d)}\u202f%`;
