/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le ressort vertical ou incliné », deuxième partie : la scène `courbe` et ses jeux, puis `end`.
 *
 *   cuvettes   le montage vertical : E_pe, E_pp et leur somme en fonction de z. pe, pp, so (0 → 1) montrent chaque courbe ; ref (0 → 1)
 *              abaisse E_pe et la somme quand E_pe est comptée depuis l'équilibre ; rep : les repères « à vide » et O
 *   sm24       SM 2024 N, figure 5, v_x(t)            sm17   SM 2017 R, figure 4, E_p(z)
 *   `rv` (0 → 1) montre ce que la réponse révèle.
 */
import { epe, K, DL, E0, S24, v24, S17 } from "./ressort-incline-outils";
import { outilsDessin } from "./lois-de-newton-dessin";

export function scenesB(ctx, O, FIN) {
  const { E, clamp, scene } = ctx;
  const { titre, lab } = O;
  const { L, setT, ou, fleche } = outilsDessin(ctx);

  /* ---------- un graphe fixe : quadrillage, axes, nombres (comme dans « energie-ressort ») ---------- */
  function graphe(g, o) {
    const u0 = o.u0 || 0;
    const X = (u) => o.x0 + ((o.x1 - o.x0) * (u - u0)) / (o.u - u0), Y = (v) => o.y1 - ((o.y1 - o.y0) * (v - o.v0)) / (o.v1 - o.v0);
    let d = "";
    if (o.gu) for (let k = Math.ceil(u0 / o.gu - 1e-6); k * o.gu <= o.u + 1e-6; k++) d += `M${X(k * o.gu).toFixed(1)} ${o.y0}V${o.y1}`;
    if (o.gv) for (let k = Math.ceil(o.v0 / o.gv - 1e-6); k * o.gv <= o.v1 + 1e-6; k++) d += `M${o.x0} ${Y(k * o.gv).toFixed(1)}H${o.x1}`;
    if (d) E("path", { d, class: "k-dim nofill", "stroke-width": 1.2, opacity: 0.45 }, g);
    const yA = o.yA == null ? Y(0) : Y(o.yA);
    E("path", { d: `M${X(0)} ${o.y0 - 16}V${o.y1}M${o.x0} ${yA}H${o.x1 + 16}`, class: "k-ink nofill", "stroke-width": 2.5 }, g);
    (o.lu || []).forEach(([u, s]) => { L(g, "k-ink", 2.5, X(u), yA - 5, X(u), yA + 5); lab(g, X(u), o.bas ? o.y1 + 32 : yA + 34, s, "nw-s s-c", "middle"); });
    (o.lv || []).forEach(([v, s, dy = 9]) => { L(g, "k-ink", 2.5, X(0) - 5, Y(v), X(0) + 5, Y(v)); lab(g, (o.lvx || X(0)) - 14, Y(v) + dy, s, "nw-s s-c", "end"); });
    if (o.nv) lab(g, X(0) + 14, o.y0 - 8, o.nv, "nw-l s-ink", "start");
    if (o.nu) lab(g, o.x1 + 24, yA + 9, o.nu, "nw-s s-c", "start");
    return { X, Y };
  }
  const trace = (fn, u0, u1, G, n = 260) => { let d = ""; for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; d += `${i ? "L" : "M"}${G.X(u).toFixed(1)} ${G.Y(fn(u)).toFixed(1)}`; } return d; };
  const trait = (g, cls = "k-ink", w = 4.5, extra = {}) => E("path", { class: `${cls} nofill`, "stroke-width": w, "stroke-linejoin": "round", ...extra }, g);
  const point = (g, x, y, cls = "s-a", r = 9) => E("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r, class: cls }, g);

  const ZB = 12.5;                                                   // cm : la fenêtre des cuvettes
  const J = {
    cuvettes: {
      build(g, s) {
        const c = (s.cu = {});
        const Gr = (c.G = graphe(g, { x0: 110, x1: 850, y0: 160, y1: 640, u0: -ZB, u: ZB, v0: -270, v1: 530, nv: "énergie", nu: "*z*" }));
        c.re = E("g", {}, g);
        L(c.re, "k-dim", 2.5, Gr.X(-DL), 200, Gr.X(-DL), 640, { "stroke-dasharray": "3 8" }); lab(c.re, Gr.X(-DL), 188, "à vide", "nw-s s-c", "middle"); lab(c.re, Gr.X(0), 676, "O, l’équilibre", "nw-s s-c", "middle");
        c.pp = E("g", {}, g); trait(c.pp, "k-ink", 4, { "stroke-dasharray": "14 9" }).setAttribute("d", trace((z) => -0.1 * K * DL * z, -ZB, ZB, Gr, 2)); lab(c.pp, Gr.X(8.6), Gr.Y(-172) - 12, "*E*_{pp}", "nw-g s-ink", "start");
        c.pe = E("g", {}, g); c.tpe = trait(c.pe, "k-ink", 4.5); c.lpe = lab(c.pe, 0, 0, "*E*_{pe}", "nw-g s-ink", "end");
        c.so = E("g", {}, g); c.tso = trait(c.so, "k-a", 6); c.lso = lab(c.so, 0, 0, "somme", "nw-g s-a", "middle"); c.pt = point(c.so, 0, 0, "s-a", 10);
      },
      render(s) {
        const p = s.p, c = s.cu, Gr = c.G, b = E0 * ou(p.ref);
        c.re.style.opacity = ou(p.rep); c.pe.style.opacity = ou(p.pe); c.pp.style.opacity = ou(p.pp); c.so.style.opacity = ou(p.so);
        c.tpe.setAttribute("d", trace((z) => epe(K, DL + z) - b, -ZB, ZB, Gr, 90)); setT(c.lpe, Gr.X(8.4) - 26, Gr.Y(epe(K, DL + 8.4) - b) - 6);
        c.tso.setAttribute("d", trace((z) => epe(K, z) + E0 - b, -ZB, ZB, Gr, 90)); setT(c.lso, Gr.X(10.7), Gr.Y(epe(K, 10.7) + E0 - b) - 36);
        c.pt.setAttribute("cx", Gr.X(0).toFixed(1)); c.pt.setAttribute("cy", Gr.Y(E0 - b).toFixed(1));
      },
    },

    sm24: {
      build(g, s) {
        const a = S24.v0, G = graphe(g, { x0: 170, x1: 860, y0: 180, y1: 620, u: 0.54, v0: -2 * a, v1: 2 * a, gu: 0.02, gv: a / 5, lu: [[0.1, "0,1"], [0.2, "0,2"]], nv: "*v*_{x} (m.s^{−1})", nu: "*t* (s)" });
        for (const [v, t] of [[a, "0,158"], [0, "0"], [-a, "−0,158"]]) { L(g, "k-ink", 2.5, 165, G.Y(v), 175, G.Y(v)); lab(g, 156, G.Y(v) + 9, t, "nw-s s-c", "end"); }
        trait(g, "k-ink", 5).setAttribute("d", trace(v24, 0, 0.54, G));
        s.s4 = E("g", {}, g);
        const y = G.Y(0) - 26, z1 = S24.T / 12, z2 = z1 + S24.T, f = fleche(s.s4, "a", 4), h = fleche(s.s4, "a", 4), m = G.X((z1 + z2) / 2);
        f.set(m, y, G.X(z1), y); h.set(m, y, G.X(z2), y); lab(s.s4, m - 40, y - 14, "*T*_{0}", "nw-g s-a", "end"); point(s.s4, G.X(z1 + 0.75 * S24.T), G.Y(S24.V));
        s.s4b = E("g", {}, g); point(s.s4b, G.X(0), G.Y(a));
      },
      render(s) { s.s4.style.opacity = ou(s.p.rv); s.s4b.style.opacity = ou(s.p.rw); },
    },

    sm17: {
      build(g, s) {
        const G = graphe(g, { x0: 150, x1: 850, y0: 180, y1: 620, u0: -2, u: 2, v0: 35, v1: 53, yA: 35, gu: 0.2, gv: 1, bas: 1, lu: [[-2, "−2"], [-1, "−1"], [0, "0"], [1, "1"], [2, "2"]], lvx: 132, lv: [[35, "35"], [40, "40"], [45, "45"], [50, "50"]], nv: "*E*_{p} (mJ)", nu: "" });
        lab(g, 940, 690, "z (cm)", "nw-l s-ink", "end");
        trait(g, "k-ink", 5).setAttribute("d", trace((z) => S17.bas + epe(S17.K, z), -2, 2, G));
        for (const u of [-2, 2]) E("path", { d: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `M${G.X(u)} ${G.Y(36 + i * 2)}l${u < 0 ? -16 : 16} -12`).join("") + `M${G.X(u)} ${G.Y(35)}V${G.Y(53)}`, class: "k-ink nofill", "stroke-width": 2.5 }, g);
        s.s7 = E("g", {}, g); L(s.s7, "k-a", 4, G.X(0), G.Y(S17.bas), G.X(2), G.Y(S17.bas), { "stroke-dasharray": "10 8" });
        const x = G.X(1.86), f = fleche(s.s7, "a", 5); f.set(x, G.Y(S17.bas), x, G.Y(S17.bord)); L(s.s7, "k-a", 4, G.X(1.6), G.Y(S17.bord), G.X(2), G.Y(S17.bord), { "stroke-dasharray": "10 8" }); lab(s.s7, x - 14, G.Y(41.3), "10 mJ", "nw-g s-a", "end");
      },
      render(s) { s.s7.style.opacity = ou(s.p.rv); },
    },
  };

  scene("courbe", {
    p: { jeu: "cuvettes", tit: "", sub: "", pe: 0, pp: 0, so: 0, ref: 0, rep: 0, rv: 0, rw: 0 },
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
        const gg = E("g", {}, g), y = 126 + i * 85;
        lab(gg, 56, y + 8, String(i + 1), "nw-g s-ink", "start"); lab(gg, 100, y, l[0], "nw-l s-ink", "start"); lab(gg, 100, y + 37, l[1], "nw-s s-c", "start");
        return gg;
      });
    },
    render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
