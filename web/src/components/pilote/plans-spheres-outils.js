/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Plans et sphères » (plan : docs/refonte/specs/geometrie-plans-spheres.md) : données et calculs.
 *
 * Tout nombre affiché par la leçon, ses scènes et ses exercices sort d'ici. Les calculs sont exacts : des fractions
 * [n, d] réduites et des racines simplifiées, jamais des décimaux arrondis. Le fichier s'importe aussi depuis Node.
 */
import { outilsMvt } from "./mouvement-plan-outils.js";

/* ---------- nombres exacts ---------- */
export const pgcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
export const Q = (n, d = 1) => { if (Array.isArray(n)) return n; const g = pgcd(n, d) * (d < 0 ? -1 : 1); return [n / g || 0, d / g]; };
export const qadd = (a, b) => { a = Q(a); b = Q(b); return Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); };
export const qmul = (a, b) => { a = Q(a); b = Q(b); return Q(a[0] * b[0], a[1] * b[1]); };
export const qdiv = (a, b) => { a = Q(a); b = Q(b); return Q(a[0] * b[1], a[1] * b[0]); };
export const num = (q) => (Array.isArray(q) ? q[0] / q[1] : q);
/** « −2/5 », « 3 » : signe moins typographique */
export const sq = (q) => { q = Q(q); return `${q[0] < 0 ? "−" : ""}${Math.abs(q[0])}${q[1] === 1 ? "" : `/${q[1]}`}`; };
export const texq = (q) => { q = Q(q); return `${q[0] < 0 ? "-" : ""}${q[1] === 1 ? Math.abs(q[0]) : `\\dfrac{${Math.abs(q[0])}}{${q[1]}}`}`; };
/** √n = k√m, m sans facteur carré */
export const racine = (n) => { let k = 1, m = n; for (let i = Math.floor(Math.sqrt(n)); i > 1; i--) if (m % (i * i) === 0) { k *= i; m /= i * i; i = Math.floor(Math.sqrt(m)) + 1; } return { k, m }; };
export const srac = (n) => { if (n === 0) return "0"; const { k, m } = racine(n); return m === 1 ? String(k) : `${k === 1 ? "" : k}√${m}`; };
export const texrac = (n) => { if (n === 0) return "0"; const { k, m } = racine(n); return m === 1 ? String(k) : `${k === 1 ? "" : k}\\sqrt{${m}}`; };

/* ---------- vecteurs, plans, droites, sphères (entiers ou fractions) ---------- */
export const vec = (A, B) => A.map((a, i) => qnet(qadd(B[i], qmul(-1, a))));
const qnet = (q) => (q[1] === 1 ? q[0] : q);
export const sca = (u, v) => qnet(u.reduce((s, x, i) => qadd(s, qmul(x, v[i])), Q(0)));
export const norme2 = (u) => sca(u, u);
export const norme = (u) => Math.sqrt(num(norme2(u)));
export const long = (u) => srac(norme2(u));
/** le plan par A, de vecteur normal n : [a, b, c, d] */
export const planPar = (A, n) => [...n, -sca(A, n)];
export const val = (M, P) => qnet(qadd(sca(M, P.slice(0, 3)), P[3]));
/** la distance de M au plan : { h : |valeur|, n2 : ‖n⃗‖² } ; elle vaut h/√n2 */
export const distPlan = (M, P) => { const v = num(val(M, P)); return { h: Math.abs(v), n2: norme2(P.slice(0, 3)), v, d: Math.abs(v) / norme(P.slice(0, 3)) }; };
/** le paramètre t et le pied H de la perpendiculaire au plan issue de M */
export const pied = (M, P) => { const n = P.slice(0, 3), t = qdiv(qmul(-1, val(M, P)), norme2(n)); return { t: qnet(t), H: M.map((m, i) => qnet(qadd(m, qmul(t, n[i])))) }; };
/** x² + y² + z² + ax + by + cz + d = 0 : centre et R² (qui peut être négatif) */
export const sphereDe = (a, b, c, d) => { const O = [a, b, c].map((k) => qnet(Q(-k, 2))); return { O, R2: qnet(qadd(norme2(O), -d)) }; };
export const coupe = (P, S) => { const { d } = distPlan(S.O, P), r2 = S.R * S.R - d * d; return { d, r2: Math.abs(r2) < 1e-9 ? 0 : r2, H: pied(S.O, P).H }; };
/** la droite A + t·u et la sphère (centre O, R²) : les coefficients de l'équation en t */
export const droiteSphere = (A, u, S) => { const w = vec(S.O, A); return { a: norme2(u), b: 2 * sca(u, w), c: norme2(w) - S.R2 }; };

