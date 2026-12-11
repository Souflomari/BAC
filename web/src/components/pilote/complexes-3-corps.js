/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Nombres complexes, troisième partie » (Euler, linéarisation, ensembles de points) : le calcul exact de la
 * linéarisation et l'écriture des réels de la forme (a√6 + b√2)/d. Aucune dépendance au navigateur : le fichier
 * d'exercices le lit directement avec Node, la leçon aussi.
 *
 * La linéarisation n'est pas recopiée à la main : cosⁿx et sinⁿx se calculent par les formules d'Euler et le binôme,
 * en fractions exactes, puis les termes e^{ikx} et e^{−ikx} sont regroupés deux par deux.
 */
import { Q, qadd, qmul, qdiv, qnum, C, cdiv, cpow } from "./complexes-2-corps.js";

const binom = (n, k) => (k < 0 || k > n ? 0 : k === 0 || k === n ? 1 : binom(n - 1, k - 1) + binom(n - 1, k));
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const ppcm = (a, b) => (a / pgcd(a, b)) * b;

/** cosⁿx ou sinⁿx linéarisé : { c0, cos: [[q, k]], sin: [[q, k]] } (c0 : la constante, k > 0). */
export function lin(kind, n) {
  const den = kind === "cos" ? C(2 ** n) : cpow(C(0, 2), n);           // 2ⁿ, ou (2i)ⁿ
  const out = { kind, n, c0: Q(0), cos: [], sin: [] };
  for (let j = 0; 2 * j <= n; j++) {
    const k = n - 2 * j, sg = kind === "sin" && j % 2 ? -1 : 1;           // le coefficient de e^{ikx} : ± C(n, j) / dénominateur
    const c = cdiv(C(sg * binom(n, j)), den), re = c.re[0], im = c.im[0];
    if (k === 0) out.c0 = re;
    else {
      // c_k e^{ikx} + conj(c_k) e^{−ikx} = 2 Re(c_k) cos kx − 2 Im(c_k) sin kx
      if (re[0] !== 0) out.cos.push([qmul(2, re), k]);
      if (im[0] !== 0) out.sin.push([qmul(-2, im), k]);
    }
  }
  return out;
}
/** une combinaison de cos(kx) et sin(kx) : { c0, cos: [[q, k]], sin: [[q, k]] } à partir de morceaux */
export const combi = (c0, cos = [], sin = []) => ({ c0: Q(c0[0], c0[1]), cos, sin });
export const linVal = (l, x) => qnum(l.c0) + l.cos.reduce((s, [q, k]) => s + qnum(q) * Math.cos(k * x), 0) + l.sin.reduce((s, [q, k]) => s + qnum(q) * Math.sin(k * x), 0);
/** les k non nuls qui paraissent : la période est 2π / pgcd */
export const periodeK = (l) => [...l.cos, ...l.sin].map(([, k]) => k).reduce((g, k) => pgcd(g, k), 0) || 1;
export const perStr = (g) => (g === 1 ? "2π" : g === 2 ? "π" : `2π/${g}`);
/** les termes dans l'ordre d'écriture : les positifs d'abord, la constante en tête, puis k décroissant */
export function termes(l) {
  const t = [];
  if (l.c0[0] !== 0) t.push({ f: "", q: l.c0, k: 0 });
  l.cos.forEach(([q, k]) => t.push({ f: "c", q, k }));
  l.sin.forEach(([q, k]) => t.push({ f: "s", q, k }));
  return t.sort((a, b) => (a.q[0] < 0) - (b.q[0] < 0) || (a.f === "" ? -1 : b.f === "" ? 1 : 0) || b.k - a.k);
}
const COEF_U = { "1/2": "½", "1/4": "¼", "3/4": "¾" };
function coef(q, mode, seul) {
  const [n, d] = q, N = Math.abs(n);
  if (N === d) return seul ? "1" : "";
  if (d === 1) return String(N);
  if (mode === "tex") return `\\dfrac{${N}}{${d}}`;
  return COEF_U[`${N}/${d}`] || `${N}/${d}`;
}
/** « ½ + ½cos 2x », « ¾sin x − ¼sin 3x » : modes html, svg (mini-balisage de scène), tex */
export function linStr(l, mode = "html") {
  const X = mode === "tex" ? "x" : mode === "svg" ? "*x*" : "<i>x</i>", M = mode === "tex" ? "-" : "−";
  return termes(l).map((t, i) => {
    const neg = t.q[0] < 0, sg = i === 0 ? (neg ? M : "") : neg ? ` ${M} ` : " + ";
    if (t.f === "") return `${sg}${coef(t.q, mode, true)}`;
    const fn = mode === "tex" ? (t.f === "c" ? "\\cos" : "\\sin") : t.f === "c" ? "cos" : "sin";
    return `${sg}${coef(t.q, mode, false)}${fn} ${t.k === 1 ? "" : t.k}${X}`;
  }).join("");
}
/** le terme seul a·cos(kx) ou a·sin(kx) d'une linéarisation, par son k */
export const morceau = (l, f, k) => { const t = (f === "c" ? l.cos : l.sin).find(([, kk]) => kk === k); return { c0: Q(0), cos: f === "c" ? [t] : [], sin: f === "s" ? [t] : [] }; };

