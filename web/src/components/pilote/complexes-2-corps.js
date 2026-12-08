/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Nombres complexes, deuxième partie » : le corps de calcul EXACT, sans aucune dépendance (le fichier
 * d'exercices le lit directement avec Node, et la leçon aussi).
 *
 * Les réels sont de la forme a + b√2 + c√3 + d√6, avec a, b, c, d rationnels : c'est le corps qui contient
 * les cosinus et sinus de tous les multiples de π/12 et les modules r = p√q de la leçon (q ∈ {1, 2, 3, 6}).
 * Un complexe est { re, im } avec re et im dans ce corps. Les angles sont des entiers k : kπ/12.
 * Rien ici ne se compare à la main : une égalité est exacte, un argument est retrouvé puis vérifié.
 */

/* ---------- fractions [numérateur, dénominateur], réduites, dénominateur > 0 ---------- */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
export const Q = (n, d = 1) => {
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error(`fraction invalide ${n}/${d}`);
  if (d < 0) { n = -n; d = -d; }
  const g = pgcd(n, d) || 1;
  return [n / g, d / g];
};
const qa = (x) => (Array.isArray(x) ? Q(x[0], x[1]) : Q(x, 1));
export const qadd = (a, b) => { a = qa(a); b = qa(b); return Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); };
export const qneg = (a) => { a = qa(a); return Q(-a[0], a[1]); };
export const qmul = (a, b) => { a = qa(a); b = qa(b); return Q(a[0] * b[0], a[1] * b[1]); };
export const qdiv = (a, b) => { a = qa(a); b = qa(b); return Q(a[0] * b[1], a[1] * b[0]); };
export const qnum = (a) => { a = qa(a); return a[0] / a[1]; };
export const sqrtInt = (n) => {
  if (!Number.isInteger(n) || n < 0) throw new Error(`racine d'un non-entier ${n}`);
  let k = 1, m = n;
  for (let f = 2; f * f <= m; f++) while (m % (f * f) === 0) { m /= f * f; k *= f; }
  return [k, m];
};

/* ---------- le corps : [a, b, c, d] = a + b√2 + c√3 + d√6 ---------- */
const BASE = [1, Math.SQRT2, Math.sqrt(3), Math.sqrt(6)];
const IDX = [[0, 1, 2, 3], [1, 0, 3, 2], [2, 3, 0, 1], [3, 2, 1, 0]];
const FAC = [[1, 1, 1, 1], [1, 2, 1, 2], [1, 1, 3, 3], [1, 2, 3, 6]];
export const R = (a = 0, b = 0, c = 0, d = 0) => [qa(a), qa(b), qa(c), qa(d)];
const isR = (x) => Array.isArray(x) && x.length === 4;
const toR = (x) => (isR(x) ? x : R(x));
export const radd = (x, y) => x.map((v, i) => qadd(v, y[i]));
export const rneg = (x) => x.map(qneg);
export const rsub = (x, y) => radd(x, rneg(y));
export const rmul = (x, y) => {
  const r = [Q(0), Q(0), Q(0), Q(0)];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) r[IDX[i][j]] = qadd(r[IDX[i][j]], qmul(qmul(x[i], y[j]), FAC[i][j]));
  return r;
};
export const rscal = (k, x) => x.map((v) => qmul(k, v));
export const rnum = (x) => x.reduce((s, v, i) => s + qnum(v) * BASE[i], 0);
export const req = (x, y) => x.every((v, i) => v[0] === y[i][0] && v[1] === y[i][1]);
export const rrat = (x) => x.slice(1).every((v) => v[0] === 0);          // dans ℚ ?
export const rzero = (x) => x.every((v) => v[0] === 0);

/* ---------- complexes exacts ---------- */
export const C = (re = 0, im = 0) => ({ re: toR(re), im: toR(im) });
export const ci = C(0, 1);
export const cadd = (a, b) => ({ re: radd(a.re, b.re), im: radd(a.im, b.im) });
export const csub = (a, b) => ({ re: rsub(a.re, b.re), im: rsub(a.im, b.im) });
export const cneg = (a) => ({ re: rneg(a.re), im: rneg(a.im) });
export const cconj = (a) => ({ re: a.re, im: rneg(a.im) });
export const cmul = (a, b) => ({ re: rsub(rmul(a.re, b.re), rmul(a.im, b.im)), im: radd(rmul(a.re, b.im), rmul(a.im, b.re)) });
export const cscal = (k, a) => ({ re: rscal(k, a.re), im: rscal(k, a.im) });
export const cpow = (a, n) => { let r = C(1); for (let i = 0; i < n; i++) r = cmul(r, a); return r; };
export const ceq = (a, b) => req(a.re, b.re) && req(a.im, b.im);
export const cmod2 = (a) => radd(rmul(a.re, a.re), rmul(a.im, a.im));          // |z|², dans le corps
export const cdiv = (a, b) => {
  const d = cmod2(b);
  if (!rrat(d) || d[0][0] === 0) throw new Error("division : |b|² doit être rationnel non nul");
  const n = cmul(a, cconj(b)), inv = qdiv(1, d[0]);
  return { re: rscal(inv, n.re), im: rscal(inv, n.im) };
};
export const cnum = (a) => ({ x: rnum(a.re), y: rnum(a.im) });
export const cre = (a) => rnum(a.re);
export const cim = (a) => rnum(a.im);
export const cmodNum = (a) => Math.hypot(cre(a), cim(a));

