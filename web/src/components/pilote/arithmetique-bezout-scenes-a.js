/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Diviser, Bézout, Gauss », première partie.
 *
 *   `savoir`  des objets rangés en lignes (copie adaptée de `urne`, denombrement-scenes-b.js) : 43 stylos. tri 0 à 1 : ils se
 *             rangent par boîtes de 8 ; rs 0 à 1 : le reste se marque.
 *   `droite`  l'axe gradué, la figure-clé (copie adaptée de `echelle`, evolution-spontanee-scenes-a.js) :
 *             lo, hi, pas (l'écart des graduations), T (les valeurs écrites), pts [[valeur, texte]] et po,
 *             A : les flèches [[de, à, texte, dessous ?]], dévoilées une à une par f ; C : les cases marquées et co ;
 *             pion : sa place (il glisse), pi : sa présence.
 *   `grille`  une ligne de table modulo n (copie adaptée de `grille`, denombrement-scenes-a.js) : vu : les colonnes remplies,
 *             evo : les cases qui conviennent.
 * Avant une réponse, f, co, evo, tri et rs valent 0.
 */
export function scenesA(ctx, O) {
  const { E, lerp, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => v.toFixed(1), u01 = (v) => clamp(v, 0, 1);

  /* ============================== savoir ============================== */
  scene("savoir", {
    p: { tri: 0, rs: 0 },
    build(g) {
      this.T = titre(g, "43 stylos à ranger", "Une boîte contient 8 stylos");
      this.B = Array.from({ length: 5 }, (_, k) => E("rect", { x: 226, y: 146 + k * 74, width: 548, height: 60, rx: 8, class: "nofill k-dim", "stroke-width": 2.5 }, g));
      this.S = Array.from({ length: 43 }, () => E("rect", { width: 12, height: 42, rx: 5, class: "s-ink" }, g));
      this.R = fx(g, 480, 562, "", "s-a ab-f", "start", 36);
    },
    render() {
      const t = u01(this.p.tri), rs = u01(this.p.rs);
      this.S.forEach((r, i) => {
        // en vrac : cinq rangs de neuf, un peu décalés ; rangés : huit par boîte
        const x0 = 266 + (i % 9) * 56 + (Math.floor(i / 9) % 2) * 14, y0 = 160 + Math.floor(i / 9) * 76, x1 = 254 + (i % 8) * 66, y1 = 155 + Math.floor(i / 8) * 74 + (i >= 40 ? 10 : 0);
        r.setAttribute("x", f1(lerp(x0, x1, t))); r.setAttribute("y", f1(lerp(y0, y1, t)));
        r.setAttribute("class", i >= 40 && rs > 0.5 ? "s-a" : "s-ink");
      });
      this.B.forEach((b) => show(b, t)); setFx(this.R, "3 stylos restent"); show(this.R, rs);
    },
  });

  /* ============================== droite ============================== */
  const X0 = 60, X1 = 940, Y = 390;
  scene("droite", {
    p: { lo: -25, hi: 10, pas: 5, T: null, pts: [], po: 1, A: [], f: 0, C: [], co: 0, pion: 0, pi: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      E("line", { x1: X0 - 30, x2: X1 + 30, y1: Y, y2: Y, class: "k-ink", "stroke-width": 3 }, g);
      this.K = Array.from({ length: 41 }, () => ({ l: E("line", { y1: Y - 10, y2: Y + 10, class: "k-ink", "stroke-width": 2.5 }, g), t: fx(g, 0, Y + 48, "", "s-ink ab-f", "middle", 28) }));
      this.C = Array.from({ length: 41 }, () => E("circle", { cy: Y, r: 9, class: "s-a" }, g));
      this.A = Array.from({ length: 20 }, () => ({ p: E("path", { class: "k-a nofill", "stroke-width": 4, "stroke-linecap": "round" }, g), h: E("path", { class: "s-a" }, g), t: fx(g, 0, 0, "", "s-a ab-f", "middle", 34) }));
      this.P = Array.from({ length: 4 }, () => { const G = E("g", {}, g); E("line", { x1: 0, x2: 0, y1: Y + 14, y2: Y + 74, class: "k-dim", "stroke-width": 2 }, G); E("circle", { cx: 0, cy: Y, r: 10, class: "s-ink" }, G); return { G, t: fx(G, 0, Y + 108, "", "s-ink ab-f", "middle", 36) }; });
      this.pion = E("g", {}, g); E("path", { d: `M0 ${Y - 14} L-17 ${Y - 46} A19 19 0 1 1 17 ${Y - 46} Z`, class: "s-ink" }, this.pion);
    },
    X(v) { return X0 + ((v - this.p.lo) / (this.p.hi - this.p.lo)) * (X1 - X0); },
    haut(o) { return Math.min(150, Math.max(46, Math.abs(this.X(o[1]) - this.X(o[0])) * 0.5)); },
    render() {
      const p = this.p, X = (v) => this.X(v), n = Math.floor((p.hi - p.lo) / p.pas + 1e-9);
      const bas = p.A.reduce((m, o, i) => (o[3] ? Math.max(m, (this.haut(o) + (o[2] ? 56 : 20)) * u01(p.f - i)) : m), 0); // des flèches dessous : les nombres de l'axe passent sous elles
      this.T.set(p.ti, p.su);
      this.K.forEach((k, i) => {
        const v = p.lo + i * p.pas, on = i <= n;
        show(k.l, on ? 1 : 0); show(k.t, on && (!p.T || p.T.includes(v)) ? 1 : 0); if (!on) return;
        k.l.setAttribute("x1", f1(X(v))); k.l.setAttribute("x2", f1(X(v))); k.t.setAttribute("x", f1(X(v))); k.t.setAttribute("y", Y + 48 + bas); setFx(k.t, String(v).replace("-", "−"));
      });
      this.C.forEach((c, i) => { const v = p.C[i], on = v != null; show(c, on ? u01(p.co * p.C.length - i) : 0); if (on) c.setAttribute("cx", f1(X(v))); });
      this.P.forEach((q, i) => { const o = p.pts[i]; show(q.G, o ? u01(p.po) : 0); if (o) { q.G.setAttribute("transform", `translate(${f1(X(o[0]))} 0)`); setFx(q.t, o[1]); } });
      this.A.forEach((a, i) => {
        const o = p.A[i], t = o ? u01(p.f - i) : 0; [a.p, a.h, a.t].forEach((e) => show(e, t > 0.02 ? 1 : 0)); if (t <= 0.02) return;
        const xa = X(o[0]), xb = X(o[1]), s = o[3] ? 1 : -1, h = this.haut(o), y0 = Y + s * 16;
        const pt = (u) => [lerp(xa, xb, u), y0 + s * h * 4 * u * (1 - u)];
        let d = ""; for (let k = 0; k <= 24; k++) { const [x, y] = pt((k / 24) * t); d += `${k ? "L" : "M"}${f1(x)} ${f1(y)}`; }
        a.p.setAttribute("d", d);
        const [x, y] = pt(t), [u, v] = pt(Math.max(0, t - 0.08)), L = Math.hypot(x - u, y - v) || 1, c = (x - u) / L, z = (y - v) / L;
        a.h.setAttribute("d", `M${f1(x)} ${f1(y)}L${f1(x - 15 * c + 8 * z)} ${f1(y - 15 * z - 8 * c)}L${f1(x - 15 * c - 8 * z)} ${f1(y - 15 * z + 8 * c)}Z`);
        a.t.setAttribute("x", f1((xa + xb) / 2)); a.t.setAttribute("y", f1(s < 0 ? y0 - h - 16 : y0 + h + 38)); setFx(a.t, o[2] || ""); show(a.t, t > 0.9 ? 1 : 0);
      });
      show(this.pion, u01(p.pi)); this.pion.setAttribute("transform", `translate(${f1(X(p.pion))} 0)`);
    },
  });

  /* ============================== grille ============================== */
  const W = 118;
  scene("grille", {
    p: { vu: [], evo: 0 },
    build(g) {
      titre(g, "Modulo 6 : la ligne du 2", "On écrit le reste de 2*x* dans la division par 6");
      [["*x*", 262], ["2*x*", 392]].forEach(([t, y]) => fx(g, 176, y, t, "s-ink ab-f", "end", 40));
      this.C = Array.from({ length: 6 }, (_, i) => {
        const x = 206 + i * W;
        fx(g, x + W / 2, 262, String(i), "s-dim ab-f", "middle", 40);
        const r = E("rect", { x: x + 4, y: 322, width: W - 8, height: 106, rx: 6, class: "cell", "stroke-width": 3 }, g);
        return { r, t: fx(g, x + W / 2, 392, String((2 * i) % 6), "s-ink ab-f", "middle", 42) };
      });
    },
    render() {
      const p = this.p, evo = u01(p.evo);
      this.C.forEach((c, i) => { const on = (2 * i) % 6 === 4 && evo > 0.02; show(c.t, p.vu.includes(i) || p.evo > 0 ? 1 : 0); c.r.setAttribute("class", `cell${on ? " hl-a" : ""}`); c.r.style.strokeWidth = on ? "5px" : ""; });
    },
  });
}