/* ---------- les réels (a√6 + b√3 + c√2 + d)/den, dans l'ordre où on les écrit : (√6 + √2)/4 ---------- */
const ROOTS = [1, 2, 3, 6];
/** x : un réel du corps de complexes-2-corps (a, b√2, c√3, d√6) ; mode html, svg ou tex */
export function exStr(x, mode = "html") {
  const items = x.map((q, i) => [q, ROOTS[i]]).filter(([q]) => q[0] !== 0).sort((a, b) => (a[0][0] < 0) - (b[0][0] < 0) || b[1] - a[1]);
  if (!items.length) return "0";
  const den = items.reduce((p, [q]) => ppcm(p, q[1]), 1), M = mode === "tex" ? "-" : "−";
  const rac = (m) => (m === 1 ? "" : mode === "tex" ? `\\sqrt{${m}}` : `√${m}`);
  const num = items.map(([q, m], i) => {
    const n = (q[0] * den) / q[1], N = Math.abs(n), neg = n < 0, sg = i === 0 ? (neg ? M : "") : neg ? ` ${M} ` : " + ";
    return `${sg}${m === 1 ? N : N === 1 ? "" : N}${rac(m)}`;
  }).join("");
  if (den === 1) return num;
  if (mode === "tex") return `\\dfrac{${num}}{${den}}`;
  return items.length === 1 && !num.startsWith(M) ? `${num}/${den}` : `(${num})/${den}`;
}

/* ---------- les droites : médiatrice de [AB], droite (AB) (affixes à parties rationnelles) ---------- */
export const qre = (z) => z.re[0], qim = (z) => z.im[0];
/** la médiatrice de [AB] : a x + b y = c, en fractions exactes, d'après |z − a| = |z − b| (a, b affixes rationnelles) */
export function mediatrice(a, b) {
  const ax = qre(a), ay = qim(a), bx = qre(b), by = qim(b);
  const dx = qadd(bx, qmul(-1, ax)), dy = qadd(by, qmul(-1, ay)), n = (z) => qadd(qmul(qre(z), qre(z)), qmul(qim(z), qim(z)));
  return { a: dx, b: dy, c: qmul(Q(1, 2), qadd(n(b), qmul(-1, n(a)))) };
}
/** la droite (AB) : a x + b y = c */
export function droiteAB(a, b) {
  const ax = qre(a), ay = qim(a), dx = qadd(qre(b), qmul(-1, ax)), dy = qadd(qim(b), qmul(-1, ay));
  return { a: qmul(-1, dy), b: dx, c: qadd(qmul(qmul(-1, dy), ax), qmul(dx, ay)) };
}
/** « y = −x », « y = x + 2 », « x = 1 » : l'équation réduite d'une droite a x + b y = c (a, b, c : fractions) */
export function eqDroite(l, mode = "html") {
  const { a, b, c } = l, M = mode === "tex" ? "-" : "−", I = mode === "html" ? "<i>x</i>" : mode === "svg" ? "*x*" : "x", J = mode === "html" ? "<i>y</i>" : mode === "svg" ? "*y*" : "y";
  const q = (v) => (v[1] === 1 ? String(Math.abs(v[0])) : mode === "tex" ? `\\dfrac{${Math.abs(v[0])}}{${v[1]}}` : `${Math.abs(v[0])}/${v[1]}`);
  if (b[0] === 0) { const v = qdiv(c, a); return `${I} = ${v[0] < 0 ? M : ""}${q(v)}`; }
  const m = qdiv(qmul(-1, a), b), p = qdiv(c, b);
  const mx = m[0] === 0 ? "" : `${m[0] < 0 ? M : ""}${Math.abs(m[0]) === m[1] ? "" : q(m)}${I}`;
  const px = p[0] === 0 ? "" : `${mx ? (p[0] < 0 ? ` ${M} ` : " + ") : p[0] < 0 ? M : ""}${q(p)}`;
  return `${J} = ${mx}${px || (mx ? "" : "0")}`;
}