/* ---------- les angles : k = nombre de π/12 ---------- */
const PI12 = Math.PI / 12;
const redK = (k) => { k = ((k % 24) + 24) % 24; return k > 12 ? k - 24 : k; };       // ramené dans ]−12 ; 12]
export const angNum = (k) => k * PI12;
export const angRed = redK;
// cos et sin de jπ/12, j = 0 … 6, exacts
const T6 = [
  [R(1), R(0)],
  [R(0, Q(1, 4), 0, Q(1, 4)), R(0, Q(-1, 4), 0, Q(1, 4))],
  [R(0, 0, Q(1, 2)), R(Q(1, 2))],
  [R(0, Q(1, 2)), R(0, Q(1, 2))],
  [R(Q(1, 2)), R(0, 0, Q(1, 2))],
  [R(0, Q(-1, 4), 0, Q(1, 4)), R(0, Q(1, 4), 0, Q(1, 4))],
  [R(0), R(1)],
];
export function cosSin(k) {
  k = ((k % 24) + 24) % 24;
  const q = Math.floor(k / 6), j = k - 6 * q, [c, s] = T6[j];
  return [[c, s], [rneg(s), c], [rneg(c), rneg(s)], [s, rneg(c)]][q];
}
/** r e^{ikπ/12}, quand r = f√m avec m ∈ {1, 2, 3, 6} (r2 = f² m) */
export function fromPolar(r2, k) {
  const [f, m] = sqrtInt(r2), pos = { 1: 0, 2: 1, 3: 2, 6: 3 }[m];
  if (pos == null) throw new Error(`module √${r2} hors du corps`);
  const r = R(); r[pos] = Q(f);
  const [c, s] = cosSin(k);
  return { re: rmul(r, c), im: rmul(r, s) };
}
/** l'argument de z (k, dans ]−12 ; 12]), ou null si ce n'est pas un multiple de π/12 */
export function argK(z) {
  const { x, y } = cnum(z);
  if (Math.hypot(x, y) < 1e-12) return null;
  const k = redK(Math.round(Math.atan2(y, x) / PI12)), m = Math.hypot(x, y), [c, s] = cosSin(k);
  return Math.abs(m * rnum(c) - x) < 1e-9 && Math.abs(m * rnum(s) - y) < 1e-9 ? k : null;
}
/** |z|² quand c'est un entier ; sinon une fraction */
export const mod2Q = (z) => { const d = cmod2(z); if (!rrat(d)) throw new Error("|z|² irrationnel"); return d[0]; };