/* ---------- écritures ---------- */
export const co = (M) => `(${M.map(sq).join(" ; ")})`;
export const texco = (M) => { const f = M.some((x) => Q(x)[1] !== 1); return `${f ? "\\left" : ""}(${M.map(texq).join("\\,;\\,")}${f ? "\\right" : ""})`; };
/** « x − 2y + 2z − 5 = 0 » ; `f` met en forme la lettre (*x* dans une scène, x en TeX) */
export const ligne = (coefs, f = (l) => `*${l}*`, moins = "−") => {
  const L = ["x", "y", "z", ""], out = [];
  coefs.forEach((c, i) => {
    if (!c) return;
    const a = Math.abs(c), m = L[i] ? `${a === 1 ? "" : a}${f(L[i])}` : String(a);
    out.push(out.length ? `${c < 0 ? moins : "+"} ${m}` : `${c < 0 ? moins : ""}${m}`);
  });
  return out.join(" ") || "0";
};
export const eqPlan = (P) => `${ligne(P)} = 0`;
export const texPlan = (P) => `${ligne(P, (l) => l, "-")}=0`;
/** une coordonnée de droite : « 5 + *t* », « −3 − 2*t* », « 1 » */
export const affine = (p, k, f = (l) => `*${l}*`, moins = "−") => {
  const P = Q(p), neg = P[0] < 0, a = P[1] === 1 ? Math.abs(P[0]) : `${Math.abs(P[0])}/${P[1]}`, kk = Math.abs(k);
  const pt = `${kk === 1 ? "" : kk}${f("t")}`;
  if (!k) return `${neg ? moins : ""}${a}`;
  if (!P[0]) return `${k < 0 ? moins : ""}${pt}`;
  return `${neg ? moins : ""}${a} ${k < 0 ? moins : "+"} ${pt}`;
};
export const texDroite = (A, u, avecT = true) => `\\left\\{\\begin{array}{l}${["x", "y", "z"].map((l, i) => `${l}=${affine(A[i], u[i], (x) => x, "-")}`).join("\\\\ ")}\\end{array}\\right.${avecT ? "\\ (t\\in\\mathbb{R})" : ""}`;
/** (x − 2)² + … : un carré du centre c */
export const carre = (l, c, f = (x) => `*${x}*`, moins = "−", exp = "²") => (c ? `(${f(l)} ${c < 0 ? "+" : moins} ${Math.abs(c)})${exp}` : `${f(l)}${exp}`);
export const eqSphere = (O, R2) => `${["x", "y", "z"].map((l, i) => carre(l, O[i])).join(" + ")} = ${sq(R2)}`;
export const texSphere = (O, R2) => `${["x", "y", "z"].map((l, i) => carre(l, O[i], (x) => x, "-", "^2")).join("+")}=${R2}`;
/** la forme développée : [a, b, c, d] → « x² + y² + z² − 4x + 2y − 6z + 5 = 0 » */
export const eqDev = (k) => { const s = ligne(k); return `*x*² + *y*² + *z*² ${s[0] === "−" ? `− ${s.slice(1)}` : `+ ${s}`} = 0`; };
export const texDev = (k) => { const s = ligne(k, (l) => l, "-"); return `x^2+y^2+z^2${s[0] === "-" ? s : `+${s}`}=0`; };

