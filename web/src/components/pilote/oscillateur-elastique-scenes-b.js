/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L'oscillateur élastique », deuxième partie : la scène `courbe` et ses jeux, puis `quiz` et `end`.
 *
 * `courbe` : `jeu` choisit la figure ; `tr` (0 → 1) trace ce que l'étape révèle ; `rv` (0 → 1) montre les noms ou les repères.
 *   regimes      trois courbes x(t), sans nom puis nommées
 *   types        deux suites de crêtes ; à la révélation, les deux enveloppes
 *   excitateur   le moteur, le solide laissé seul, puis le mouvement forcé (tr)
 *   resonance    l'amplitude en fonction de la période de l'excitateur : faible amortissement (tr), fort (tF)
 *   lirev        une courbe v_x(t) à lire            svt19, pc23, sm22, pc25   les figures des quatre sujets, redessinées
 */
import {
  fr, S19, P23, P25, S22, x22, LV, SOL, FLU, xSolide, xFluide, CR_SOL, CR_FLU, EXC, RES, ampli,
} from "./oscillateur-elastique-outils";
import { outilsDessin } from "./lois-de-newton-dessin";

export function scenesB(ctx, O, FIN) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;
  const D = outilsDessin(ctx), { L, ou, fleche } = D;
  const PI = Math.PI;

  /** un graphe fixe : quadrillage, axes, nombres. x0 x1 y0 y1 le cadre ; u la durée ; v0 v1 les bornes verticales */
  function graphe(g, o) {
    const X = (u) => o.x0 + ((o.x1 - o.x0) * u) / o.u, Y = (v) => o.y1 - ((o.y1 - o.y0) * (v - o.v0)) / (o.v1 - o.v0);
    let d = "";
    if (o.gu) for (let u = o.gu; u <= o.u + 1e-6; u += o.gu) d += `M${X(u).toFixed(1)} ${o.y0}V${o.y1}`;
    if (o.gv) for (let k = Math.ceil(o.v0 / o.gv - 1e-6); k * o.gv <= o.v1 + 1e-6; k++) d += `M${o.x0} ${Y(k * o.gv).toFixed(1)}H${o.x1}`;
    if (d) E("path", { d, class: "k-dim nofill", "stroke-width": 1.2, opacity: 0.45 }, g);
    E("path", { d: `M${o.x0} ${o.y0 - 16}V${o.y1}M${o.x0} ${Y(0)}H${o.x1 + 16}`, class: "k-ink nofill", "stroke-width": 2.5 }, g);
    (o.lu || []).forEach(([u, s, dx]) => { L(g, "k-ink", 2.5, X(u), Y(0) - 5, X(u), Y(0) + 5); lab(g, X(u) + (dx || 0), o.bas ? o.y1 + 32 : Y(0) + 34, s, "nw-s s-c", "middle"); });
    (o.lv || []).forEach(([v, s]) => { L(g, "k-ink", 2.5, o.x0 - 5, Y(v), o.x0 + 5, Y(v)); lab(g, o.x0 - 14, Y(v) + 9, s, "nw-s s-c", "end"); });
    if (o.nv) lab(g, o.x0 + 14, o.y0 - 8, o.nv, "nw-l s-ink", "start");
    if (o.nu) lab(g, o.x1 + 26, Y(0) + 9, o.nu, "nw-s s-c", "start");
    return { X, Y };
  }
  const trace = (fn, u0, u1, G, n = 260) => { let d = ""; for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; d += `${i ? "L" : "M"}${G.X(u).toFixed(1)} ${G.Y(fn(u)).toFixed(1)}`; } return d; };
  const trait = (g, cls = "k-ink", w = 4.5, extra = {}) => E("path", { class: `${cls} nofill`, "stroke-width": w, "stroke-linejoin": "round", ...extra }, g);
  const plein = (g, fn, u1, G, cls, w, extra) => { const t = trait(g, cls, w, extra); t.setAttribute("d", trace(fn, 0, u1, G)); return t; };
  const point = (g, x, y, cls = "s-a", r = 8) => E("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r, class: cls }, g);

  const J = {
    regimes: {
      build(g, s) {
        const fns = [(u) => Math.exp(-u / 2.4) * Math.cos(2 * PI * u), (u) => (1 + 2.4 * u) * Math.exp(-2.4 * u), (u) => Math.cos(2 * PI * u)];
        const noms = ["pseudo-périodique", "apériodique", "périodique"];
        s.rgN = fns.map((f, i) => {
          const y0 = 156 + i * 190, G = graphe(g, { x0: 90, x1: 900, y0, y1: y0 + 136, u: 4, v0: -1.1, v1: 1.1, nv: "", nu: i === 2 ? "*t*" : "" });
          lab(g, 44, y0 + 80, "*x*", "nw-l s-ink", "middle");
          plein(g, f, 4, G); return lab(g, 890, y0 - 14, noms[i], "nw-g s-a", "end");
        });
      },
      render(s) { s.rgN.forEach((t) => (t.style.opacity = ou(s.p.rv))); },
    },
    types: {
      build(g, s) {
        s.tyE = E("g", {}, g);
        [["I", xSolide, CR_SOL, (u) => SOL.X0 - SOL.d * u], ["II", xFluide, CR_FLU, (u) => FLU.X0 * FLU.q ** u]].forEach(([n, f, cr, env], i) => {
          const y0 = 162 + i * 290, G = graphe(g, { x0: 110, x1: 900, y0, y1: y0 + 206, u: 3.3, v0: -4.3, v1: 4.3, nu: "*t*" });
          lab(g, 40, y0 + 112, n, "nw-g s-ink", "middle");
          plein(g, f, 3.3, G);
          cr.forEach((c, k) => { point(g, G.X(k), G.Y(c), "s-ink", 6); lab(g, G.X(k) + (k ? 0 : 14), G.Y(c) - 16, `${fr(c, 1)}${k ? "" : " cm"}`, "nw-l s-ink", k ? "middle" : "start"); });
          for (const sg of [1, -1]) { const t = trait(s.tyE, "k-a", 4, { "stroke-dasharray": "12 8" }); t.setAttribute("d", trace((u) => sg * env(u), 0, 3.3, G, 60)); }
        });
      },
      render(s) { s.tyE.style.opacity = ou(s.p.rv); },
    },
    excitateur: {
      build(g, s) {
        const P = [["le moteur", EXC.Te, 0.8], ["le solide, laissé seul", EXC.T0, 0.8], ["le solide, entraîné par le moteur", EXC.Te, 0.9]];
        s.exG = P.map(([n, T, a], i) => {
          const y0 = 146 + i * 196, G = graphe(g, { x0: 70, x1: 880, y0, y1: y0 + 122, u: 6, v0: -1, v1: 1, gu: 1, lu: i === 2 ? [[1, "1"], [2, "2"], [3, "3"], [4, "4"], [5, "5"]] : [], nu: i === 2 ? "*t* (s)" : "" });
          lab(g, 86, y0 - 12, n, "nw-l s-ink", "start");
          const f = (u) => a * Math.cos((2 * PI * u) / T);
          if (i < 2) { plein(g, f, 6, G); return null; }
          return { G, f, t: trait(g, "k-a", 5) };
        })[2];
      },
      render(s) { const x = s.exG, u = 6 * ou(s.p.tr); x.t.setAttribute("d", u > 0.02 ? trace(x.f, 0, u, x.G) : ""); },
    },
    resonance: {
      build(g, s) {
        const G = graphe(g, { x0: 100, x1: 910, y0: 170, y1: 610, u: 5.4, v0: 0, v1: 6.2, lu: [[1, "1"], [2, "2"], [3, "3"], [4, "4"], [5, "5"]] });
        lab(g, 116, 158, "amplitude du solide", "nw-l s-ink", "start");
        lab(g, 920, 688, "période de l’excitateur (s)", "nw-l s-ink", "end");
        s.reG = G; s.reF = trait(g, "k-a", 5.5); s.ref = trait(g, "k-ink", 5);
        s.reT = E("g", {}, g); L(s.reT, "k-dim", 2.5, G.X(RES.T0), 178, G.X(RES.T0), 610, { "stroke-dasharray": "8 8" }); lab(s.reT, G.X(RES.T0) + 40, 214, "*T*_{0} = 1,0 s", "nw-l s-ink", "start");
        s.ren = lab(g, G.X(1.32), 300, "amortissement faible", "nw-l s-ink", "start");
        s.reN = lab(g, G.X(1.75), 470, "amortissement fort", "nw-l s-a", "start");
      },
      render(s) {
        const p = s.p, u = 5.4 * ou(p.tr), v = 5.4 * ou(p.tF);
        s.ref.setAttribute("d", u > 0.03 ? trace((x) => ampli(x, RES.zf), 0.02, u, s.reG, 320) : "");
        s.reF.setAttribute("d", v > 0.03 ? trace((x) => ampli(x, RES.zF), 0.02, v, s.reG, 320) : "");
        s.reT.style.opacity = ou(p.rv); s.ren.style.opacity = ou(p.nf); s.reN.style.opacity = ou(p.tF * 4 - 3);
      },
    },
    lirev: {
      build(g, s) {
        const G = graphe(g, { bas: 1, x0: 130, x1: 880, y0: 170, y1: 640, u: 4, v0: -0.25, v1: 0.25, gu: 0.5, gv: 0.05, lu: [[1, "1"], [2, "2"], [3, "3"]], lv: [[0.1, "0,1"], [0, "0"], [-0.1, "−0,1"]], nv: "*v*_{x} (m·s^{−1})", nu: "*t* (s)" });
        plein(g, (u) => -LV.V * Math.sin((2 * PI * u) / LV.T), 4, G);
        s.lvR = E("g", {}, g); point(s.lvR, G.X(1.5), G.Y(LV.V)); lab(s.lvR, G.X(1.5) + 18, G.Y(LV.V) - 14, "*V*_{max}", "nw-g s-a", "start");
      },
      render(s) { s.lvR.style.opacity = ou(s.p.rv); },
    },
    svt19: {
      build(g, s) {
        const G = graphe(g, { x0: 150, x1: 850, y0: 180, y1: 640, u: 4, v0: -0.4, v1: 0.4, gu: 1, gv: 0.2, lu: [[1, "1", -18]], lv: [[0.2, "0,2"], [0, "0"]], nv: "*ẍ* (m.s^{−2})", nu: "" });
        lab(g, 890, G.Y(0) - 16, "*t* (s)", "nw-s s-c", "end");
        plein(g, (u) => -S19.a * Math.cos((2 * PI * u) / S19.T), 4, G);
        s.s19L = E("g", {}, g); point(s.s19L, G.X(0), G.Y(-S19.a)); lab(s.s19L, G.X(0) - 12, G.Y(-S19.a) + 8, "−0,4", "nw-g s-a", "end");
        const a = fleche(s.s19L, "a", 4), b = fleche(s.s19L, "a", 4); a.set(G.X(2), 662, G.X(1), 662); b.set(G.X(2), 662, G.X(3), 662); lab(s.s19L, G.X(2), 704, "*T*_{0}", "nw-g s-a", "middle");
        s.s19Z = E("g", {}, g); S19.t.forEach((t) => { point(s.s19Z, G.X(t), G.Y(0), "s-a", 10); });
        [[0.5, "0,5 s", -46, -18], [1.5, "1,5 s", -44, 38], [2.5, "2,5 s", -46, -18]].forEach(([t, n, dx, dy]) => lab(s.s19Z, G.X(t) + dx, G.Y(0) + dy, n, "nw-l s-a", "middle"));
      },
      render(s) { s.s19L.style.opacity = ou(s.p.rv); s.s19Z.style.opacity = ou(s.p.rw); },
    },
    pc23: {
      build(g, s) {
        const G = graphe(g, { bas: 1, x0: 130, x1: 900, y0: 180, y1: 620, u: 0.85, v0: -2.2, v1: 2.2, gu: 0.05, gv: 0.5, lu: [[0.1, "0,1"], [0.2, "0,2"]], lv: [[1, "1"], [0, "0"], [-1, "−1"]], nv: "*x* (cm)" });
        lab(g, 940, G.Y(0) - 16, "*t* (s)", "nw-s s-c", "end");
        plein(g, (u) => P23.X * Math.cos((2 * PI * u) / P23.T + P23.phi), 0.85, G);
        const t1 = P23.T * (1 - P23.phi / (2 * PI)); L(g, "k-ink", 2.5, G.X(t1), G.Y(P23.X), G.X(t1), G.Y(0), { "stroke-dasharray": "8 6" }); lab(g, G.X(t1), G.Y(0) + 36, "*t*_{1}", "nw-l s-ink", "middle");
        s.p23 = E("g", {}, g); point(s.p23, G.X(0), G.Y(P23.x0), "s-a", 10);
        const f = fleche(s.p23, "a", 6), dx = 34, pente = (-(2 * PI) / P23.T) * P23.X * Math.sin(P23.phi), dt = 0.034;
        f.set(G.X(0), G.Y(P23.x0), G.X(dt), G.Y(P23.x0 + pente * dt)); lab(s.p23, G.X(0) + dx + 20, G.Y(P23.x0) - 14, "elle descend", "nw-l s-a", "start");
      },
      render(s) { s.p23.style.opacity = ou(s.p.rv); },
    },
    pc25: {
      build(g, s) {
        const G = graphe(g, { x0: 170, x1: 870, y0: 180, y1: 640, u: 4, v0: -P25.V, v1: P25.V, gu: 1, gv: P25.V / 2, lv: [[P25.V, "12,5"], [P25.V / 2, "6,25"], [0, "0"], [-P25.V / 2, "−6,25"]], nv: "*v*_{x} (10^{−2} m.s^{−1})", nu: "" });
        lab(g, 910, G.Y(0) - 16, "*t*", "nw-s s-c", "end");
        plein(g, (u) => -P25.V * Math.sin((2 * PI * u) / P25.T), 4, G);
        const y = G.Y(P25.V / 2), c = fleche(g, "ink", 3), d = fleche(g, "ink", 3); c.set(G.X(2.5), y, G.X(2) + 3, y); d.set(G.X(2.5), y, G.X(3) - 3, y); lab(g, G.X(2.5), y - 14, "1 s", "nw-l s-ink", "middle");
        s.p25 = E("g", {}, g); point(s.p25, G.X(1.5), G.Y(P25.V)); point(s.p25, G.X(3.5), G.Y(P25.V)); point(s.p25, G.X(0), G.Y(0), "s-a", 10);
        const a = fleche(s.p25, "a", 4), b = fleche(s.p25, "a", 4); a.set(G.X(1), 662, G.X(0), 662); b.set(G.X(1), 662, G.X(2), 662); lab(s.p25, G.X(1), 704, "*T*_{0}", "nw-g s-a", "middle");
      },
      render(s) { s.p25.style.opacity = ou(s.p.rv); },
    },
    sm22: {
      build(g, s) {
        const G = graphe(g, { bas: 1, x0: 110, x1: 910, y0: 190, y1: 610, u: 1.2, v0: -1, v1: 1.5, gu: 0.05, gv: 0.25, lu: [[0.1, "0,1"], [0.2, "0,2"], [0.3, "0,3"], [0.4, "0,4"]], lv: [[0, "0"]], nv: "*x*", nu: "" });
        lab(g, 950, G.Y(0) - 14, "*t* (s)", "nw-s s-c", "end");
        plein(g, x22, 1.2, G);
        s.s22 = E("g", {}, g); const y = G.Y(1.18), a = fleche(s.s22, "a", 4), b = fleche(s.s22, "a", 4), m = G.X(S22.T / 2);
        a.set(m, y, G.X(0) + 3, y); b.set(m, y, G.X(S22.T), y); lab(s.s22, m, y - 16, "*T* = 0,4 s", "nw-g s-a", "middle");
        point(s.s22, G.X(0), G.Y(1)); point(s.s22, G.X(S22.T), G.Y(S22.q));
      },
      render(s) { s.s22.style.opacity = ou(s.p.rv); },
    },
  };

  scene("courbe", {
    p: { jeu: "regimes", tit: "", sub: "", tr: 0, tF: 0, nf: 0, rv: 0, rw: 0 },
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
        const gg = E("g", {}, g), y = 134 + i * 80;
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
