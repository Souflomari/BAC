/* eslint-disable */
// @ts-nocheck
/**
 * Scène de « Fonction réciproque, Rolle et accroissements finis » : `toile` (copie adaptée de la scène du même
 * nom de la leçon « Les suites numériques »), l'escalier de u_{n+1} = w(u_n) entre la courbe de w et la droite
 * y = x, et la jauge des écarts |u_n − α|, une barre par terme. Un repère orthonormé ; jeu unique, w(x) = √(x + 2),
 * α = 2, u₀ = 0. Aucune couleur écrite en dur : les classes de pilote.css seulement ; toutes les positions sont
 * calculées par reciproque-outils.js.
 */
import { fr, ent, fW, SUITE } from "./reciproque-outils";

const TP = { x0: 520, x1: 950, y0: 140, y1: 590 };
const W = { x0: -0.2, x1: 2.6, y0: -0.2, y1: 2.6 };
const NB = 6;                                           // les barres de la jauge : u₀ à u₅

export function scenesB(ctx, O) {
const { E, clamp, show, scene, defs } = ctx;
const { fx, setFx, titre } = O;
E("rect", { x: TP.x0, y: TP.y0 - 6, width: TP.x1 - TP.x0, height: TP.y1 - TP.y0 + 12 }, E("clipPath", { id: "rc-clip-t" }, defs));
const U = Math.min((TP.x1 - TP.x0) / (W.x1 - W.x0), (TP.y1 - TP.y0) / (W.y1 - W.y0));
const ox = TP.x0 + ((TP.x1 - TP.x0) - U * (W.x1 - W.x0)) / 2, oy = TP.y1 - ((TP.y1 - TP.y0) - U * (W.y1 - W.y0)) / 2;
const X = (x) => ox + U * (x - W.x0), Y = (y) => oy - U * (y - W.y0);
const c3 = (v) => { const r = Number(v.toFixed(3)); return fr(r, (String(r).split(".")[1] || "").length); };

scene("toile", {
  p: { cb: 0, diag: 0, k: 0, gk: 0, al: 0 },
  build(g) {
    this.ti = titre(g, "Une suite", "*u*_{*n*+1} = √(*u*_{*n*} + 2), *u*_{0} = 0");
    this.axX = E("line", { class: "k-dim", "stroke-width": 1.6, x1: X(W.x0), x2: X(W.x1), y1: Y(0), y2: Y(0) }, g);
    this.axY = E("line", { class: "k-dim", "stroke-width": 1.6, x1: X(0), x2: X(0), y1: Y(W.y0), y2: Y(W.y1) }, g);
    [0, 1, 2].forEach((v) => {
      if (v) { E("line", { class: "k-dim", x1: X(v), x2: X(v), y1: Y(0), y2: Y(0) + 6 }, g); fx(g, X(v), Y(0) + 28, String(v), "t-tick s-dim", "middle"); E("line", { class: "k-dim", x1: X(0) - 6, x2: X(0), y1: Y(v), y2: Y(v) }, g); fx(g, X(0) - 12, Y(v) + 5, String(v), "t-tick s-dim", "end"); }
    });
    const cg = E("g", { "clip-path": "url(#rc-clip-t)" }, g);
    this.dg = E("line", { class: "k-dim", "stroke-dasharray": "10 7", "stroke-width": 2.4, x1: X(W.x0), y1: Y(W.x0), x2: X(W.x1), y2: Y(W.x1) }, cg);
    let d = "";
    for (let i = 0; i <= 160; i++) { const x = -2 + ((W.x1 + 2) * i) / 160; d += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(fW(x)).toFixed(1); }
    this.cv = E("path", { class: "k-ink nofill", "stroke-width": 3.4, pathLength: 1000, "stroke-dasharray": "1000 1000", d }, cg);
    this.ecV = E("path", { class: "k-a nofill", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, cg);
    this.ecH = E("path", { class: "k-a nofill", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": "12 8" }, cg);
    this.cvT = fx(g, X(2.2), Y(fW(2.2)) - 18, "*y* = *w*(*x*)", "t-lab2 s-ink rc-halo", "start");
    this.dgT = fx(g, X(2.0) + 14, Y(2.0) + 34, "*y* = *x*", "t-lab2 s-ink rc-halo", "start");
    this.fp = E("circle", { cx: X(SUITE.al), cy: Y(SUITE.al), r: 9, class: "s-bg k-ink", "stroke-width": 4 }, g);
    this.fpT = fx(g, X(SUITE.al) - 14, Y(SUITE.al) - 16, `*α* = ${ent(SUITE.al)}`, "t-lab2 s-ink rc-halo", "end");
    // la jauge des écarts, à gauche : une barre par terme
    this.jg = E("g", {}, g);
    this.jT = fx(this.jg, 70, 176, `écart |*u*_{*n*} − ${ent(SUITE.al)}|`, "t-lab2 s-ink");
    this.jR = Array.from({ length: NB }, (_, i) => {
      const gg = E("g", {}, this.jg), y = 232 + 56 * i;
      return { g: gg, l: fx(gg, 70, y + 6, `*u*_{${i}}`, "t-lab s-ink"), b: E("rect", { x: 122, y: y - 12, height: 20, width: 2, class: "s-ink" }, gg), v: fx(gg, 130, y + 6, "", "t-lab s-ink") };
    });
    this.tm = Array.from({ length: 3 }, (_, i) => fx(g, 0, 0, `*u*_{${i}}`, "t-lab2 s-ink rc-halo", "middle"));
  },
  render() {
    const p = this.p, fi = (v) => v.toFixed(1), u = SUITE.u;
    this.cv.style.strokeDashoffset = 1000 * (1 - p.cb); show(this.cv, p.cb > 0 ? 1 : 0); show(this.cvT, clamp(p.cb * 2 - 1, 0, 1));
    show(this.dg, p.diag); show(this.dgT, p.diag);
    show(this.fp, p.al); show(this.fpT, p.al);
    // l'escalier : de (u_k ; 0) à (u_k ; w(u_k)), puis (w(u_k) ; w(u_k)) sur la droite
    const V = [[u[0], 0]];
    for (let i = 0; i < 6; i++) { V.push([u[i], fW(u[i])]); V.push([u[i + 1], u[i + 1]]); }
    const t = clamp(2 * p.k, 0, V.length - 1), full = Math.floor(t), rem = t - full;
    const sg = (a, b) => "M" + fi(X(a[0])) + " " + fi(Y(a[1])) + "L" + fi(X(b[0])) + " " + fi(Y(b[1]));
    let dV = "", dH = "";
    for (let i = 1; i <= full && i < V.length; i++) { if (i % 2) dV += sg(V[i - 1], V[i]); else dH += sg(V[i - 1], V[i]); }
    if (rem > 0 && full < V.length - 1) { const a = V[full], b = V[full + 1], q = [a[0] + (b[0] - a[0]) * rem, a[1] + (b[1] - a[1]) * rem]; if ((full + 1) % 2) dV += sg(a, q); else dH += sg(a, q); }
    this.ecV.setAttribute("d", dV); this.ecH.setAttribute("d", dH); show(this.ecV, t > 0 ? 1 : 0); show(this.ecH, t > 0 ? 1 : 0);
    // les termes u₀, u₁, u₂ sur l'axe, quand l'escalier les a atteints
    this.tm.forEach((q, i) => { q.setAttribute("x", fi(X(u[i]))); q.setAttribute("y", fi(Y(0) + 56)); show(q, i <= Math.floor(p.k + 1e-9) && p.k > 0 ? 1 : 0); });
    // la jauge
    const vmax = SUITE.ecarts[0] || 1;
    this.jR.forEach((q, i) => {
      const a = clamp(p.gk - i, 0, 1), w = Math.max(2, 300 * (SUITE.ecarts[i] / vmax) * a);
      q.b.setAttribute("width", fi(w)); q.b.setAttribute("class", i === Math.floor(p.gk - 1e-9) && p.gk > 0 ? "s-a" : "s-ink");
      q.v.setAttribute("x", fi(134 + w)); setFx(q.v, c3(SUITE.ecarts[i])); show(q.g, a);
    });
    show(this.jg, p.gk > 0 || p.gj ? 1 : 0);
  },
});
}
