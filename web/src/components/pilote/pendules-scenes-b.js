/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les pendules », deuxième partie : la scène `courbe` et ses jeux, puis `end`.
 *
 * `courbe` : `jeu` choisit la figure ; `rv` (0 → 1) montre ce que l'étape révèle.
 *   eq        une sinusoïde sans nombres, sa période cotée
 *   lire      θ(t), lancé de θ = 0 vers les θ positifs
 *   types     deux suites de crêtes ; à la révélation, les deux enveloppes
 *   pc14, pc25, sm12   les figures des trois sujets, redessinées
 */
import { fr, LIRE, SOL, FLU, thSolide, thFluide, CR_SOL, CR_FLU, P14, P25, S12, pos } from "./pendules-outils";
import { outilsDessin } from "./lois-de-newton-dessin";

export function scenesB(ctx, O, FIN) {
  const { E, clamp, scene } = ctx;
  const { titre, lab } = O;
  const { L, ou, fleche } = outilsDessin(ctx);
  const PI = Math.PI;

  /** un graphe fixe : quadrillage, axes, nombres. x0 x1 y0 y1 le cadre ; u0 u les bornes horizontales, v0 v1 les bornes verticales */
  function graphe(g, o) {
    const a = o.u0 || 0, X = (u) => o.x0 + ((o.x1 - o.x0) * (u - a)) / (o.u - a), Y = (v) => o.y1 - ((o.y1 - o.y0) * (v - o.v0)) / (o.v1 - o.v0);
    let d = "";
    if (o.gu) for (let k = Math.ceil(a / o.gu - 1e-6); k * o.gu <= o.u + 1e-6; k++) d += `M${X(k * o.gu).toFixed(1)} ${o.y0}V${o.y1}`;
    if (o.gv) for (let k = Math.ceil(o.v0 / o.gv - 1e-6); k * o.gv <= o.v1 + 1e-6; k++) d += `M${o.x0} ${Y(k * o.gv).toFixed(1)}H${o.x1}`;
    if (d) E("path", { d, class: "k-dim nofill", "stroke-width": 1.2, opacity: 0.45 }, g);
    E("path", { d: `M${X(0).toFixed(1)} ${o.y0 - 16}V${o.y1}M${o.x0} ${Y(0).toFixed(1)}H${o.x1 + 16}`, class: "k-ink nofill", "stroke-width": 2.5 }, g);
    (o.lu || []).forEach(([u, s, dx]) => { L(g, "k-ink", 2.5, X(u), Y(0) - 5, X(u), Y(0) + 5); lab(g, X(u) + (dx || 0), o.bas ? o.y1 + 32 : Y(0) + 34, s, "nw-s s-c", "middle"); });
    (o.lv || []).forEach(([v, s]) => { L(g, "k-ink", 2.5, X(0) - 5, Y(v), X(0) + 5, Y(v)); lab(g, X(0) - 14, Y(v) + 9, s, "nw-s s-c", "end"); });
    if (o.nv) lab(g, X(0) + 14, o.y0 - 8, o.nv, "nw-l s-ink", "start");
    if (o.nu) lab(g, o.x1 + 26, Y(0) + 9, o.nu, "nw-s s-c", "start");
    return { X, Y };
  }
  const trace = (fn, u0, u1, G, n = 260) => { let d = ""; for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; d += `${i ? "L" : "M"}${G.X(u).toFixed(1)} ${G.Y(fn(u)).toFixed(1)}`; } return d; };
  const trait = (g, cls = "k-ink", w = 4.5, extra = {}) => E("path", { class: `${cls} nofill`, "stroke-width": w, "stroke-linejoin": "round", ...extra }, g);
  const plein = (g, fn, u1, G, u0 = 0) => { const t = trait(g); t.setAttribute("d", trace(fn, u0, u1, G)); return t; };
  const point = (g, x, y, cls = "s-a", r = 9) => E("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r, class: cls }, g);
  const cote = (g, x0, x1, y, nom, cls = "a") => { const a = fleche(g, cls, 4), b = fleche(g, cls, 4), m = (x0 + x1) / 2; a.set(m, y, x0, y); b.set(m, y, x1, y); lab(g, m, y - 16, nom, `nw-g s-${cls}`, "middle"); };

  const J = {
    eq: {
      build(g) {
        const G = graphe(g, { x0: 110, x1: 890, y0: 210, y1: 610, u: 3, v0: -1.15, v1: 1.15, nv: "*x*", nu: "*t*" });
        plein(g, (u) => Math.cos(2 * PI * u), 3, G); cote(g, G.X(0) + 3, G.X(1), 158, "*T*_{0} = ?", "ink");
      },
      render() {},
    },
    lire: {
      build(g, s) {
        const G = graphe(g, { bas: 1, x0: 130, x1: 880, y0: 170, y1: 640, u: 4, v0: -0.5, v1: 0.5, gu: 0.5, gv: 0.1, lu: [[1, "1"], [2, "2"], [3, "3"]], lv: [[0.4, "0,4"], [0, "0"], [-0.4, "−0,4"]], nv: "*θ* (rad)", nu: "*t* (s)" });
        plein(g, (u) => pos(LIRE, u), 4, G);
        s.liR = E("g", {}, g); point(s.liR, G.X(0), G.Y(0), "s-a", 11); const f = fleche(s.liR, "a", 7), dt = 0.27; f.set(G.X(0), G.Y(0), G.X(dt), G.Y((LIRE.X * 2 * PI * dt) / LIRE.T), 18); lab(s.liR, G.X(0.55), G.Y(0.13), "elle monte", "nw-g s-a", "start");
      },
      render(s) { s.liR.style.opacity = ou(s.p.rv); },
    },
    types: {
      build(g, s) {
        s.tyE = E("g", {}, g);
        [["I", thSolide, CR_SOL, (u) => SOL.X0 - SOL.d * u], ["II", thFluide, CR_FLU, (u) => FLU.X0 * FLU.q ** u]].forEach(([n, f, cr, env], i) => {
          const y0 = 162 + i * 290, G = graphe(g, { x0: 110, x1: 900, y0, y1: y0 + 206, u: 3.3, v0: -0.54, v1: 0.54, nu: "*t*" });
          lab(g, 46, y0 + 112, n, "nw-g s-ink", "middle"); plein(g, f, 3.3, G);
          cr.forEach((c, k) => { point(g, G.X(k), G.Y(c), "s-ink", 6); lab(g, G.X(k) + (k ? 0 : 14), G.Y(c) - 16, `${fr(c, 2)}${k ? "" : " rad"}`, "nw-l s-ink", k ? "middle" : "start"); });
          for (const sg of [1, -1]) { const t = trait(s.tyE, "k-a", 4, { "stroke-dasharray": "12 8" }); t.setAttribute("d", trace((u) => sg * env(u), 0, 3.3, G, 60)); }
        });
      },
      render(s) { s.tyE.style.opacity = ou(s.p.rv); },
    },
    pc14: {
      build(g, s) {
        const a = P14.X, G = graphe(g, { x0: 150, x1: 870, y0: 190, y1: 620, u: 4, v0: -a, v1: a, gu: 0.5, gv: a / 2, lu: [[1, "1", -16]], lv: [[a, "π/15"], [0, "0"]], nv: "*θ* (rad)", nu: "" });
        lab(g, 940, G.Y(0) - 16, "*t*(s)", "nw-s s-c", "end"); plein(g, (u) => a * Math.cos((2 * PI * u) / P14.T), 4, G);
        s.p14 = E("g", {}, g); cote(s.p14, G.X(0) + 3, G.X(P14.T), 680, "*T*_{0}"); point(s.p14, G.X(0), G.Y(a)); point(s.p14, G.X(P14.T), G.Y(a));
      },
      render(s) { s.p14.style.opacity = ou(s.p.rv); },
    },
    pc25: {
      build(g, s) {
        const G = graphe(g, { x0: 150, x1: 870, y0: 180, y1: 630, u: 8, v0: -0.26, v1: 0.26, gu: 0.5, gv: 0.05, lu: [[1, "1", 0]], lv: [[0.1, "0,1"], [0, "0"], [-0.1, "−0,1"]], nv: "*θ̇* (rad.s^{−1})", nu: "" });
        lab(g, 940, G.Y(0) - 16, "*t*(s)", "nw-s s-c", "end"); plein(g, (u) => -P25.V * Math.sin((2 * PI * u) / P25.T), 8, G);
        s.p25 = E("g", {}, g); cote(s.p25, G.X(0) + 3, G.X(P25.T), 690, "*T*_{0}"); point(s.p25, G.X(3), G.Y(P25.V)); lab(s.p25, G.X(3) + 18, G.Y(P25.V) - 14, "0,25", "nw-g s-a", "start");
      },
      render(s) { s.p25.style.opacity = ou(s.p.rv); },
    },
    sm12: {
      build(g, s) {
        const q = PI / 16, G = graphe(g, { x0: 210, x1: 790, y0: 170, y1: 670, u0: -6 * q, u: 6 * q, v0: -48, v1: 48, gu: q, gv: 8, nv: "*θ̈* (rad.s^{−2})", nu: "*θ* (rad)" });
        const t = trait(g); t.setAttribute("d", trace((u) => -S12.w2 * u, -S12.X, S12.X, G, 2));
        // les échelles, comme sur le sujet : un petit repère, deux divisions sur chaque axe
        const x = G.X(4 * q), y = G.Y(32), a = fleche(g, "ink", 3), b = fleche(g, "ink", 3); a.set(x, y, x, G.Y(48), 12); b.set(x, y, G.X(6 * q), y, 12); lab(g, x - 10, G.Y(40) + 10, "16", "nw-g s-ink", "end"); lab(g, G.X(5 * q), y + 38, "π/8", "nw-g s-ink", "middle");
        s.s12 = E("g", {}, g); point(s.s12, G.X(S12.X), G.Y(-S12.A)); lab(s.s12, G.X(S12.X) + 16, G.Y(-S12.A) + 34, "(π/4 ; −32)", "nw-g s-a", "middle");
      },
      render(s) { s.s12.style.opacity = ou(s.p.rv); },
    },
  };

  scene("courbe", {
    p: { jeu: "eq", tit: "", sub: "", rv: 0 },
    build(g) {
      this.ti = titre(g, "", ""); this.G = {};
      Object.keys(J).forEach((k) => { this.G[k] = E("g", {}, g); J[k].build(this.G[k], this); });
    },
    render() {
      const j = this.p.jeu;
      Object.keys(J).forEach((k) => { this.G[k].style.display = k === j ? "" : "none"; });
      J[j].render(this); this.ti.set(this.p.tit, this.p.sub);
    },
  });

  scene("end", {
    p: { n: 0 },
    build(g) {
      titre(g, "Ce que tu as compris", "");
      this.items = FIN.map((l, i) => {
        const gg = E("g", {}, g), y = 130 + i * 74;
        lab(gg, 56, y + 8, String(i + 1), "nw-g s-ink", "start");
        lab(gg, 100, y, l[0], "nw-l s-ink", "start");
        lab(gg, 100, y + 32, l[1], "nw-s s-c", "start");
        return gg;
      });
    },
    render() {
      this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); });
    },
  });
}
