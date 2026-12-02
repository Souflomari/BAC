/**
 * Le tirage des exercices « Suites » : u_{n+1} = f(u_n). Aucun nombre affiché ni attendu n'est écrit à la main :
 * f vient d'une famille (affines contractantes, une homographique simple), u_0 du tirage, et tout le reste
 * (termes, limite, bornes, domaine de la figure, tolérance des gestes) est CALCULÉ ici.
 */
import { hasard } from "../../../exercices/hasard";
import { nt, pasAuto } from "../../../exercices-document/maths";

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

function essai(h: ReturnType<typeof hasard>, graine: number): Suite | null {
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
  const haut = Math.max(u0, l) * 1.08;
  const pas = pasAuto(0, haut, 6);
  const D = pas * Math.ceil(haut / pas - 1e-9);
  const marche = Math.min(Math.abs(u[1] - u[0]), Math.abs(u[2] - u[1]), Math.abs(u[3] - u[2]));
  if (marche < 0.05 * D) return null;
  const croissante = u0 < l;
  const bornePlus = Math.floor(l) + 1;
  const borneMoins = Math.ceil(l) - 1;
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

export function tirageSuite(graine: number): Suite {
  const h = hasard(graine + 104729);
  for (let i = 0; i < 400; i++) {
    const S = essai(h, graine);
    if (S) return S;
  }
  throw new Error("tirageSuite : aucun tirage admissible");
}
