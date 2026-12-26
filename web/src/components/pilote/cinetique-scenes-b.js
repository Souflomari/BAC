/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La cinétique chimique » (V3), deuxième partie : la scène `courbe`, copie adaptée de la scène du
 * même nom de « Le dipôle RC » (la courbe, la tangente, la lecture) avec un quadrillage principal et secondaire
 * (nouveau paramètre `grille`) et une tangente en un instant quelconque.
 *
 * Jeu `xt` (la figure-clé : x(t) du mélange de la leçon, un MODÈLE : jamais présenté comme une mesure) :
 *   grille  0 → 1 : le quadrillage         curve  0 → 1 : la courbe se trace
 *   pts     les deux premiers points (0 ; 0) et (4 min ; x mesuré) ; np 0 → 7 : les points du reveal de `points`, un à un
 *   prol    le prolongement en pointillés des deux premiers points ; v8 : le repère vertical à 8 min
 *   xmax    la droite x = x_max            tg0, tg1  les tangentes en 0 et en t₁ = 10 min (tg1 : avec sa croix)
 *   ct      le curseur de `ralentit` : l'instant ; cto 0 → 1 : la tangente en cet instant et sa pente (jamais x)
 *   nh      n(H₂O₂)(t) en pointillés       ni  l'encart n(I⁻)(t) de 35 à 40 mmol, la droite n(I⁻) = 38 mmol
 *   demi    0 → 0,5 : la droite x = x_f/2 ; 0,5 → 1 : la verticale et « t_{1/2} »
 *   gh      la courbe à 40 °C (modèle)     demi2  la verticale de t_{1/2} à 40 °C
 *   vdef    l'étiquette v = (1/V)·dx/dt    tit, sub : titre et sous-titre imposés
 * Jeu `g10` (sujet 2010 : G en mS, t en min ; PAS de courbe, la figure n'est pas mesurée) : gf (G_f et G(t_{1/2})).
 * Jeu `s24` (figure 1 du sujet 2024 redessinée, 1 division = 40 h et 0,1 mmol) : xf (le palier), dm (x_f/2 et t_{1/2}).
 */
import {
  XMAX, X_AXE, T_FIN, TAU, TAU_CHAUD, T_DEMI, T_DEMI_CHAUD, X_DEMI, T1, TG0, TG1, T_TG1_PALIER, X4_MMOL, PROL_PENTE, POINTS,
  T_PARI, xt, dxt, nH, nI, N_I, NI_DEMI, S10, S24, fr, V_ML, T_FROID, T_CHAUD,
} from "./cinetique-outils";

export function scenesB(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;

  const X0 = 110, X1 = 940, Y0 = 560, Y1 = 120;
  const L = (parent, cls, w, x1, y1, x2, y2, extra = {}) => E("line", { class: cls, "stroke-width": w, "stroke-linecap": "round", x1, y1, x2, y2, ...extra }, parent);
  const setL = (l, x1, y1, x2, y2) => { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); };
  const setC = (c, x, y) => { c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1)); };
  const setT = (t, x, y) => { t.setAttribute("x", x.toFixed(1)); t.setAttribute("y", y.toFixed(1)); };
  const chemin = (fn, a, b, X, Y, n = 160) => { let d = ""; for (let i = 0; i <= n; i++) { const t = a + ((b - a) * i) / n; d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(fn(t)).toFixed(1); } return d; };
  const croix = (parent, cls) => { const g = E("g", {}, parent); L(g, cls, 4, -9, -9, 9, 9); L(g, cls, 4, -9, 9, 9, -9); return g; };

  /** la droite de pente m et d'ordonnée b, de t = a à t = z, rognée au cadre [0 ; tmax] × [0 ; xmax] */
  function segment(m, b, a, z, xmax, tmax) {
    let lo = Math.max(a, 0), hi = Math.min(z, tmax);
    if (m > 0) { hi = Math.min(hi, (xmax - b) / m); lo = Math.max(lo, (0 - b) / m); }
    return [lo, m * lo + b, hi, m * hi + b];
  }

  scene("courbe", {
    p: {
      jeu: "xt", tit: "", sub: "",
      grille: 1, curve: 0, pts: 0, np: 0, prol: 0, v8: 0, xmax: 0, tg0: 0, tg1: 0, ct: 0, cto: 0, nh: 0, ni: 0, demi: 0, gh: 0, demi2: 0, vdef: 0,
      gf: 0, xf: 0, dm: 0,
    },
    build(g) {
      this.ti = titre(g, "", "");

      /* ================= jeu xt ================= */
      const A = this.A = E("g", {}, g);
      const X = this.X = (t) => X0 + (t / T_FIN) * (X1 - X0), Y = this.Y = (x) => Y0 - (x / X_AXE) * (Y0 - Y1);
      this.gr = E("g", {}, A);
      for (let t = 0; t <= T_FIN + 1e-9; t += 2) { const maj = t % 10 === 0; const l = L(this.gr, "k-dim", maj ? 1.6 : 0.8, X(t), Y0, X(t), Y1); l.style.opacity = maj ? 0.4 : 0.22; }
      for (let i = 0; i <= 30; i++) { const x = i * 0.1, maj = i % 5 === 0; const l = L(this.gr, "k-dim", maj ? 1.6 : 0.8, X0, Y(x), X1, Y(x)); l.style.opacity = maj ? 0.4 : 0.22; }
      L(A, "k-dim", 2.5, X0, Y0, X1 + 10, Y0); L(A, "k-dim", 2.5, X0, Y0, X0, Y1 - 12);
      for (let t = 0; t <= T_FIN + 1e-9; t += 10) lab(A, X(t), Y0 + 28, fr(t, 0), "t-sous s-c", "middle", 22);
      for (let i = 0; i <= 6; i++) lab(A, X0 - 12, Y(i * 0.5) + 7, fr(i * 0.5, 1), "t-sous s-c", "end", 22);
      lab(A, X1 + 8, Y0 + 56, "*t* (min)", "ci-l s-c", "end", 24);
      lab(A, X0 + 10, Y1 - 24, "*x* (mmol)", "ci-l s-c", "start", 24);

      /* l'encart n(I⁻) : sous le palier, dans son cadre, avec sa propre échelle de temps (de 0 à T_FIN) ; la courbe x(t)
         passe au-dessus de son bord haut (x = 1,5 mmol à 14 min) */
      const I = this.I = E("g", {}, A);
      const BX0 = X(14), BX1 = X1 + 10, BY0 = 362, BY1 = 548;
      const IX0 = BX0 + 52, IX1 = BX1 - 110, IY0 = 516, IY1 = 408;
      const Xi = this.Xi = (t) => IX0 + (t / T_FIN) * (IX1 - IX0);
      const Yi = this.Yi = (n) => IY0 - ((n - 35) / 5) * (IY0 - IY1);
      E("rect", { x: BX0, y: BY0, width: BX1 - BX0, height: BY1 - BY0, class: "s-bg k-dim", "stroke-width": 1.5 }, I);
      lab(I, BX0 + 14, BY0 + 28, "*n*(I^{−}) (mmol)", "ci-l s-ink", "start", 24);
      L(I, "k-dim", 2, IX0, IY0, IX1 + 10, IY0); L(I, "k-dim", 2, IX0, IY0, IX0, IY1 - 6);
      for (let n = 35; n <= 40; n++) { L(I, "k-dim", 1.5, IX0 - 6, Yi(n), IX0, Yi(n)); if (n % 2 === 0) lab(I, IX0 - 12, Yi(n) + 7, fr(n, 0), "t-sous s-c", "end", 22); }
      for (let t = 0; t <= T_FIN + 1e-9; t += 10) { L(I, "k-dim", 1.5, Xi(t), IY0, Xi(t), IY0 + 6); lab(I, Xi(t), IY0 + 26, fr(t, 0), "t-sous s-c", "middle", 22); }
      lab(I, IX1 + 22, IY0 + 26, "*t* (min)", "ci-l s-c", "start", 22);
      E("path", { d: chemin((t) => nI(t), 0, T_FIN, Xi, Yi), class: "k-ink nofill", "stroke-width": 3.5 }, I);
      this.iL = E("g", {}, I);
      L(this.iL, "k-a", 2.5, IX0, Yi(NI_DEMI), Xi(T_DEMI), Yi(NI_DEMI), { "stroke-dasharray": "7 6" });
      L(this.iL, "k-a", 2.5, Xi(T_DEMI), Yi(NI_DEMI), Xi(T_DEMI), IY0, { "stroke-dasharray": "7 6" });
      this.iT = lab(I, IX1, Yi(NI_DEMI) - 12, `*n*(I^{−}) = ${fr(NI_DEMI, 0)} mmol`, "ci-l s-a", "end", 24);

      /* la courbe à 40 °C et ses étiquettes (sous les autres tracés, pour que la verticale passe dessus) */
      this.cvG = E("path", { d: chemin((t) => xt(t, TAU_CHAUD), 0, T_FIN, X, Y, 200), class: "k-ink nofill", "stroke-width": 3.5, pathLength: 1000, "stroke-dasharray": "0 1000" }, A);
      this.cvH = E("path", { d: chemin(nH, 0, T_FIN, X, Y), class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "3 7", "stroke-linecap": "round" }, A);
      this.nhT = lab(A, X(1.2), Y(1.85), "*n*(H_{2}O_{2})", "ci-l s-ink", "start", 24);
      this.cv = E("path", { d: chemin((t) => xt(t), 0, T_FIN, X, Y, 200), class: "k-ink nofill", "stroke-width": 4, pathLength: 1000, "stroke-dasharray": "0 1000" }, A);
      this.l20 = lab(A, X(14.5), Y(1.1), `${fr(T_FROID, 0)} °C`, "ci-l s-ink", "start", 24);
      this.l40 = lab(A, X(4.7), Y(1.6), `${fr(T_CHAUD, 0)} °C`, "ci-l s-ink", "end", 24);

      this.pr = L(A, "k-dim", 2.5, X(0), Y(0), X(1), Y(1), { "stroke-dasharray": "8 7" });
      this.v8 = L(A, "k-dim", 2, X(T_PARI), Y0, X(T_PARI), Y1 + 20);
      this.xm = E("g", {}, A);
      L(this.xm, "k-dim", 2.5, X0, Y(XMAX), X1, Y(XMAX), { "stroke-dasharray": "10 6" });
      lab(this.xm, X1 - 4, Y(XMAX) - 12, `*x*_{max} = ${fr(XMAX, 1)} mmol`, "ci-l s-ink", "end", 24);
      this.tg0 = L(A, "k-a", 3.5, 0, 0, 0, 0);
      this.tg1 = L(A, "k-a", 3.5, 0, 0, 0, 0);
      this.x1 = croix(A, "k-a");
      this.tgc = L(A, "k-a", 3.5, 0, 0, 0, 0);
      this.xc = croix(A, "k-a");
      this.pente = lab(A, X1 - 4, Y(2.85), "", "ci-l s-a", "end", 26);
      this.vd = lab(A, X(1), Y(2.85), "*v* = (1/*V*)·d*x*/d*t*", "ci-g s-a", "start", 30);
      // les points : (0 ; 0), (4 min ; x mesuré), puis ceux du reveal
      this.p0 = [E("circle", { r: 7, class: "s-ink" }, A), E("circle", { r: 7, class: "s-ink" }, A)];
      setC(this.p0[0], X(0), Y(0)); setC(this.p0[1], X(4), Y(X4_MMOL));
      this.pn = POINTS.map(([t, x]) => { const c = E("circle", { r: 7, class: "s-ink" }, A); setC(c, X(t), Y(x)); return c; });
      // t_{1/2}
      this.dl = L(A, "k-a", 3, X0, Y(X_DEMI), X(T_DEMI), Y(X_DEMI), { "stroke-dasharray": "9 6" });
      this.dv = L(A, "k-a", 3, X(T_DEMI), Y(X_DEMI), X(T_DEMI), Y0, { "stroke-dasharray": "9 6" });
      this.dxf = lab(A, X(T_DEMI) + 16, Y(X_DEMI) + 30, "*x*_{f}/2", "ci-l s-a", "start", 24);
      this.dt = lab(A, X(T_DEMI) + 10, Y0 - 14, "*t*_{1/2}", "ci-g s-a", "start", 30);
      this.d2 = L(A, "k-a", 3, X(T_DEMI_CHAUD), Y(X_DEMI), X(T_DEMI_CHAUD), Y0, { "stroke-dasharray": "9 6" });
      this.d2t = lab(A, X(T_DEMI_CHAUD) + 10, Y0 - 14, `*t*_{1/2} à ${fr(T_CHAUD, 0)} °C`, "ci-g s-a", "start", 28);

      /* ================= jeu g10 ================= */
      const G = this.G = E("g", {}, g);
      const Xg = this.Xg = (t) => X0 + (t / 90) * (X1 - X0), Yg = this.Yg = (v) => Y0 - (v / 3) * (Y0 - Y1);
      for (let t = 0; t <= 90; t += 10) { const l = L(G, "k-dim", 1.2, Xg(t), Y0, Xg(t), Y1); l.style.opacity = 0.3; }
      for (let i = 0; i <= 6; i++) { const l = L(G, "k-dim", 1.2, X0, Yg(i * 0.5), X1, Yg(i * 0.5)); l.style.opacity = 0.3; }
      L(G, "k-dim", 2.5, X0, Y0, X1 + 10, Y0); L(G, "k-dim", 2.5, X0, Y0, X0, Y1 - 12);
      for (let t = 0; t <= 90; t += 10) lab(G, Xg(t), Y0 + 28, fr(t, 0), "t-sous s-c", "middle", 22);
      for (let i = 0; i <= 6; i++) lab(G, X0 - 12, Yg(i * 0.5) + 7, fr(i * 0.5, 1), "t-sous s-c", "end", 22);
      lab(G, X1 + 8, Y0 + 56, "*t* (min)", "ci-l s-c", "end", 24);
      lab(G, X0 + 10, Y1 - 24, "*G* (mS)", "ci-l s-c", "start", 24);
      L(G, "k-ink", 3, X0, Yg(S10.G0), X1, Yg(S10.G0), { "stroke-dasharray": "10 6" });
      lab(G, X1 - 4, Yg(S10.G0) - 12, `*G*_{0} = ${fr(S10.G0, 1)} mS`, "ci-l s-ink", "end", 26);
      lab(G, 520, 350, "la courbe du sujet n’est pas redessinée", "ci-s s-c", "middle", 22);
      this.gG = E("g", {}, G);
      L(this.gG, "k-a", 3, X0, Yg(S10.Gdemi), X1, Yg(S10.Gdemi), { "stroke-dasharray": "10 6" });
      lab(this.gG, X1 - 4, Yg(S10.Gdemi) - 12, `*G*(*t*_{1/2}) = ${fr(S10.Gdemi, 2)} mS`, "ci-l s-a", "end", 26);
      L(this.gG, "k-ink", 3, X0, Yg(S10.Gf), X1, Yg(S10.Gf), { "stroke-dasharray": "10 6" });
      lab(this.gG, X1 - 4, Yg(S10.Gf) + 34, `*G*_{f} = ${fr(S10.Gf, 2)} mS`, "ci-l s-ink", "end", 26);

      /* ================= jeu s24 ================= */
      const S = this.S = E("g", {}, g);
      const Xs = this.Xs = (t) => X0 + (t / S24.cadre) * (X1 - X0), Ys = this.Ys = (x) => Y0 - (x / 0.55) * (Y0 - Y1);
      for (let i = 0; i <= 60; i++) { const maj = i % 10 === 0, l = L(S, "k-dim", maj ? 1.6 : 0.7, Xs(i * S24.carre), Y0, Xs(i * S24.carre), Y1); l.style.opacity = maj ? 0.45 : 0.18; }
      for (let i = 0; i <= 55; i++) { const maj = i % 10 === 0, l = L(S, "k-dim", maj ? 1.6 : 0.7, X0, Ys(i * 0.01), X1, Ys(i * 0.01)); l.style.opacity = maj ? 0.45 : 0.18; }
      L(S, "k-dim", 2.5, X0, Y0, X1 + 10, Y0); L(S, "k-dim", 2.5, X0, Y0, X0, Y1 - 12);
      [40, 80].forEach((t) => lab(S, Xs(t), Y0 + 28, fr(t, 0), "t-sous s-c", "middle", 22));
      [0.1, 0.2].forEach((x) => lab(S, X0 - 12, Ys(x) + 7, fr(x, 1), "t-sous s-c", "end", 22));
      lab(S, X1 + 8, Y0 + 56, "*t* (h)", "ci-l s-c", "end", 24);
      lab(S, X0 + 10, Y1 - 24, "*x* (mmol)", "ci-l s-c", "start", 24);
      E("path", { d: chemin(S24.x, 0, S24.cadre, Xs, Ys, 240), class: "k-ink nofill", "stroke-width": 4 }, S);
      const [ta, xa, tb, xb] = segment(S24.tgPente, S24.tgB, 0, S24.cadre, 0.55, S24.cadre);
      L(S, "k-a", 3.5, Xs(ta), Ys(xa), Xs(tb), Ys(xb));
      lab(S, Xs(tb) + 8, Ys(xb) + 22, "(T)", "ci-g s-a", "start", 28);
      const cx = croix(S, "k-a"); cx.setAttribute("transform", `translate(${Xs(S24.t1).toFixed(1)} ${Ys(S24.x(S24.t1)).toFixed(1)})`);
      this.sXf = E("g", {}, S);
      L(this.sXf, "k-ink", 2.5, X0, Ys(S24.xf), X1, Ys(S24.xf), { "stroke-dasharray": "10 6" });
      lab(this.sXf, X1 - 4, Ys(S24.xf) - 12, `*x*_{f} ≈ ${fr(S24.xf, 2)} mmol`, "ci-l s-ink", "end", 24);
      this.sDm = E("g", {}, S);
      L(this.sDm, "k-a", 3, X0, Ys(S24.xf / 2), Xs(S24.tdemi), Ys(S24.xf / 2), { "stroke-dasharray": "9 6" });
      L(this.sDm, "k-a", 3, Xs(S24.tdemi), Ys(S24.xf / 2), Xs(S24.tdemi), Y0, { "stroke-dasharray": "9 6" });
      lab(this.sDm, Xs(S24.tdemi) + 10, Ys(S24.xf / 2) + 30, `*x* = ${fr(S24.xf / 2, 2)} mmol`, "ci-l s-a", "start", 24);
      lab(this.sDm, Xs(S24.tdemi) + 10, Y0 - 14, `*t*_{1/2} ≈ ${fr(S24.tdemi, 0)} h`, "ci-g s-a", "start", 28);
    },
    render() {
      const p = this.p, X = this.X, Y = this.Y;
      show(this.A, p.jeu === "xt" ? 1 : 0); show(this.G, p.jeu === "g10" ? 1 : 0); show(this.S, p.jeu === "s24" ? 1 : 0);
      if (p.jeu === "g10") {
        show(this.gG, clamp(p.gf, 0, 1));
        this.ti.set(p.tit || "Bac PC 2010, session normale", p.sub || "saponification d’un ester");
        return;
      }
      if (p.jeu === "s24") {
        show(this.sXf, clamp(p.xf, 0, 1)); show(this.sDm, clamp(p.dm, 0, 1));
        this.ti.set(p.tit || "Bac PC 2024, session normale", p.sub || "exercice 1, partie 1 : vitamine C, figure 1");
        return;
      }
      show(this.gr, clamp(p.grille, 0, 1));
      const dash = (el, v) => el.setAttribute("stroke-dasharray", `${(clamp(v, 0, 1) * 1000).toFixed(0)} 1000`);
      dash(this.cv, p.curve); dash(this.cvG, p.gh);
      show(this.l20, p.gh > 0.5 ? 1 : 0); show(this.l40, clamp(p.gh * 2 - 1, 0, 1));
      // les points
      show(this.p0[0], p.pts); show(this.p0[1], p.pts);
      this.pn.forEach((c, i) => show(c, clamp(p.np - i, 0, 1)));
      // le prolongement, rogné au cadre
      show(this.pr, p.prol);
      const tp = Math.min(T_FIN, X_AXE / PROL_PENTE);
      setL(this.pr, X(0), Y(0), X(tp), Y(PROL_PENTE * tp));
      show(this.v8, p.v8);
      show(this.xm, p.xmax);
      // tangentes : en 0, en t1, au curseur
      const tang = (el, m, b, a, z) => { const [t0, x0, t1, x1] = segment(m, b, a, z, X_AXE, T_FIN); setL(el, X(t0), Y(x0), X(t1), Y(x1)); };
      tang(this.tg0, TG0.m, TG0.b, 0, 15); show(this.tg0, p.tg0);
      tang(this.tg1, TG1.m, TG1.b, 0, T_TG1_PALIER); show(this.tg1, p.tg1);
      this.x1.setAttribute("transform", `translate(${X(T1).toFixed(1)} ${Y(xt(T1)).toFixed(1)})`); show(this.x1, p.tg1);
      const on = p.cto > 0.01;
      // pendant un fondu de sortie, la tangente reste à l'instant où on l'a laissée (sinon elle glisse vers ct = 0)
      if (!on) this.ctVu = null; else if (p.cto >= 0.99 || this.ctVu == null) this.ctVu = p.ct;
      if (on) {
        const tc = p.cto >= 0.99 ? p.ct : this.ctVu;
        const m = dxt(tc), b = xt(tc) - m * tc;
        tang(this.tgc, m, b, tc - 8, tc + 8);
        this.xc.setAttribute("transform", `translate(${X(tc).toFixed(1)} ${Y(xt(tc)).toFixed(1)})`);
        setFx(this.pente, `pente : ${fr(m, 3)} mmol·min^{−1}`);
      }
      show(this.tgc, p.cto); show(this.xc, p.cto); show(this.pente, p.cto);
      show(this.vd, p.vdef);
      show(this.cvH, p.nh); show(this.nhT, p.nh);
      // l'encart
      show(this.I, clamp(p.ni * 2, 0, 1)); show(this.iL, clamp(p.ni * 2 - 1, 0, 1)); show(this.iT, clamp(p.ni * 2 - 1, 0, 1));
      // t_{1/2} : la droite, puis la verticale, puis le nom
      const d1 = clamp(p.demi * 2, 0, 1), d2 = clamp(p.demi * 2 - 1, 0, 1);
      this.dl.setAttribute("x2", (X0 + d1 * (X(T_DEMI) - X0)).toFixed(1));
      show(this.dl, d1 > 0 ? 1 : 0); show(this.dxf, clamp(p.demi * 4 - 0.2, 0, 1) > 0.5 ? 1 : 0);
      this.dv.setAttribute("y2", (Y(X_DEMI) + d2 * (Y0 - Y(X_DEMI))).toFixed(1));
      show(this.dv, d2 > 0 ? 1 : 0); show(this.dt, d2 > 0.97 ? 1 : 0);
      this.d2.setAttribute("y2", (Y(X_DEMI) + clamp(p.demi2, 0, 1) * (Y0 - Y(X_DEMI))).toFixed(1));
      show(this.d2, p.demi2 > 0 ? 1 : 0); show(this.d2t, p.demi2 > 0.97 ? 1 : 0);
      this.ti.set(p.tit || "*x*(*t*) du mélange", p.sub || `*V* = ${fr(V_ML, 0)} mL · courbe de la leçon (modèle)`);
    },
  });
}
