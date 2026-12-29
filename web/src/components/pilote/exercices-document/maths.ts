/**
 * Les petits calculs communs aux exercices « sur le document » : formats français et graduations.
 * Aucune valeur d'exercice ici : seulement de quoi écrire un nombre ou choisir un pas de quadrillage.
 */

export const borne = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));

/** 3,5 → « 3,5 » ; 468,2 → « 468 » (trois chiffres significatifs, virgule décimale, vrai signe moins). */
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

/** Un pas « rond » (1, 2, 2,5 ou 5 × 10^k) qui donne environ `cible` graduations sur [min ; max]. */
export function pasAuto(min: number, max: number, cible = 6): number {
  const brut = Math.abs(max - min) / cible;
  const k = Math.floor(Math.log10(brut));
  let best = 10 ** k;
  let dist = Infinity;
  for (const e of [k - 1, k, k + 1])
    for (const m of [1, 2, 2.5, 5]) {
      const c = m * 10 ** e;
      const d = Math.abs(Math.log(c / brut));
      if (d < dist) {
        dist = d;
        best = c;
      }
    }
  return best;
}

/** Les graduations de min à max, au pas donné (sans bruit d'arrondi). */
export function graduations(min: number, max: number, pas: number): number[] {
  const out: number[] = [];
  for (let k = Math.ceil(min / pas - 1e-9); k * pas <= max + pas * 1e-9; k++) out.push(Number((k * pas).toFixed(10)));
  return out;
}
