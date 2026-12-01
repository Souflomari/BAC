/**
 * Les tirages et les calculs des trois exercices « sur le document ».
 * Aucun nombre affiché ni attendu n'est écrit à la main : tout vient du tirage (graine), des fonctions
 * de la leçon (uC, uR, P63, P37) et de calculs ci-dessous.
 */
import { hasard } from "../../exercices/hasard";
import { P63, P37, uC, uR } from "../../dipole-rc-outils";

export { P63, P37, uC, uR };

/** 3,5 → « 3,5 » ; 468,2 → « 468 » (trois chiffres significatifs, virgule décimale). */
export function nf(x: number, sig = 3): string {
  if (!Number.isFinite(x)) return "?";
  const v = Number(Math.abs(x).toPrecision(sig));
  const s = v >= 1e6 || (v !== 0 && v < 1e-3) ? v.toExponential(sig - 1) : String(v);
  return (x < 0 && v !== 0 ? "−" : "") + s.replace(".", ",");
}
/** La même chose pour KaTeX : virgule protégée. */
export const nt = (x: number, sig = 3) => nf(x, sig).replace(",", "{,}").replace("−", "-");

/** x × 10^k pour KaTeX. */
export function sci(x: number, sig = 3): string {
  if (x === 0) return "0";
  const e = Math.floor(Math.log10(Math.abs(x)));
  const m = Number((x / 10 ** e).toPrecision(sig));
  const ms = String(m).replace(".", "{,}");
  return e === 0 ? ms : `${ms}\\times10^{${e}}`;
}

export type Tirage1 = {
  graine: number;
  E: number; // V
  Rk: number; // kΩ
  Cuf: number; // µF
  R: number; // Ω
  C: number; // F
  tau: number; // s
  pasY: number;
  yMax: number;
  pasX: number;
  xMax: number;
};

const PAS_Y: Record<number, number> = { 6: 1, 8: 2, 10: 2, 12: 2, 15: 3, 18: 3 };

function pasTemps(tau: number): number {
  const cible = tau * 0.8;
  let best = 1;
  let dist = Infinity;
  for (let k = -2; k <= 1; k++)
    for (const m of [1, 2, 2.5, 5]) {
      const c = m * 10 ** k;
      const d = Math.abs(Math.log(c / cible));
      if (d < dist) {
        dist = d;
        best = c;
      }
    }
  return best;
}

/** Le tirage de la courbe de charge (exercices 1 et 3). */
export function tirageCharge(graine: number): Tirage1 {
  const h = hasard(graine);
  const E = h.pick([6, 8, 10, 12, 15, 18]);
  let Rk = 4.7;
  let Cuf = 220;
  for (let i = 0; i < 60; i++) {
    Rk = h.pick([1, 2.2, 4.7, 10, 22]);
    Cuf = h.pick([22, 47, 100, 220, 330, 470]);
    const tau = Rk * 1e3 * Cuf * 1e-6;
    if (tau >= 0.2 && tau <= 6) break;
  }
  const R = Rk * 1e3;
  const C = Cuf * 1e-6;
  const tau = R * C;
  const pasX = pasTemps(tau);
  const xMax = pasX * Math.ceil((5.6 * tau) / pasX - 1e-9);
  const pasY = PAS_Y[E];
  return { graine, E, Rk, Cuf, R, C, tau, pasY, yMax: E + pasY, pasX, xMax };
}

export type Tirage2 = {
  graine: number;
  E: number;
  Rk: number;
  Cuf: number;
  tau: number;
  /** base de temps (s/div) et sensibilité (V/div) */
  base: number;
  ky: number;
  /** τ en divisions : la réponse attendue */
  tauDiv: number;
};

export function tirageOscillo(graine: number): Tirage2 {
  const h = hasard(graine + 7919);
  const E = h.pick([6, 10, 12, 15]);
  let Rk = 4.7;
  let Cuf = 100;
  for (let i = 0; i < 60; i++) {
    Rk = h.pick([1, 2.2, 4.7, 10, 22]);
    Cuf = h.pick([22, 47, 100, 220, 330, 470]);
    const tau = Rk * Cuf * 1e-3;
    if (tau >= 0.2 && tau <= 6) break;
  }
  const tau = Rk * 1e3 * Cuf * 1e-6;
  let base = 1;
  let dist = Infinity;
  for (let k = -3; k <= 1; k++)
    for (const m of [1, 2, 5]) {
      const b = m * 10 ** k;
      const r = tau / b;
      if (r < 1.3 || r > 3.5) continue;
      const d = Math.abs(Math.log(r / 2.4));
      if (d < dist) {
        dist = d;
        base = b;
      }
    }
  let ky = 10;
  for (const k of [1, 2, 5, 10]) {
    if (E / k <= 3) {
      ky = k;
      break;
    }
  }
  return { graine, E, Rk, Cuf, tau, base, ky, tauDiv: tau / base };
}

/** « 1 s/div », « 500 ms/div ». */
export const baseTexte = (b: number) => (b >= 1 ? `${nf(b)} s/div` : `${nf(b * 1000)} ms/div`);
export const kyTexte = (k: number) => `${nf(k)} V/div`;

export type Noeud = "A" | "B" | "M";
export const POTENTIEL = (n: Noeud, t: number, E: number, tau: number) => (n === "A" ? E : n === "B" ? uC(t, E, tau) : 0);

/** Ce que montrerait l'écran selon le branchement, désigné par la différence de potentiel calculée. */
export function nomDuSignal(voie: Noeud, masse: Noeud): "uC" | "uR" | "E" | "-uC" | "-uR" | "-E" | "nul" {
  if (voie === masse) return "nul";
  const k = voie + masse;
  const t: Record<string, "uC" | "uR" | "E" | "-uC" | "-uR" | "-E"> = {
    BM: "uC",
    AB: "uR",
    AM: "E",
    MB: "-uC",
    BA: "-uR",
    MA: "-E",
  };
  return t[k];
}

/** Les valeurs de C et de W vérifiées par les questions numériques. */
export const evaluerC = (x: number, T: Tirage1) => {
  const ref = (T.tau / T.R) * 1e6;
  const proche = (v: number, r: number, rel = 0.05) => Number.isFinite(v) && Math.abs(v - r) <= Math.abs(r) * rel;
  if (proche(x, ref)) return "juste" as const;
  if (proche(x, ref * 1e3) || proche(x, ref * 1e-3)) return "kohm" as const;
  if (proche(x, T.tau * T.Rk) || proche(x, T.tau * T.R) || proche(x, T.tau * T.R * 1e6)) return "produit" as const;
  if (proche(x, ref * 1e-6)) return "farad" as const;
  return "autre" as const;
};
export const CmicroF = (T: Tirage1) => (T.tau / T.R) * 1e6;

export const energieMJ = (C: number, E: number) => 0.5 * C * E * E * 1e3;

/** Graine d'affichage. */
export const GRAINE_DEPART = 4217;