/* ---------- les données de la leçon ---------- */
export const SAV = { A: [1, 2, 3], B: [3, 3, 5] };
export const ORANGE = { R: 5, d: 3, r: 4, demi: 2.5 };
export const SC = { u: [2, -1, 2], v: [1, 4, 1] };
/** le plan qui sert des étapes 6 à 16 */
export const PLAN = { A: [1, 0, 2], n: [1, -2, 2], M: [3, 2, 3], C: [5, -3, 6], E: [1, 0, -1], P: planPar([1, 0, 2], [1, -2, 2]) };
export const AM = vec(PLAN.A, PLAN.M);
export const PC = pied(PLAN.C, PLAN.P);
export const DC = distPlan(PLAN.C, PLAN.P), DE = distPlan(PLAN.E, PLAN.P);
export const DEUX = { P: [1, 2, 1, 0], P2: [1, 0, -1, 3] };
export const RAP = { P: [1, 2, 2, -1], O: [3, 2, 0] };
export const SPH = { O: [1, -2, 0], R: 3 };
export const DEV = { k: [-4, 2, -6, 5], ...sphereDe(-4, 2, -6, 5) };
export const VIDE = { k: [-2, 0, 0, 4], ...sphereDe(-2, 0, 0, 4) };
/* SExp 2024 N, exercice 2 (docs/sujets/maths/geometrie-espace.md) */
export const N24 = { A: [-1, 0, -1], B: [1, 2, -1], n: [2, -2, 1], O: [2, -1, 0], R: 5, P: planPar([-1, 0, -1], [2, -2, 1]) };
export const N24C = coupe(N24.P, N24), N24H = pied(N24.O, N24.P);
/* SExp 2018 N, exercice 1 : (Δ) passe par Ω et elle est orthogonale à (ABC) */
export const N18 = { P: [2, 2, 1, 6], O: [1, 0, 1], R: 5 };
export const N18C = coupe(N18.P, N18), N18H = pied(N18.O, N18.P);
/* SExp 2018 R, exercice 1 */
export const R18 = { A: [-1, 0, 3], n: [4, 0, -3], O: [2, 1, 2], R: 3, P: planPar([-1, 0, 3], [4, 0, -3]) };
export const R18H = pied(R18.O, R18.P), R18D = distPlan(R18.O, R18.P);
/* SExp 2024 R, exercice 1 ; SExp 2023 R, exercice 2 */
export const R24 = { A: [1, 1, 0], O: [-1, 1, -2], R: 3 };
export const R23 = { ABC: [1, 2, 2, -8], O: [1, -1, 0], D: [-1, -3, 1], B: [-2, 0, 5], C: [4, -5, 7] };
export const R23Q = planPar(R23.D, vec(R23.O, R23.D)).map((x) => -x);

/* ---------- la figure `mat` : le plan des étapes 6 à 16, vu le long du sol ----------
   Une base orthonormée du plan (e1 le long de AM⃗, e2) et la normale : les positions dessinées sont les vraies,
   en unités de ‖n⃗‖ = 3. `place(M)` rend [u, v, h] : deux coordonnées au sol, une hauteur. */
const n3 = PLAN.n.map((x) => x / 3), e1 = AM.map((x) => x / 3);
const e2 = [n3[1] * e1[2] - n3[2] * e1[1], n3[2] * e1[0] - n3[0] * e1[2], n3[0] * e1[1] - n3[1] * e1[0]];
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
export const place = (M) => { const w = M.map((m, i) => (num(m) - PLAN.A[i]) / 3); return [dot(w, e1), dot(w, e2), dot(w, n3)]; };

/* ---------- les textes de scène : la flèche des vecteurs, à une ou deux lettres ---------- */
export function outilsPS(ctx) {
  const O = outilsMvt(ctx), { E } = ctx, MARQUE = "\uE000";
  /** « *AM⃗* » : la flèche d'un vecteur à deux lettres, plus longue que celle du kit, posée au-dessus des deux */
  function longues(t) {
    const fs = t.__fs || 31;
    for (const sp of Array.from(t.querySelectorAll("tspan"))) {
      const txt = sp.textContent || "";
      if (!txt.includes(MARQUE)) continue;
      sp.textContent = txt.replace(MARQUE, ""); sp.setAttribute("font-style", "normal");
      const suiv = sp.nextSibling;
      t.insertBefore(E("tspan", { text: "→", dx: (-1.58 * fs).toFixed(1), dy: (-0.8 * fs).toFixed(1), "font-size": (0.95 * fs).toFixed(1), textLength: (1.4 * fs).toFixed(1), lengthAdjust: "spacingAndGlyphs" }, t), suiv);
      if (suiv) { suiv.setAttribute("dy", (Number(suiv.getAttribute("dy") || 0) + 0.8 * fs).toFixed(1)); suiv.setAttribute("dx", (0.18 * fs).toFixed(1)); }
    }
  }
  const marquer = (s) => String(s).replace(/\*([A-ZΩ]{2})⃗\*/g, `*$1${MARQUE}*`);
  function setFx(t, str) { const s = marquer(str || ""); if (t.__m === s) return; t.__m = s; O.setFx(t, s); longues(t); }
  function lab(parent, x, y, str, cls = "nw-l s-ink", anchor = "start") { const t = O.lab(parent, x, y, "", cls, anchor, 31); setFx(t, str); return t; }
  function titre(g, a = "", b = "") {
    const T = lab(g, 500, 48, a, "nw-t s-ink", "middle"), S = lab(g, 500, 88, b, "nw-s s-c", "middle");
    return { T, S, set(x, y) { setFx(T, x); setFx(S, y); } };
  }
  return { ...O, setFx, lab, titre };
}
