/**
 * Scènes de « La chute verticale », seconde partie : la courbe seule (`courbe`). Jeux : `trace` (la courbe de l'élève puis
 * la vraie), `tau` (palier, tangente, 5τ), `reglage` (m et k), `arch` (avec et sans la poussée d'Archimède), `vz`
 * (diagramme de la balle lancée), `euler` (pas à pas), `bac21`, `bac24`, `v2` (vitesse limite dépassée).
 */
import { G, V0, BILLE, RHO_Q, T_COURBE, V_ENTREE, limite, tau, vF, euler, AB, BAC21, BAC24 } from "./chute-verticale-outils";

export function scenesB(ctx, O, D) {
  const { E, show, scene, clamp } = ctx;
  const { fx, setFx, titre } = O;
  const { ligne, poser, repere, trace, fleche } = D;

  const JEUX = {
    trace: { x: [0, T_COURBE, 0.2], y: [0, 2.5, 0.5], xl: "*t* (s)", yl: "*v* (m·s^{−1})" },
    tau: { x: [0, 1.2, 0.1], y: [0, 2.5, 0.5], xl: "*t* (s)", yl: "*v* (m·s^{−1})", dx: 2 },
    arch: { x: [0, T_COURBE, 0.2], y: [0, 2.5, 0.5], xl: "*t* (s)", yl: "*v* (m·s^{−1})" },
    entree: { x: [0, T_COURBE, 0.2], y: [0, 5, 1], xl: "*t* (s)", yl: "*v* (m·s^{−1})" },
    reglage: { x: [0, 2, 0.2], y: [0, 10, 1], xl: "*t* (s)", yl: "*v* (m·s^{−1})", dx: 5, dy: 2 },
    euler: { x: [0, 0.4, 0.05], y: [0, 2, 0.5], xl: "*t* (s)", yl: "*v* (m·s^{−1})", dx: 2 },
    vz: { x: [0, 1.6, 0.4], y: [-8, 8, 4], xl: "*t* (s)", yl: "*v*_{z} (m·s^{−1})", dx: 1 },
    bac21: { x: [0, 3.5, 0.5], y: [0, 35, 5], xl: "*t* (s)", yl: "*v* (m·s^{−1})" },
    bac24: { x: [0, 0.6, 0.05], y: [0, 0.8, 0.1], xl: "*t* (s)", yl: "*v*_{z} (m·s^{−1})", dx: 2 },
  };

  scene("courbe", {
    p: { jeu: "trace", tit: "", sub: "", real: 0, pal: 0, tan: 0, five: 0, lect: 0, av: 0, m: BILLE.m, k: BILLE.k, n: 0, dt: 0.05, ex: 0, un: 0, demi: 0, bil: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      this.rep = E("g", {}, g);
      const c = (cls, w, dash) => E("path", { class: `nofill ${cls}`, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round", ...(dash ? { "stroke-dasharray": dash } : {}) }, g);
      this.mine = c("k-a", 5); this.c0 = c("k-dim", 4, "10 9"); this.c1 = c("k-ink", 4.5); this.c2 = c("k-a", 4.5);
      this.pal = c("k-a", 2.5, "12 8"); this.tan = c("k-a", 3); this.five = c("k-dim", 3, "8 8");
      this.pts = E("g", {}, g);
      this.lpal = fx(g, 0, 0, "", "t-lab s-ink", "end");
      this.ltan = fx(g, 0, 0, "", "t-lab s-ink");
      this.lect = fx(g, 520, 688, "", "t-cle s-ink", "middle");
      this.l1 = fx(g, 0, 0, "", "t-lab s-ink"); this.l2 = fx(g, 0, 0, "", "t-lab s-ink");
      /* la bille qui entre trop vite, à côté de sa courbe */
      this.bil = E("g", {}, g);
      E("circle", { cx: 200, cy: 390, r: 22, class: "s-ink" }, this.bil);
      // les deux forces partent des bords de la bille ; f⃗ et a⃗ suivent la courbe (render)
      fleche(this.bil, "ink", 6).set(200, 412, 200, 492); this.bf = fleche(this.bil, "a", 6);
      /* a⃗ à l’entrée, gardée en pointillés : l’image finale (a = 0) ne doit pas contredire la réponse */
      this.bmem = E("g", {}, this.bil);
      ligne(this.bmem, "k-dim", 5, 262, 440, 262, 440 - 10 * G * (V_ENTREE / limite(BILLE) - 1), "7 8");
      const yh = 440 - 10 * G * (V_ENTREE / limite(BILLE) - 1);
      ligne(this.bmem, "k-dim", 5, 262, yh, 250, yh + 18); ligne(this.bmem, "k-dim", 5, 262, yh, 274, yh + 18);
      fx(this.bmem, 262, 526, "*a⃗* à l’entrée", "t-sous", "middle");
      this.ba = fleche(this.bil, "a", 7);
      fx(this.bil, 216, 490, "*P⃗*", "t-cle s-ink"); this.blf = fx(this.bil, 216, 0, "*f⃗*", "t-cle s-a"); this.bla = fx(this.bil, 278, 0, "*a⃗*", "t-cle s-a");
      this.bet = fx(this.bil, 220, 560, "", "t-lab s-ink", "middle");
      this.zone = E("rect", { x: 160, y: 140, width: 780, height: 460, class: "cv-zone" }, g);
      this.zone.style.pointerEvents = "none";
      this.key = ""; this.vals = null;
    },
    render() {
      const p = this.p, j = p.jeu, J = JEUX[j];
      const demi = j === "euler" && p.demi > 0.5;
      this.ti.set(p.tit, demi ? "pas de 0,025 s (en gris : 0,05 s)" : p.sub);
      show(this.bil, j === "entree" ? p.bil : 0);
      if (j === "entree") {
        const o = { ...BILLE, v0: V_ENTREE }, v = vF(T_COURBE * p.real, o);
        const Lf = 80 * ((o.k * v) / (o.m * G)), La = 10 * ((o.k / o.m) * v - G); // 80 px pour le poids
        this.bf.set(200, 368, 200, 368 - Lf); this.ba.set(262, 440, 262, 440 - La);
        this.blf.setAttribute("y", 368 - Lf + 24); this.bla.setAttribute("y", 440 - La / 2 + 8); this.bla.style.opacity = La >= 6 ? 1 : 0;
        this.bmem.style.opacity = Math.max(0, Math.min(1, (p.real - 0.15) * 3));
        setFx(this.bet, p.real < 0.02 ? "à l’entrée" : p.real > 0.98 ? "à la fin : *a* = 0" : "en ralentissant");
      }
      if (this.key !== j) { this.key = j; this.R = repere(this.rep, { boite: [j === "entree" ? 400 : 160, 160, 930, 590], ...J }); }
      const { X, Y } = this.R, xmax = J.x[1];
      let c0 = "", c1 = "", c2 = "", pal = "", tn = "", five = "", lpal = null, ltan = null;
      const vide = () => { this.pts.textContent = ""; };
      vide(); this.l1.style.opacity = this.l2.style.opacity = 0;
      const lab = (t, x, y, s, a = "start", cls) => { setFx(t, s); t.setAttribute("x", x); t.setAttribute("y", y); t.setAttribute("text-anchor", a); t.style.opacity = 1; };
      // la courbe tracée par l'élève (49 valeurs, 0 à 1 de l'axe des vitesses)
      const vals = this.vals;
      let m = "";
      if (j === "trace" && vals) { let pre = false; vals.forEach((v, i) => { if (v == null) { pre = false; return; } m += `${pre ? "L" : "M"}${X((xmax * i) / (vals.length - 1)).toFixed(1)} ${Y(v * J.y[1]).toFixed(1)}`; pre = true; }); }
      this.mine.setAttribute("d", m);
      if (j === "trace") c1 = trace((t) => vF(t, BILLE), 0, xmax * p.real, X, Y);
      if (j === "tau" || j === "arch") {
        const vl = limite(BILLE);
        c1 = trace((t) => vF(t, BILLE), 0, xmax, X, Y);
        if (p.pal > 0.01) pal = trace(() => vl, 0, xmax, X, Y, 2);
        if (p.tan > 0.01) tn = trace((t) => G * t, 0, Math.min(tau(BILLE) * 1.2, J.y[1] / G), X, Y, 2);
        if (p.five > 0.01) five = `M${X(5 * tau(BILLE))} ${Y(0)}V${Y(J.y[1])}`;
        if (j === "arch") {
          const o = { ...BILLE, q: RHO_Q };
          c2 = p.av > 0.01 ? trace((t) => vF(t, o), 0, xmax * p.av, X, Y) : "";
          if (p.av > 0.99) { lab(this.l1, X(xmax), Y(vl) - 14, "sans Archimède", "end"); lab(this.l2, X(xmax), Y(limite(o)) + 30, "avec Archimède", "end"); }
        }
      }
      if (j === "entree") {
        const vl = limite(BILLE), o = { ...BILLE, v0: V_ENTREE };
        pal = trace(() => vl, 0, xmax, X, Y, 2);
        c1 = trace((t) => vF(t, o), 0, Math.max(0.001, xmax * p.real), X, Y);
        lab(this.lpal, X(xmax), Y(vl) + 30, "*v*_{ℓ}", "end");
        E("circle", { cx: X(0), cy: Y(V_ENTREE), r: 9, class: "s-ink" }, this.pts);
      } else this.lpal.style.opacity = 0;
      if (j === "reglage") {
        const o = { m: p.m, k: p.k }, vl = limite(o), ta = tau(o);
        // la courbe sort du cadre : on la coupe, l’aplatir dessinerait un faux palier
        const fin = vl > J.y[1] ? Math.min(xmax, -ta * Math.log(1 - J.y[1] / vl)) : xmax;
        c1 = trace((t) => vF(t, o), 0, fin, X, Y);
        if (vl <= J.y[1]) pal = trace(() => vl, 0, xmax, X, Y, 2);
        lab(this.l1, X(xmax), 624 + 62, "", "end");
        const f = (v) => v.toFixed(v < 1 ? 2 : 1).replace(".", ",");
        setFx(this.lect, `*v*_{ℓ} = ${f(vl)} m·s^{−1} ; τ = ${ta.toFixed(2).replace(".", ",")} s`);
      }
      this.lect.style.opacity = j === "reglage" ? 1 : 0;
      if (j === "euler") {
        const ex = p.ex > 0.01, N = demi ? 8 : Math.floor(p.n + 1e-6), dt = demi ? p.dt / 2 : p.dt, L = euler(AB, dt, Math.max(N, 1));
        if (demi) euler(AB, p.dt, 4).forEach((q) => E("circle", { cx: X(q.t), cy: Y(q.v), r: 8, class: "nofill k-dim", "stroke-width": 3 }, this.pts));
        if (ex) c0 = trace((t) => vF(t, BILLE), 0, xmax * p.ex, X, Y);
        let d = `M${X(0)} ${Y(0)}`;
        for (let i = 1; i <= N; i++) d += `L${X(L[i].t).toFixed(1)} ${Y(L[i].v).toFixed(1)}`;
        c2 = N > 0 ? d : "";
        for (let i = 0; i <= N; i++) E("circle", { cx: X(L[i].t), cy: Y(L[i].v), r: 8, class: "s-ink" }, this.pts);
        if (p.ex > 0.95) { lab(this.l1, X(xmax), Y(vF(xmax, BILLE)) + 74, "valeur exacte", "end"); lab(this.l2, 190, 190, "points : Euler", "start"); }
      }
      if (j === "vz") {
        c1 = `M${X(0)} ${Y(V0)}L${X(1.6)} ${Y(V0 - G * 1.6)}`;
        const cx = X(1.2), cy = Y(V0 - G * 1.2);
        E("circle", { cx, cy, r: 9, class: "s-a" }, this.pts);
        lab(this.l1, cx + 16, cy - 12, "*t* = 1,2 s", "start");
      }
      if (j === "bac21") {
        c1 = `M${X(0)} ${Y(0)}L${X(3.4)} ${Y(34)}`;
        BAC21.pts.forEach(([a, b]) => E("circle", { cx: X(a), cy: Y(b), r: 8, class: "s-a" }, this.pts));
      }
      if (j === "bac24") {
        c1 = trace((t) => BAC24.vl * (1 - Math.exp(-t / BAC24.tau)), 0, xmax, X, Y);
        pal = trace(() => BAC24.vl, 0.3, xmax, X, Y, 2);
        tn = `M${X(0)} ${Y(0)}L${X(0.8 / BAC24.a0)} ${Y(0.8)}`;
        lab(this.l1, X(0.8 / BAC24.a0) + 14, Y(0.77), "(T)", "start");
      }
      this.c0.setAttribute("d", c0); this.c1.setAttribute("d", c1); this.c2.setAttribute("d", c2);
      this.pal.setAttribute("d", pal); this.tan.setAttribute("d", tn); this.five.setAttribute("d", five);
      if (j === "tau" && p.five > 0.5) lab(this.l1, X(5 * tau(BILLE)) + 12, Y(0.45), "5τ");
      if (j === "tau" && p.lect > 0.5) {
        const xt = X(tau(BILLE)), yl = Y(limite(BILLE));
        E("line", { x1: xt, y1: yl, x2: xt, y2: Y(0), class: "k-a", "stroke-width": 3, "stroke-dasharray": "8 7" }, this.pts);
        E("circle", { cx: xt, cy: yl, r: 9, class: "s-a" }, this.pts);
        lab(this.l2, xt + 10, Y(0) - 10, "τ");
      }
    },
  });
}
