/* eslint-disable */
// @ts-nocheck
/**
 * Scène `courbe` de « Contrôler l'évolution » : une quantité en fonction du temps. Quatre jeux :
 *   - `controle` : la courbe de la leçon précédente devient un fantôme, un nouveau réactif change le palier (un MODÈLE, la figure le dit) ;
 *   - `doses` : le même mélange avec une, puis deux doses de catalyseur ;
 *   - `b17`, `b25` : les figures des sujets PC 2017 N et 2025 N, redessinées.
 */
import { N0, X_EQ, T_FIN, MOIS, xt, nEsterHydro, nAnhydride, nSoude, resteSoude, xDose, B17, B25, fr } from "./controle-evolution-outils";

const X0 = 120, X1 = 930, Y0 = 590, Y1 = 150;

export function scenesA(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;
  const L = (parent, cls, w, x1, y1, x2, y2, extra = {}) => E("line", { class: cls, "stroke-width": w, "stroke-linecap": "round", x1, y1, x2, y2, ...extra }, parent);
  const chemin = (fn, b, X, Y, n = 240) => { let d = ""; for (let i = 0; i <= n; i++) { const t = b * (i / n) * (i / n); d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(fn(t)).toFixed(1); } return d; };
  /** un quadrillage et ses axes : pas = grand carreau, fin = petit carreau, `tn` et `yn` : les graduations écrites */
  function grille(g, o) {
    const X = (t) => X0 + (t / o.tmax) * (X1 - X0), Y = (v) => Y0 - (v / o.ymax) * (Y0 - Y1);
    const trait = (x1, y1, x2, y2, maj) => { L(g, "k-dim", maj ? 1.5 : 0.8, x1, y1, x2, y2).style.opacity = maj ? 0.4 : 0.17; };
    for (let i = 0; i * o.tf <= o.tmax + 1e-6; i++) trait(X(i * o.tf), Y0, X(i * o.tf), Y1, i % o.tk === 0);
    for (let i = 0; i * o.yf <= o.ymax + 1e-6; i++) trait(X0, Y(i * o.yf), X1, Y(i * o.yf), i % o.yk === 0);
    L(g, "k-dim", 2.5, X0, Y0, X1 + 14, Y0); L(g, "k-dim", 2.5, X0, Y0, X0, Y1 - 14);
    o.tn.forEach((t) => lab(g, X(t), Y0 + 30, fr(t, 0), "ce-s s-c", "middle", 24));
    o.yn.forEach(([v, d]) => lab(g, X0 - 14, Y(v) + 8, fr(v, d), "ce-s s-c", "end", 24));
    lab(g, X1 + 10, Y0 + 62, o.xt, "ce-s s-c", "end", 24);
    lab(g, X0 - 40, Y1 - 24, o.yt, "ce-s s-c", "start", 24);
    return { X, Y };
  }
  const pointille = { "stroke-dasharray": "10 7" };

  scene("courbe", {
    p: { jeu: "controle", tit: "", sub: "", ac: 1, gh: 0, pal: 0, an: 0, ret: 0, hy: 0, sa: 0, b: 1, res: 0, c2: 0, lect: 0, td: 0, fin: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      /* ================= controle ================= */
      const A = this.A = E("g", {}, g);
      const ga = this.ga = grille(A, { tmax: T_FIN, tf: 1, tk: 1, ymax: 1, yf: 0.1, yk: 5, tn: [1, 2, 3, 4, 5, 6], yn: [[0, 0], [0.5, 1], [1, 0]], xt: "temps (mois)", yt: "ester (mol)" });
      const { X, Y } = ga;
      lab(A, X0, Y0 + 62, "courbes de la leçon (modèle)", "ce-s s-c", "start", 22);
      this.ac = E("path", { d: chemin(xt, T_FIN, X, Y), "stroke-width": 5 }, A);
      this.acT = lab(A, X(2.7), Y(0.46), "en tirets : avec l’acide", "ce-s s-c", "start", 25);
      this.pal = E("g", {}, A);
      L(this.pal, "k-dim", 2.5, X0, Y(X_EQ), X1, Y(X_EQ), pointille);
      lab(this.pal, X1 - 6, Y(X_EQ) + 38, `${fr(X_EQ, 2)} mol`, "ce-l s-ink", "end", 28);
      this.an = E("path", { class: "k-a nofill", "stroke-width": 5 }, A);
      this.anT = lab(A, X(0.9), Y(0.89), "avec l’anhydride", "ce-l s-a", "start", 28);
      this.anF = lab(A, X1 - 6, Y(0.89), `${fr(N0, 2)} mol`, "ce-l s-a", "end", 28);
      this.ret = lab(A, X(3), Y(0.25), "pas d’eau : pas de retour", "ce-l s-a", "middle", 30);
      this.hy = E("path", { d: chemin(nEsterHydro, T_FIN, X, Y), class: "ce-fantome nofill", "stroke-width": 5 }, A);
      this.hyT = lab(A, X(2.7), Y(0.8), "en tirets : avec l’eau", "ce-s s-c", "start", 25);
      this.sa = E("path", { class: "k-a nofill", "stroke-width": 5 }, A);
      this.saT = lab(A, X(0.7), Y(0.09), "avec la soude", "ce-l s-a", "start", 28);
      this.resL = L(A, "k-a", 2, X0, 0, X1, 0, { "stroke-dasharray": "4 8" });
      this.resT = lab(A, X1 - 6, 0, "", "ce-l s-a", "end", 28);

      /* ================= doses ================= */
      const D = this.D = E("g", {}, g);
      const gd = this.gd = grille(D, { tmax: MOIS, tf: 5, tk: 1, ymax: 1, yf: 0.1, yk: 5, tn: [5, 10, 15, 20, 25, 30], yn: [[0, 0], [0.5, 1], [1, 0]], xt: "temps (jours)", yt: "ester (mol)" });
      lab(D, X0, Y0 + 62, "courbes de la leçon (modèle)", "ce-s s-c", "start", 22);
      E("path", { d: chemin((t) => xDose(t, 1), MOIS, gd.X, gd.Y), class: "ce-fantome nofill", "stroke-width": 5 }, D);
      lab(D, gd.X(10), gd.Y(0.42), "en tirets : une dose", "ce-s s-c", "start", 25);
      this.c2 = E("path", { class: "k-a nofill", "stroke-width": 5 }, D);
      this.c2T = lab(D, gd.X(10), gd.Y(0.3), "en trait plein : deux doses", "ce-l s-a", "start", 27);
      this.c2P = lab(D, X1 - 6, gd.Y(X_EQ) - 22, `${fr(X_EQ, 2)} mol`, "ce-l s-a", "end", 28);

      /* ================= b17 ================= */
      const B = this.B = E("g", {}, g);
      const gb = grille(B, { tmax: B17.tmax, tf: 2, tk: 5, ymax: B17.xmax, yf: 0.02, yk: 5, tn: [10, 20, 30, 40, 50, 60, 70], yn: [[0, 0], [0.1, 1], [0.2, 1], [0.3, 1], [0.4, 1]], xt: "*t* (min)", yt: "*x* (mol)" });
      E("path", { d: chemin(B17.c1, B17.tmax, gb.X, gb.Y), class: "k-ink nofill", "stroke-width": 4 }, B);
      E("path", { d: chemin(B17.c2, B17.tmax, gb.X, gb.Y), class: "k-ink nofill", "stroke-width": 4 }, B);
      lab(B, gb.X(62), gb.Y(B17.x1) - 16, "(1)", "ce-l s-ink", "middle", 28);
      lab(B, gb.X(62), gb.Y(B17.x2) - 16, "(2)", "ce-l s-ink", "middle", 28);
      this.bL = E("g", {}, B);
      [B17.x1, B17.x2].forEach((x) => L(this.bL, "k-a", 2.5, X0, gb.Y(x), X1, gb.Y(x), pointille));
      lab(this.bL, gb.X(40), gb.Y(B17.x1) + 38, `*x*_{f} = ${fr(B17.x1, 2)} mol`, "ce-l s-a", "start", 27);
      lab(this.bL, gb.X(40), gb.Y(B17.x2) + 38, `*x*_{f} = ${fr(B17.x2, 2)} mol`, "ce-l s-a", "start", 27);
      this.bT = E("g", {}, B);
      [[B17.t1, B17.x1 / 2], [B17.t2, B17.x2 / 2]].forEach(([t, x]) => { L(this.bT, "k-a", 3, X0, gb.Y(x), gb.X(t), gb.Y(x), { "stroke-dasharray": "5 6" }); L(this.bT, "k-a", 3, gb.X(t), gb.Y(x), gb.X(t), Y0, { "stroke-dasharray": "5 6" }); E("circle", { cx: gb.X(t), cy: gb.Y(x), r: 8, class: "s-a" }, this.bT); });
      lab(this.bT, gb.X(B17.t1) + 22, gb.Y(B17.x1 / 2) + 34, `*t*_{1/2} ≈ ${fr(B17.t1, 0)} min`, "ce-l s-a", "start", 27);

      /* ================= b25 ================= */
      const C = this.C = E("g", {}, g);
      const gc = grille(C, { tmax: B25.tmax, tf: 6, tk: 5, ymax: B25.xmax, yf: B25.grad / 5, yk: 5, tn: [30, 60], yn: [[0, 0], [B25.grad, 1], [2 * B25.grad, 1]], xt: "*t* (min)", yt: "*x* (mmol)" });
      B25.c.forEach((c, i) => { E("path", { d: chemin(c, B25.tmax, gc.X, gc.Y), class: "k-ink nofill", "stroke-width": 4 }, C); lab(C, gc.X([62, 118, 168][i]), gc.Y(c([62, 118, 168][i])) + (i ? 44 : 46), `(${"abc"[i]})`, "ce-l s-ink", "start", 28); });
      this.cF = E("g", {}, C);
      [1, 2].forEach((i) => { const y = gc.Y(B25.c[i](B25.tmax)); E("path", { d: `M${X1 - 4} ${y - 4}l34 ${i === 1 ? -9 : -16}`, class: "k-a", "stroke-width": 5, "stroke-linecap": "round" }, this.cF); E("path", { d: `M${X1 + 44} ${y - (i === 1 ? 16 : 26)}l-18 -4 8 16z`, class: "s-a" }, this.cF); });
      lab(this.cF, X1 - 10, gc.Y(16), "(b) et (c) montent encore", "ce-l s-a", "end", 28);
    },
    render() {
      const p = this.p, { X, Y } = this.ga;
      this.ti.set(p.tit, p.sub);
      show(this.A, p.jeu === "controle" ? 1 : 0); show(this.D, p.jeu === "doses" ? 1 : 0); show(this.B, p.jeu === "b17" ? 1 : 0); show(this.C, p.jeu === "b25" ? 1 : 0);
      show(this.bL, clamp(p.lect, 0, 1)); show(this.bT, clamp(p.td, 0, 1)); show(this.cF, clamp(p.fin, 0, 1));
      const trace = (el, fn, v, tm, G) => { el.setAttribute("d", v > 0.001 ? chemin(fn, tm * clamp(v, 0, 1), G.X, G.Y) : ""); show(el, v > 0.001 ? 1 : 0); };
      const etq = (v) => clamp(v * 3 - 2, 0, 1);
      trace(this.c2, (t) => xDose(t, 2), p.c2, MOIS, this.gd); show(this.c2T, etq(p.c2)); show(this.c2P, etq(p.c2));
      this.ac.setAttribute("class", p.gh > 0.5 ? "ce-fantome nofill" : "k-ink nofill");
      show(this.ac, clamp(p.ac, 0, 1)); show(this.acT, p.gh > 0.5 ? clamp(p.ac, 0, 1) : 0);
      show(this.pal, clamp(p.pal, 0, 1));
      trace(this.an, nAnhydride, p.an, T_FIN, this.ga); show(this.anT, etq(p.an)); show(this.anF, etq(p.an));
      show(this.ret, clamp(p.ret, 0, 1));
      show(this.hy, clamp(p.hy, 0, 1)); show(this.hyT, clamp(p.hy, 0, 1));
      const b = Math.max(0, p.b);
      trace(this.sa, (t) => nSoude(t, b), p.sa, T_FIN, this.ga); show(this.saT, p.res > 0.5 ? 0 : etq(p.sa));
      const r = resteSoude(b), y = Y(r);
      this.resL.setAttribute("y1", y.toFixed(1)); this.resL.setAttribute("y2", y.toFixed(1)); show(this.resL, clamp(p.res, 0, 1));
      this.resT.setAttribute("y", (r > 0.85 ? y + 40 : y - 14).toFixed(1));
      setFx(this.resT, `il reste ${fr(r, 2)} mol`); show(this.resT, clamp(p.res, 0, 1));
    },
  });
}
