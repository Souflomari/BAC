/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La rotation autour d'un axe fixe », deuxième partie : la scène `courbe` et ses jeux, puis `end`.
 *
 * `courbe` : θ̇ en fonction de t. `jeu` choisit la figure ; `rv` et `rw` (0 → 1) montrent ce que la réponse révèle.
 *   pente    θ̇ de 4,0 à 10,0 rad·s⁻¹ en 3,0 s          aire   θ̇(t) = θ̈·t + θ̇₀, en lettres, et l'aire sous la droite
 *   sm24     SM 2024 N, figure 2, redessinée            sm22   SM 2022 R, figure 2, redessinée
 *   regime   θ̇ qui monte puis se stabilise (SM 2022 R, deuxième cas ; la forme, sans nombre)
 */
import { fr, TPP, S24, S22 } from "./rotation-outils";
import { outilsDessin } from "./lois-de-newton-dessin";

export function scenesB(ctx, O, FIN) {
  const { E, clamp, scene } = ctx;
  const { titre, lab } = O;
  const { L, ou } = outilsDessin(ctx);

  /* ---------- un graphe fixe : quadrillage, axes, nombres (comme dans « l'énergie du ressort ») ---------- */
  function graphe(g, o) {
    const X = (u) => o.x0 + ((o.x1 - o.x0) * u) / o.u, Y = (v) => o.y1 - ((o.y1 - o.y0) * v) / o.v;
    const fin = (pu, pv, op, w) => { let d = ""; for (let k = 0; k * pu <= o.u + 1e-6; k++) d += `M${X(k * pu).toFixed(1)} ${o.y0}V${o.y1}`; for (let k = 0; k * pv <= o.v + 1e-6; k++) d += `M${o.x0} ${Y(k * pv).toFixed(1)}H${o.x1}`; E("path", { d, class: "k-dim nofill", "stroke-width": w, opacity: op }, g); };
    if (o.fu) fin(o.fu, o.fv, 0.3, 1);
    if (o.gu) fin(o.gu, o.gv, 0.75, 1.6);
    E("path", { d: `M${o.x0} ${o.y0 - 24}V${o.y1}H${o.x1 + 20}`, class: "k-ink nofill", "stroke-width": 3 }, g);
    (o.lu || []).forEach(([u, s]) => { L(g, "k-ink", 2.5, X(u), o.y1 - 5, X(u), o.y1 + 5); lab(g, X(u), o.y1 + 36, s, "nw-s s-c", "middle"); });
    (o.lv || []).forEach(([v, s]) => { L(g, "k-ink", 2.5, o.x0 - 5, Y(v), o.x0 + 5, Y(v)); lab(g, o.x0 - 14, Y(v) + 9, s, "nw-s s-c", "end"); });
    lab(g, o.x0 + 14, o.y0 - 14, o.nv, "nw-l s-ink", "start"); lab(g, o.x1 + 20, o.y1 + (o.lu ? 76 : 40), o.nu, "nw-l s-ink", "end");
    return { X, Y };
  }
  const droite = (g, G, u0, v0, u1, v1, cls = "k-ink", w = 5, extra = {}) => L(g, cls, w, G.X(u0), G.Y(v0), G.X(u1), G.Y(v1), extra);
  const point = (g, G, u, v, cls = "s-ink", r = 9) => E("circle", { cx: G.X(u).toFixed(1), cy: G.Y(v).toFixed(1), r, class: cls }, g);
  const NV = "*θ̇* (rad·s^{−1})";

  const J = {
    pente: {
      build(g, s) {
        const G = graphe(g, { x0: 170, x1: 850, y0: 170, y1: 600, u: 4, v: 12, gu: 1, gv: 2, lu: [[1, "1"], [2, "2"], [3, "3"], [4, "4"]], lv: [[2, "2"], [4, "4"], [6, "6"], [8, "8"], [10, "10"], [12, "12"], [0, "0"]], nv: NV, nu: "*t* (s)" });
        droite(g, G, 0, TPP.w1, TPP.t, TPP.w2); point(g, G, 0, TPP.w1); point(g, G, TPP.t, TPP.w2);
        s.pe = E("g", {}, g); E("path", { d: `M${G.X(0)} ${G.Y(TPP.w1)}H${G.X(TPP.t)}V${G.Y(TPP.w2)}`, class: "k-a nofill", "stroke-width": 4, "stroke-dasharray": "10 8" }, s.pe);
        lab(s.pe, G.X(1.5), G.Y(TPP.w1) + 38, `${fr(TPP.t, 1)} s`, "nw-g s-a", "middle"); lab(s.pe, G.X(TPP.t) + 16, G.Y(7) + 10, `+${fr(TPP.w2 - TPP.w1, 1)}`, "nw-g s-a", "start");
      },
      render(s) { s.pe.style.opacity = ou(s.p.rv); },
    },

    aire: {
      build(g, s) {
        const G = graphe(g, { x0: 200, x1: 840, y0: 170, y1: 600, u: 4, v: 10, nv: "*θ̇*", nu: "" });
        s.a1 = E("path", { d: `M${G.X(0)} ${G.Y(0)}V${G.Y(3)}H${G.X(3.4)}V${G.Y(0)}Z`, class: "reg f-a" }, g); s.a2 = E("path", { d: `M${G.X(0)} ${G.Y(3)}L${G.X(3.4)} ${G.Y(8.1)}V${G.Y(3)}Z`, class: "reg f-a" }, g);
        droite(g, G, 0, 3, 3.8, 8.7); lab(g, 186, G.Y(3) + 9, "*θ̇*_{0}", "nw-g s-ink", "end"); lab(g, G.X(3.4), 640, "*t*", "nw-g s-ink", "middle"); L(g, "k-dim", 3, G.X(3.4), G.Y(0), G.X(3.4), G.Y(8.1), { "stroke-dasharray": "9 8" });
        s.b1 = lab(g, G.X(1.7), G.Y(1.3), "*θ̇*_{0}·*t*", "nw-g s-a", "middle"); s.b2 = lab(g, G.X(2.45), G.Y(4.1), "½·*θ̈*·*t*²", "nw-g s-a", "middle");
      },
      render(s) { const a = ou(s.p.rv), b = ou(s.p.rw); s.a1.style.opacity = a; s.b1.style.opacity = a; s.a2.style.opacity = b; s.b2.style.opacity = b; },
    },

    sm24: {
      build(g, s) {
        const G = graphe(g, { x0: 170, x1: 850, y0: 170, y1: 600, u: 1, v: 40, gu: 0.2, gv: 10, fu: 0.04, fv: 2, lu: [[0.2, "0,2"], [0.4, "0,4"]], lv: [[0, "0"], [10, "10"], [20, "20"]], nv: NV, nu: "*t* (s)" });
        droite(g, G, 0, S24.w0, (40 - S24.w0) / S24.tpp, 40);
        s.s4 = E("g", {}, g); E("path", { d: `M${G.X(0)} ${G.Y(10)}H${G.X(0.4)}V${G.Y(26)}`, class: "k-a nofill", "stroke-width": 4, "stroke-dasharray": "10 8" }, s.s4);
        lab(s.s4, G.X(0.2), G.Y(10) + 38, "0,4 s", "nw-g s-a", "middle"); lab(s.s4, G.X(0.4) + 16, G.Y(17), "+16", "nw-g s-a", "start"); point(s.s4, G, 0, 10, "s-a"); point(s.s4, G, 0.4, 26, "s-a");
      },
      render(s) { s.s4.style.opacity = ou(s.p.rv); },
    },

    sm22: {
      build(g, s) {
        const G = graphe(g, { x0: 170, x1: 850, y0: 170, y1: 600, u: 2.5, v: 200, gu: 0.5, gv: 40, fu: 0.1, fv: 8, lu: [[0.5, "0,5"], [1, "1"]], lv: [[0, "0"], [40, "40"], [80, "80"]], nv: NV, nu: "*t* (s)" });
        droite(g, G, 0, 0, 2.5, 2.5 * S22.tpp);
        s.s2 = E("g", {}, g); E("path", { d: `M${G.X(1)} ${G.Y(0)}V${G.Y(80)}H${G.X(0)}`, class: "k-a nofill", "stroke-width": 4, "stroke-dasharray": "10 8" }, s.s2); point(s.s2, G, 1, 80, "s-a");
      },
      render(s) { s.s2.style.opacity = ou(s.p.rv); },
    },

    regime: {
      build(g, s) {
        const G = graphe(g, { x0: 200, x1: 850, y0: 170, y1: 600, u: 5, v: 1.2, nv: "*θ̇*", nu: "*t*" });
        droite(g, G, 0, 1, 5, 1, "k-dim", 3, { "stroke-dasharray": "10 8" }); lab(g, 184, G.Y(1) + 10, "*ω*", "nw-g s-ink", "end");
        s.rc = E("path", { class: "k-ink nofill", "stroke-width": 5 }, g); s.rG = G;
      },
      render(s) { const G = s.rG, m = 5 * ou(s.p.tr); let d = ""; for (let i = 0; i <= 120; i++) { const u = (m * i) / 120; d += `${i ? "L" : "M"}${G.X(u).toFixed(1)} ${G.Y(1 - Math.exp(-u)).toFixed(1)}`; } s.rc.setAttribute("d", d); },
    },
  };

  scene("courbe", {
    p: { jeu: "pente", tit: "", sub: "", rv: 0, rw: 0, tr: 1 },
    build(g) { this.ti = titre(g, "", ""); this.G = {}; Object.keys(J).forEach((k) => { this.G[k] = E("g", {}, g); J[k].build(this.G[k], this); }); },
    render() { const j = this.p.jeu; Object.keys(J).forEach((k) => { this.G[k].style.display = k === j ? "" : "none"; }); J[j].render(this); this.ti.set(this.p.tit, this.p.sub); },
  });

  scene("end", {
    p: { n: 0 },
    build(g) {
      titre(g, "Ce que tu as compris", "");
      this.items = FIN.map((l, i) => {
        const gg = E("g", {}, g), y = 126 + i * 85;
        lab(gg, 56, y + 8, String(i + 1), "nw-g s-ink", "start"); lab(gg, 100, y, l[0], "nw-l s-ink", "start"); lab(gg, 100, y + 37, l[1], "nw-s s-c", "start");
        return gg;
      });
    },
    render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
