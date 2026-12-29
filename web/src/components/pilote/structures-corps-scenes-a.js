/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Anneaux, corps, espaces vectoriels », première partie : `table` (la table de × modulo n, d'après `tables` de « Lois
 * et groupes » et `grille` du dénombrement), `plan` (un repère, des flèches, une droite, des points, d'après `plan` des leçons sur
 * les complexes) et `axes` (deux droites graduées, d'après « Lois et groupes »). Aucune couleur écrite en dur.
 *
 * L'image est une fonction pure des paramètres.
 *   · `table` : n (le module), dg (le nombre de cases de la diagonale remplies), full (toute la table), hi (« 0 » ou « 1 » : la
 *     valeur cherchée, encadrée), ro (la diagonale égale à son en-tête, encadrée), lg, lo ;
 *   · `plan` : vue, noms (« xy » ou « IK »), vec (les flèches), pts (les points nommés), pv (les groupes visibles), gr (le
 *     quadrillage fabriqué par u et v), vx et vy (le vecteur v, qui peut s'aligner sur u), ent (les points entiers), dr et t (les
 *     deux droites a = ±√t b), cb (les trois ensembles de `sous-espace`), lg, lo ;
 *   · `pz` ne dessine rien : le faire varier tient l'image immobile (une pause dans une révélation) ;
 *   · `axes` : k (l'application), pt (les points de l'axe du haut), ht (l'axe du haut et les flèches), lg, lo.
 * Garde (M9) : ce qui répond n'est pas montré avant la réponse : dg, full, ro, gr, dr, cb, ht et lo valent 0 dans `set`.
 */
import { U } from "./structures-corps-outils";

export function scenesA(ctx, O) {
const { E, show, scene, clamp, defs } = ctx;
const { titre, tx, setFx } = O;
const u01 = (v) => clamp(v, 0, 1), f1 = (v) => v.toFixed(1), moins = (v) => String(v).replace("-", "−");
const at = (e, x, y) => { e.setAttribute("x", f1(x)); e.setAttribute("y", f1(y)); };

/* ---------- la table de × modulo n ---------- */
scene("table", {
  p: { n: 6, dg: 0, full: 0, pz: 0, hi: "", ro: 0, lg: "", lo: 0, ti: "", su: "" },
  build(g) {
    this.ti = titre(g, "", "");
    this.x = tx(g, 0, 0, "×", 32, "s-dim", "middle");
    this.hc = Array.from({ length: 9 }, () => tx(g, 0, 0, "", 32, "s-ink sg-f", "middle"));
    this.hr = Array.from({ length: 9 }, () => tx(g, 0, 0, "", 32, "s-ink sg-f", "middle"));
    this.C = Array.from({ length: 81 }, () => ({ r: E("rect", { rx: 5, class: "cell", "stroke-width": 1.5 }, g), t: tx(g, 0, 0, "", 32, "s-ink", "middle") }));
    this.L = tx(g, 500, 684, "", 32, "s-ink sg-f", "middle");
  },
  render() {
    const p = this.p, n = Math.round(p.n), w = Math.min(96, 860 / (n + 1)), h = Math.min(76, 536 / (n + 1)), x0 = 500 - ((n + 1) * w) / 2, y0 = 112;
    const cx = (c) => x0 + (c + 1.5) * w, cy = (r) => y0 + (r + 1.5) * h;
    this.ti.set(p.ti, p.su); at(this.x, x0 + w / 2, y0 + h / 2 + 11);
    [this.hc, this.hr].forEach((L, z) => L.forEach((t, i) => { if (z) at(t, x0 + w / 2, cy(i) + 11); else at(t, cx(i), y0 + h / 2 + 11); setFx(t, i < n ? String(i) : ""); }));
    this.C.forEach((c, i) => {
      const r = Math.floor(i / 9), q = i % 9, on = r < n && q < n; show(c.r, on ? 1 : 0); show(c.t, 0); if (!on) return;
      const v = (r * q) % n, dia = r === q;
      const o = Math.max(dia ? u01(p.dg - r) : 0, u01(p.full * (n + 2) - r));
      c.r.setAttribute("x", f1(cx(q) - w / 2 + 2)); c.r.setAttribute("y", f1(cy(r) - h / 2 + 2)); c.r.setAttribute("width", f1(w - 4)); c.r.setAttribute("height", f1(h - 4));
      const fort = (p.hi !== "" && r > 0 && q > 0 && String(v) === p.hi && o > 0.9) || (dia && v === r && p.ro > 0.5);
      c.r.setAttribute("class", `cell${fort ? " hl-a" : ""}`); c.r.style.strokeWidth = fort ? "5px" : ""; show(c.r, dia || o > 0 || p.full > 0 || p.dg < 0.01 ? 1 : 0.45);
      at(c.t, cx(q), cy(r) + 11); setFx(c.t, String(v)); show(c.t, o);
    });
    setFx(this.L, p.lg); show(this.L, p.lo);
  },
});

/* ---------- le plan ---------- */
const BO = { x0: 60, x1: 940, y0: 112, y1: 628 };
const VUES = {
  loin: [-3, 9, -1, 10], pres: [-5, 5, -3, 3], croix: [-1, 8, -1, 5], ligne: [-3, 7, -2, 7], base: [-3, 8, -3, 11], entiers: [-9, 9, -5, 5],
};
const vec = (x, y, nom, g, o = {}) => ({ a: o.a || [0, 0], b: [x, y], nom, g, ...o });
const VECS = {
  comb: [vec(1, 2, "*u*", 0, { p: "l" }), vec(3, 5, "*v*", 0, { p: "r" }), vec(2, 4, "2*u*", 1, { p: "l", fin: 1 }), vec(5, 9, "*v*", 2, { a: [2, 4], p: "r", mi: 1, fin: 1 })],
  align: [vec(1, 2, "*u*", 0, { p: "l" }), vec(0, 0, "*v*", 0, { mob: 1, p: "r" })],
  trois: [vec(1, 0, "*e*_{1}", 0, { p: "d" }), vec(0, 1, "*e*_{2}", 0, { p: "l" }), vec(2, 3, "*w*", 0, { p: "r" }), vec(2, 0, "2*e*_{1}", 1, { p: "d", fin: 1 }), vec(2, 3, "3*e*_{2}", 2, { a: [2, 0], p: "r", mi: 1, fin: 1 })],
  base: [vec(1, 2, "*u*", 0, { p: "l" }), vec(3, 5, "*v*", 0, { p: "r" }), vec(-1, -2, "−*u*", 2, { p: "l", fin: 1 }), vec(5, 8, "2*v*", 3, { a: [-1, -2], p: "r", mi: 1, fin: 1 })],
  ik: [vec(1, 0, "I", 0, { p: "d" }), vec(0, 1, "*K*", 0, { p: "l" })],
  ik23: [vec(1, 0, "I", 0, { p: "d" }), vec(0, 1, "*K*", 0, { p: "l" }), vec(2, 0, "2I", 1, { p: "d", fin: 1 }), vec(2, 3, "3*K*", 2, { a: [2, 0], p: "r", mi: 1, fin: 1 })],
};
const PTS = {
  demi: [{ x: 1, y: 1, nom: "(1, 1)", g: 1, p: "ur" }, { x: 0.5, y: 0.5, nom: "(1/2, 1/2)", g: 1, p: "r" }],
  cibles: [{ x: 3, y: 6, nom: "(3, 6)", g: 1, p: "l" }, { x: 3, y: 5, nom: "(3, 5)", g: 1, p: "r" }, { x: 2, y: 1, nom: "(2, 1)", g: 1, p: "r" }],
  comb: [{ x: 5, y: 9, nom: "2*u* + *v*", g: 2, p: "r" }],
  ik23: [{ x: 2, y: 3, nom: "2I + 3*K*", g: 2, p: "r" }],
  w: [{ x: 5, y: 8, nom: "*w*", g: 0, p: "r" }],
  zeros: [{ x: 1, y: 1, nom: "I + *K*", g: 1, p: "dr" }, { x: 1, y: -1, nom: "I − *K*", g: 1, p: "db" }],
  pres: [{ x: 0, y: 0, nom: "O", g: 0, p: "dl" }, { x: 2, y: 1, nom: "M(2, 1)", g: 2, p: "dr" }, { x: 7, y: 4, nom: "M(7, 4)", g: 3, p: "ul" }],
  double: [{ x: -2, y: -1, nom: "(−2, −1)", g: 3, p: "dr" }, { x: -4, y: -2, nom: "(−4, −2)", g: 3, p: "d" }],
};
const POS = { r: [16, 10, "start"], l: [-16, -4, "end"], u: [0, -20, "middle"], d: [0, 42, "middle"], ur: [14, -14, "start"], ul: [-10, -16, "end"], dr: [14, 38, "start"], dl: [-12, 38, "end"], db: [0, 44, "end"] };
E("rect", { x: BO.x0, y: BO.y0, width: BO.x1 - BO.x0, height: BO.y1 - BO.y0 }, E("clipPath", { id: "sc-clip" }, defs));
[["sc-fl", "s-ink"], ["sc-fla", "s-a"]].forEach(([id, c]) => E("path", { d: "M0 0L10 5L0 10z", class: c }, E("marker", { id, viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "4", markerHeight: "4", orient: "auto" }, defs)));
scene("plan", {
  p: { vue: "pres", noms: "xy", vec: "", pts: "", pv: 0, pz: 0, gr: 0, vx: 3, vy: 5, ent: 0, dr: 0, t: 1, cb: 0, lg: "", lo: 0, ti: "", su: "" },
  build(g) {
    this.ti = titre(g, "", "");
    const c = E("g", { "clip-path": "url(#sc-clip)" }, g);
    this.gr = Array.from({ length: 34 }, () => E("line", { class: "k-dim", "stroke-width": 2 }, c));
    this.pe = Array.from({ length: 209 }, () => E("circle", { r: 4, class: "s-dim" }, c));
    this.ax = [0, 1].map(() => E("line", { class: "k-ink", "stroke-width": 2.4 }, g));
    this.dr = [0, 1].map(() => E("line", { class: "k-a", "stroke-width": 4 }, c));
    this.cb = [E("line", { class: "k-a", "stroke-width": 4 }, c), E("line", { class: "k-ink", "stroke-width": 4, "stroke-dasharray": "10 8" }, c), E("path", { class: "k-ink nofill", "stroke-width": 4 }, c)];
    this.nx = [0, 1].map(() => tx(g, 0, 0, "", 30, "s-dim sc-halo", "middle"));
    this.gx = Array.from({ length: 20 }, () => tx(g, 0, 0, "", 28.4, "s-dim sc-halo", "middle"));
    this.V = Array.from({ length: 5 }, () => ({ l: E("line", { "stroke-width": 5, "stroke-linecap": "butt" }, g), t: tx(g, 0, 0, "", 32, "s-ink sg-f sc-halo", "middle") }));
    this.P = Array.from({ length: 3 }, () => ({ c: E("circle", { r: 9, class: "s-ink" }, g), t: tx(g, 0, 0, "", 30, "s-ink sg-f sc-halo", "middle") }));
    this.L = tx(g, 500, 676, "", 32, "s-ink sg-f", "middle");
  },
  render() {
    const p = this.p, [x0, x1, y0, y1] = VUES[p.vue], k = Math.min((BO.x1 - BO.x0) / (x1 - x0), (BO.y1 - BO.y0) / (y1 - y0));
    const ox = 500 - (k * (x0 + x1)) / 2, oy = (BO.y0 + BO.y1) / 2 + (k * (y0 + y1)) / 2, X = (a) => ox + k * a, Y = (b) => oy - k * b;
    const f = (g) => u01(p.pv - g + 1), trait = (e, a, b, c, d) => { e.setAttribute("x1", f1(X(a))); e.setAttribute("y1", f1(Y(b))); e.setAttribute("x2", f1(X(c))); e.setAttribute("y2", f1(Y(d))); };
    this.ti.set(p.ti, p.su);
    const gx0 = (BO.x0 - ox) / k, gx1 = (BO.x1 - ox) / k; trait(this.ax[0], gx0, 0, gx1, 0); trait(this.ax[1], 0, (oy - BO.y1) / k, 0, (oy - BO.y0) / k);
    const IK = p.noms === "IK"; setFx(this.nx[0], IK ? "*a*, sur I" : "*x*"); setFx(this.nx[1], IK ? "*b*, sur *K*" : "*y*");
    this.nx[0].setAttribute("text-anchor", "end"); at(this.nx[0], BO.x1, Y(0) - 14); this.nx[1].setAttribute("text-anchor", "start"); at(this.nx[1], X(0) + 14, BO.y0 + 26);
    // des repères tous les un ou deux, seulement sans flèche posée sur l'axe
    const pas = x1 - x0 > 9 ? 2 : 1, muet = /^(ik|ik23|trois)$/.test(p.vec) || p.pts === "zeros";
    this.gx.forEach((t, i) => { const h = i < 11, v = h ? (i - 4) * pas : (i - 13) * pas, ok = !muet && v && !(p.vec === "base" && v === -2) && (h ? v > x0 && v < x1 - 0.6 : v > y0 && v < y1 - 0.6); setFx(t, ok ? moins(v) : ""); if (!ok) return; if (h) { t.setAttribute("text-anchor", "middle"); at(t, X(v), Y(0) + 32); } else { t.setAttribute("text-anchor", "end"); at(t, X(0) - 12, Y(v) + 10); } });
    // le quadrillage de u et v : les droites su + ℝv et sv + ℝu ; quand v s'aligne sur u, tout s'écrase sur une droite
    this.gr.forEach((e, i) => { const s = (i % 17) - 8, [a, b] = i < 17 ? [U, [p.vx, p.vy]] : [[p.vx, p.vy], U]; trait(e, s * a[0] - 30 * b[0], s * a[1] - 30 * b[1], s * a[0] + 30 * b[0], s * a[1] + 30 * b[1]); show(e, p.gr * 0.75); });
    this.pe.forEach((e, i) => { const a = (i % 19) - 9, b = Math.floor(i / 19) - 5; e.setAttribute("cx", f1(X(a))); e.setAttribute("cy", f1(Y(b))); show(e, a > x0 && a < x1 && b > y0 && b < y1 ? p.ent : 0); });
    const m = 1 / Math.sqrt(Math.max(p.t, 0.01)); this.dr.forEach((e, i) => { const s = i ? -m : m; trait(e, -20, -20 * s, 20, 20 * s); show(e, p.dr); });
    trait(this.cb[0], -20, 10, 20, -10); trait(this.cb[1], -20, 10.5, 20, -9.5);
    let d = ""; for (let i = 0; i <= 60; i++) { const y = -4 + (8 * i) / 60; d += `${i ? "L" : "M"}${f1(X(-2 * y * y))} ${f1(Y(y))}`; } this.cb[2].setAttribute("d", d);
    this.cb.forEach((e, i) => show(e, u01(p.cb - i)));
    const VS = VECS[p.vec] || [];
    this.V.forEach((o, i) => {
      const w = VS[i]; if (!w) { show(o.l, 0); show(o.t, 0); return; }
      const [ax, ay] = w.a, [bx, by] = w.mob ? [p.vx, p.vy] : w.b, q = f(w.g), ex = ax + (bx - ax) * (w.g ? q : 1), ey = ay + (by - ay) * (w.g ? q : 1);
      trait(o.l, ax, ay, ex, ey); o.l.setAttribute("class", w.fin ? "k-a" : "k-ink"); o.l.setAttribute("marker-end", q > 0.05 ? `url(#${w.fin ? "sc-fla" : "sc-fl"})` : ""); show(o.l, q > 0.02 ? 1 : 0);
      const [dx, dy, an] = POS[w.mob && p.vx < 0 ? "ul" : w.p || "r"], [lx, ly] = w.mi ? [(ax + bx) / 2, (ay + by) / 2] : [bx, by]; setFx(o.t, w.nom); o.t.setAttribute("text-anchor", an); at(o.t, X(lx) + dx, Y(ly) + dy); show(o.t, u01(q * 3 - 2));
    });
    const PS = PTS[p.pts] || [];
    this.P.forEach((o, i) => { const w = PS[i]; if (!w) { show(o.c, 0); show(o.t, 0); return; } const [dx, dy, an] = POS[w.p]; o.c.setAttribute("cx", f1(X(w.x))); o.c.setAttribute("cy", f1(Y(w.y))); setFx(o.t, w.nom); o.t.setAttribute("text-anchor", an); at(o.t, X(w.x) + dx, Y(w.y) + dy); show(o.c, f(w.g)); show(o.t, f(w.g)); });
    setFx(this.L, p.lg); show(this.L, p.lo);
  },
});

/* ---------- deux droites, et l'application qui mène de l'une à l'autre ---------- */
const YB = 500, YH = 240;
const AXES = {
  un: { U: 170, X0: 330, phi: (x) => 1 - x, haut: "ℝ, avec + et ×", bas: "ℝ, avec ⊕ et ⊗", trou: null },
  demi: { U: 170, X0: 415, phi: (x) => (1 - x) / 2, haut: "ℝ, avec +", bas: "les *t* des matrices M(*t*)", trou: 0.5 },
};
const NOMF = { 0.5: "1/2" }, nomF = (v) => NOMF[v] || moins(v);
scene("axes", {
  p: { k: "un", pt: "0,1", ht: 0, lg: "", lo: 0, ti: "", su: "" },
  build(g) {
    this.ti = titre(g, "", "");
    this.h = E("g", {}, g);
    E("line", { x1: 60, x2: 940, y1: YH, y2: YH, class: "k-ink", "stroke-width": 3 }, this.h);
    E("line", { x1: 60, x2: 940, y1: YB, y2: YB, class: "k-ink", "stroke-width": 3 }, g);
    this.nh = tx(this.h, 940, YH - 72, "", 28.4, "s-dim", "end"); this.nb = tx(g, 940, YB + 92, "", 28.4, "s-dim", "end");
    this.gb = Array.from({ length: 4 }, () => ({ l: E("line", { y1: YB - 9, y2: YB + 9, class: "k-ink", "stroke-width": 3 }, g), t: tx(g, 0, YB + 46, "", 32, "s-ink", "middle") }));
    this.P = [0, 1].map(() => ({ l: E("line", { class: "k-a", "stroke-width": 4, "marker-end": "url(#sc-fla)" }, this.h), c: E("circle", { r: 11, cy: YH, class: "s-ink" }, this.h), t: tx(this.h, 0, YH - 26, "", 32, "s-ink sg-f", "middle") }));
    this.tr = E("circle", { r: 11, cy: YB, class: "s-bg k-ink", "stroke-width": 3 }, g); this.tt = tx(g, 0, YB - 26, "", 32, "s-ink sg-f", "middle");
    this.L = tx(g, 500, 660, "", 32, "s-ink sg-f", "middle");
  },
  render() {
    const p = this.p, A = AXES[p.k], px = (v) => A.X0 + A.U * v, S = p.pt.split(",").map(Number); this.ti.set(p.ti, p.su);
    setFx(this.nh, A.haut); setFx(this.nb, A.bas); show(this.h, u01(p.ht * 3));
    this.gb.forEach((o, i) => { const v = i - 1; o.l.setAttribute("x1", px(v)); o.l.setAttribute("x2", px(v)); o.t.setAttribute("x", px(v)); setFx(o.t, moins(v)); });
    this.P.forEach((o, i) => { const v = S[i], b = px(A.phi(v)), a = px(v), q = u01(p.ht * 1.5 - 0.5); o.c.setAttribute("cx", f1(a)); o.t.setAttribute("x", f1(a)); setFx(o.t, nomF(v)); o.l.setAttribute("x1", f1(a)); o.l.setAttribute("y1", YH + 12); o.l.setAttribute("x2", f1(a + (b - a) * q)); o.l.setAttribute("y2", f1(YH + 12 + (YB - YH - 26) * q)); show(o.l, q > 0.02 ? 1 : 0); });
    show(this.tr, A.trou == null ? 0 : 1); show(this.tt, A.trou == null ? 0 : 1); if (A.trou != null) { this.tr.setAttribute("cx", px(A.trou)); this.tt.setAttribute("x", px(A.trou)); setFx(this.tt, nomF(A.trou)); }
    setFx(this.L, p.lg); show(this.L, p.lo);
  },
});
}
