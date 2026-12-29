/**
 * Le tirage des exercices « Suites » : u_{n+1} = f(u_n). Aucun nombre affiché ni attendu n'est écrit à la main :
 * f vient d'une famille (affines contractantes, une homographique simple), u_0 du tirage, et tout le reste
 * (termes, limite, bornes, domaine de la figure, tolérance des gestes) est CALCULÉ ici.
 */
import { hasard } from "../../exercices/hasard";
import { nt, pasAuto } from "../maths";

export type Suite = {
  graine: number;
  genre: "affine" | "homographique";
  f: (x: number) => number;
  /** f(x) = … en KaTeX */
  fTex: string;
  /** u_0, u_1, … (assez de termes pour la correction) */
  u: number[];
  /** la limite, calculée (point fixe de f) */
  l: number;
  croissante: boolean;
  /** la figure : de 0 à D sur les deux axes */
  D: number;
  /** le pas du quadrillage (D en est un multiple) */
  pas: number;
  /** tolérance (en unités des axes) pour valider un geste */
  tol: number;
  /** encadrement à démontrer : m ≤ u_n ≤ M */
  m: number;
  M: number;
  /** l'autre racine de f(x) = x (homographique), pour le retour ciblé ; null pour une affine */
  autre: number | null;
  /** pente et ordonnée à l'origine (affine) ; null pour une homographique */
  ab: [number, number] | null;
  /** (p, q, r) de f(x) = (px + q)/(x + r) ; null pour une affine */
  hom: [number, number, number] | null;
};

/** f(x) = (p x + q)/(x + r), croissante (p r > q), point fixe entier : ℓ² + (r − p)ℓ − q = 0. */
const HOMOGRAPHIQUES: [number, number, number][] = [
  [3, 2, 2],
  [2, 3, 4],
  [4, 3, 2],
  [6, 4, 3],
  [4, 6, 3],
  [6, 8, 4],
  [3, 6, 4],
];

const N_TERMES = 10;

function essai(h: ReturnType<typeof hasard>, graine: number, avecBornes: boolean): Suite | null {
  let f: (x: number) => number;
  let fTex: string;
  let l: number;
  let genre: Suite["genre"];
  let autre: number | null = null;
  let ab: [number, number] | null = null;
  let hom: [number, number, number] | null = null;
  if (h.r() < 0.3) {
    genre = "homographique";
    const [p, q, r] = h.pick(HOMOGRAPHIQUES);
    hom = [p, q, r];
    f = (x) => (p * x + q) / (x + r);
    fTex = `\\dfrac{${p}x+${q}}{x+${r}}`;
    l = (-(r - p) + Math.sqrt((r - p) ** 2 + 4 * q)) / 2;
    autre = -(r - p) - l;
  } else {
    genre = "affine";
    const a = h.pick([0.3, 0.4, 0.5, 0.6]);
    const b = h.pick([0.5, 1, 1.5, 2, 3]);
    f = (x) => a * x + b;
    fTex = `${nt(a)}\\,x+${nt(b)}`;
    l = b / (1 - a);
    ab = [a, b];
  }
  if (l < 1 || l > 8) return null;
  const candidats: number[] = [];
  for (let u0 = 0; u0 <= Math.max(2 * l, l + 2); u0 += 0.5) if (Math.abs(u0 - l) >= Math.max(1, 0.35 * l)) candidats.push(u0);
  const u0 = h.pick(candidats);
  const u = [u0];
  for (let i = 1; i < N_TERMES; i++) u.push(f(u[i - 1]));
  const bornePlus = Math.floor(l) + 1;
  const borneMoins = Math.ceil(l) - 1;
  // avec les bornes de l'encadrement : le carré m ≤ y ≤ M doit tenir dans le document
  const haut = Math.max(u0, l, avecBornes ? bornePlus : 0) * 1.08;
  const pas = pasAuto(0, haut, 6);
  const D = pas * Math.ceil(haut / pas - 1e-9);
  const marche = Math.min(Math.abs(u[1] - u[0]), Math.abs(u[2] - u[1]), Math.abs(u[3] - u[2]));
  if (marche < 0.05 * D) return null;
  const croissante = u0 < l;
  return {
    graine,
    genre,
    f,
    fTex,
    u,
    l,
    croissante,
    D,
    pas,
    tol: Math.min(0.03 * D, 0.35 * marche),
    m: croissante ? u0 : borneMoins,
    M: croissante ? bornePlus : u0,
    autre,
    ab,
    hom,
  };
}

export function tirageSuite(graine: number, avecBornes = false): Suite {
  const h = hasard(graine + 104729);
  for (let i = 0; i < 400; i++) {
    const S = essai(h, graine, avecBornes);
    if (S) return S;
  }
  throw new Error("tirageSuite : aucun tirage admissible");
}

const pgcd = (a: number, b: number): number => (b ? pgcd(b, a % b) : a);

/**
 * Une valeur écrite sans arrondi caché : un décimal fini (trois décimales au plus) tel quel, sinon une fraction simplifiée
 * (dénominateur au plus 60). `decimale` dit si l'écriture est décimale ; sinon on y ajoute « ≈ valeur arrondie ».
 */
export function valeurExacte(x: number): { tex: string; decimale: boolean } {
  const fini = (y: number, k: number) => Math.abs(y * k - Math.round(y * k)) < 1e-9;
  if (fini(x, 1000)) return { tex: String(+x.toFixed(3)).replace(".", "{,}"), decimale: true };
  for (let q = 2; q <= 60; q++) {
    if (!fini(x, q)) continue;
    const p = Math.round(x * q);
    const g = pgcd(Math.abs(p), q);
    return { tex: `${p < 0 ? "-" : ""}\\dfrac{${Math.abs(p) / g}}{${q / g}}`, decimale: false };
  }
  return { tex: nt(x, 4), decimale: false };
}

/** « ℓ = 20/7 ≈ 2,86 » ou « ℓ = 2,5 » : l'égalité n'est écrite que si elle est exacte. */
export function egaliteTex(nom: string, x: number): string {
  const v = valeurExacte(x);
  return v.decimale ? `${nom} = ${v.tex}` : `${nom} = ${v.tex} \\approx ${nt(x)}`;
}