/* ---------- l'écriture : modes html, svg (mini-balisage de scène), tex ---------- */
const MOINS = (mode) => (mode === "tex" ? "-" : "−");
const IT = (mode) => (mode === "svg" ? "*i*" : mode === "tex" ? "i" : "<i>i</i>");
const RT = (m, mode) => (mode === "tex" ? `\\sqrt{${m}}` : `√${m}`);
/** un terme positif q·√m (m = 1 : un rationnel) */
function terme(q, m, mode) {
  const [n, d] = q, N = Math.abs(n);
  if (m === 1) return d === 1 ? String(N) : mode === "tex" ? `\\dfrac{${N}}{${d}}` : N === 1 && d === 2 ? "½" : `${N}/${d}`;
  if (mode === "tex") return d === 1 ? `${N === 1 ? "" : N}\\sqrt{${m}}` : `\\dfrac{${N === 1 ? "" : N}\\sqrt{${m}}}{${d}}`;
  return `${N === 1 ? "" : N}√${m}` + (d === 1 ? "" : `/${d}`);
}
const ROOTS = [1, 2, 3, 6];
const termes = (x) => x.map((q, i) => [q, ROOTS[i]]).filter(([q]) => q[0] !== 0);
/** un réel du corps : « −√3 », « 1 − √3 », « √3/2 » */
export function rStr(x, mode = "html") {
  const t = termes(x);
  if (!t.length) return "0";
  return t.map(([q, m], i) => (i ? ` ${q[0] < 0 ? MOINS(mode) : "+"} ` : q[0] < 0 ? MOINS(mode) : "") + terme(q, m, mode)).join("");
}
/** des parenthèses autour de s ; en tex, à la hauteur du contenu quand il porte une fraction */
const PAR = (s, mode) => (mode === "tex" && /\\d?frac/.test(s) ? `\\left(${s}\\right)` : `(${s})`);
/** le coefficient de i : sans parenthèses (un terme) ou entre parenthèses (plusieurs) ; renvoie { s, c } */
function coefIm(y, mode) {
  const t = termes(y), I = IT(mode);
  if (t.length > 1) {
    // tous les termes négatifs : le moins sort de la parenthèse (− (1 + √3)i)
    const tous = t.every(([q]) => q[0] < 0);
    return tous ? { s: MOINS(mode), c: `${PAR(rStr(rneg(y), mode), mode)}${I}` } : { s: "+", c: `${PAR(rStr(y, mode), mode)}${I}` };
  }
  const [q, m] = t[0], neg = q[0] < 0, [n, d] = q, N = Math.abs(n);
  let c;
  if (m === 1) c = N === d ? I : d === 1 ? `${N}${I}` : mode === "tex" ? `\\dfrac{${N}}{${d}}${I}` : N === 1 && d === 2 ? `½${I}` : `(${N}/${d})${I}`;
  else if (d === 1) c = mode === "tex" ? `${N === 1 ? "" : N}${I}\\sqrt{${m}}` : `${N === 1 ? "" : N}${I}√${m}`;
  else c = mode === "tex" ? `${terme(q, m, mode)}${I}` : `(${terme(q, m, mode)})${I}`;
  return { s: neg ? MOINS(mode) : "+", c };
}
/** « 3 + 2i », « −√3 − i », « (1 − √3) + (1 + √3)i », « −√2 + i√2 » */
export function zStr(z, mode = "html") {
  const hasRe = !rzero(z.re), hasIm = !rzero(z.im);
  if (!hasIm) return rStr(z.re, mode);
  const { s, c } = coefIm(z.im, mode);
  if (!hasRe) return (s === "+" ? "" : s) + c;
  const re = termes(z.re).length > 1 ? PAR(rStr(z.re, mode), mode) : rStr(z.re, mode);
  return `${re} ${s} ${c}`;
}
/** kπ/12 : « 5π/6 », « −π/4 », « 0 » ; en tex, \dfrac{-5\pi}{6} comme dans les sujets */
export function angStr(k, mode = "html") {
  if (k === 0) return "0";
  const g = pgcd(Math.abs(k), 12), n = Math.abs(k) / g, d = 12 / g, neg = k < 0;
  if (mode === "tex") return d === 1 ? `${neg ? "-" : ""}${n === 1 ? "" : n}\\pi` : `\\dfrac{${neg ? "-" : ""}${n === 1 ? "" : n}\\pi}{${d}}`;
  return `${neg ? "−" : ""}${n === 1 ? "" : n}π${d === 1 ? "" : `/${d}`}`;
}
/** le module √(n/d) écrit k√m/d : « √13 », « 2√2 », « √2/2 » (n/d = r2, un rationnel positif) */
export function modStr(r2, mode = "html") {
  const [n, d] = qa(r2), [k, m] = sqrtInt(n * d), g = pgcd(k, d), kk = k / g, dd = d / g;
  if (m === 1) return terme(Q(kk, dd), 1, mode);
  return terme(Q(kk, dd), m, mode);
}
/** e^{ikπ/12} : html « e<sup>i5π/6</sup> », svg « *e*^{*i*5π/6} », tex e^{i\frac{5\pi}{6}} */
export function expStr(k, mode = "html") {
  if (k === 0) return mode === "tex" ? "e^{0}" : mode === "svg" ? "*e*^{0}" : "<i>e</i><sup>0</sup>";
  const g = pgcd(Math.abs(k), 12), n = Math.abs(k) / g, d = 12 / g, neg = k < 0;
  if (mode === "tex") return `e^{${neg ? "-" : ""}i${d === 1 ? `${n === 1 ? "" : n}\\pi` : `\\frac{${n === 1 ? "" : n}\\pi}{${d}}`}}`;
  const a = `${neg ? "−" : ""}${mode === "svg" ? "i" : IT(mode)}${n === 1 ? "" : n}π${d === 1 ? "" : `/${d}`}`;
  return mode === "svg" ? `*e*^{${a}}` : `<i>e</i><sup>${a}</sup>`;
}
/** la forme exponentielle r e^{iθ} complète : « 2e^{-i\frac{5\pi}{6}} » */
export const polStr = (r2, k, mode = "html") => `${(Number(qnum(r2)) === 1 ? "" : modStr(r2, mode))}${expStr(k, mode)}`;
