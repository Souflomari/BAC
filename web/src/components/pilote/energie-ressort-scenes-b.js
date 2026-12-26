/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L'énergie de l'oscillateur solide-ressort », deuxième partie : la scène `courbe` et ses jeux, puis `end`.
 *
 * `courbe` : `jeu` choisit la figure.
 *   aire       la force de la main, F = K·x, au-dessus du ressort. x : la position ; tri (0 → 1) l'aire de O à `x` ; rect : le
 *              rectangle en pointillé ; bande : l'aire de x₁ à x₂ ; num : les nombres
 *   cuvette    l'énergie en fonction de x, au-dessus du ressort, à la même abscisse. K X ; x : la position, ou mv = 1 : le solide est
 *              lâché de X et suit le temps (av, tps, l'amortissement q par période) ; pg pd : la parabole va de −pg à pd ;
 *              em : la ligne E_m (0 → 1) ; em0 : la ligne de départ, en pointillé ; sp sc : les segments E_pe et E_c ; barres ;
 *              bords : ±X_m ; num : nombres et quadrillage ; xmax emax : la fenêtre
 *   energies   E_pe et E_c en fonction de t : c2 la seconde courbe ; noms ; bas : x(t) dessous
 *   droite     E_pe en fonction de x²                amorti   x(t) d'un solide qui frotte
 *   svt25, pc17, pc15, sm23   les figures des sujets, redessinées        cube   le cube sur le plan (P)
 *   `rv` (0 → 1) montre ce que la réponse révèle.
 */
import { fr, epe, libre, amorti, K, X, EM, T0, M, DX, DX_P, FRO, S25, P17, x15, P15, e23, S23 } from "./energie-ressort-outils";
import { outilsDessin } from "./lois-de-newton-dessin";

export function scenesB(ctx, O, FIN) {
  const { E, clamp, scene } = ctx;
  const { setFx, titre, lab } = O;
  const { L, setL, setC, setT, ou, fleche } = outilsDessin(ctx);
  const PI = Math.PI;

  /* ---------- le temps : l'inverse de l'adoucissement du lecteur commun (comme dans le jeu `ressort`) ---------- */
  const inv = (k) => (k < 0.5 ? Math.cbrt(k / 4) : 1 - Math.cbrt(2 * (1 - k)) / 2);
  const duree = (p) => {
    const T = String(p.tps).split(";").map(Number), n = T.length - 1;
    if (n < 1) return T[0] || 0;
    const a = clamp(p.av, 0, n), i = Math.min(n - 1, Math.floor(a));
    return T[i] + (T[i + 1] - T[i]) * inv(clamp(a - i, 0, 1));
  };

  /* ---------- un graphe fixe : quadrillage, axes, nombres ---------- */
  function graphe(g, o) {
    const u0 = o.u0 || 0;
    const X = (u) => o.x0 + ((o.x1 - o.x0) * (u - u0)) / (o.u - u0), Y = (v) => o.y1 - ((o.y1 - o.y0) * (v - o.v0)) / (o.v1 - o.v0);
    let d = "";
    if (o.gu) for (let k = Math.ceil(u0 / o.gu - 1e-6); k * o.gu <= o.u + 1e-6; k++) d += `M${X(k * o.gu).toFixed(1)} ${o.y0}V${o.y1}`;
    if (o.gv) for (let k = Math.ceil(o.v0 / o.gv - 1e-6); k * o.gv <= o.v1 + 1e-6; k++) d += `M${o.x0} ${Y(k * o.gv).toFixed(1)}H${o.x1}`;
    if (d) E("path", { d, class: "k-dim nofill", "stroke-width": 1.2, opacity: 0.45 }, g);
    E("path", { d: `M${X(0)} ${o.y0 - 16}V${o.y1}M${o.x0} ${Y(0)}H${o.x1 + 16}`, class: "k-ink nofill", "stroke-width": 2.5 }, g);
    (o.lu || []).forEach(([u, s, dx]) => { L(g, "k-ink", 2.5, X(u), Y(0) - 5, X(u), Y(0) + 5); lab(g, X(u) + (dx || 0), o.bas ? o.y1 + 32 : Y(0) + 34, s, "nw-s s-c", "middle"); });
    (o.lv || []).forEach(([v, s]) => { L(g, "k-ink", 2.5, X(0) - 5, Y(v), X(0) + 5, Y(v)); lab(g, X(0) - 14, Y(v) + 9, s, "nw-s s-c", "end"); });
    if (o.nv) lab(g, X(0) + 14, o.y0 - 8, o.nv, "nw-l s-ink", "start");
    if (o.nu) lab(g, o.x1 + 24, Y(0) + (o.nuy || 9), o.nu, "nw-s s-c", o.nua || "start");
    return { X, Y };
  }
  const trace = (fn, u0, u1, G, n = 260) => { let d = ""; for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; d += `${i ? "L" : "M"}${G.X(u).toFixed(1)} ${G.Y(fn(u)).toFixed(1)}`; } return d; };
  const trait = (g, cls = "k-ink", w = 4.5, extra = {}) => E("path", { class: `${cls} nofill`, "stroke-width": w, "stroke-linejoin": "round", ...extra }, g);
  const plein = (g, fn, u0, u1, G, cls, w, extra) => { const t = trait(g, cls, w, extra); t.setAttribute("d", trace(fn, u0, u1, G)); return t; };
  const point = (g, x, y, cls = "s-a", r = 9) => E("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r, class: cls }, g);

  /* ---------- le ressort, sous un graphe : même abscisse que lui ---------- */
  const MUR = 66, YB = 566, YH = 440;                                // le mur, la hauteur du ressort, le bas du graphe
  function boucles(x1, x2, y, r) {
    const N = 9, b = 10, pas = (x2 - x1 - 2 * b) / N;
    let d = `M${x1.toFixed(1)} ${y}H${(x1 + b).toFixed(1)}`;
    for (let i = 0; i < N; i++) { const x = x1 + b + i * pas; d += `C${(x + pas * 0.9).toFixed(1)} ${y - r * 1.6} ${(x + pas * 1.3).toFixed(1)} ${y - r * 0.4} ${(x + pas * 0.62).toFixed(1)} ${y + r * 0.9}S${(x + pas * 0.55).toFixed(1)} ${y} ${(x + pas).toFixed(1)} ${y}`; }
    return d + `H${x2.toFixed(1)}`;
  }
  function montage(g, OX, fin) {
    const m = { l: 56, h: 52 }, sol = YB + m.h / 2;
    E("path", { d: `M${MUR} ${YB - 46}V${sol}H${fin}`, class: "k-ink nofill", "stroke-width": 3 }, g);
    E("path", { d: [0, 1, 2, 3].map((i) => `M${MUR} ${YB - 38 + i * 18}l-14 12`).join(""), class: "k-ink nofill", "stroke-width": 3 }, g);
    L(g, "k-dim", 2, OX, YH + 4, OX, sol + 14, { "stroke-dasharray": "3 9" });
    m.fil = E("path", { class: "k-a nofill", "stroke-width": 2.5, "stroke-dasharray": "7 7" }, g);   // coupé là où l'axe porte ses nombres
    m.sp = E("path", { class: "k-ink nofill", "stroke-width": 3, "stroke-linejoin": "round" }, g);
    m.b = E("rect", { width: m.l, height: m.h, y: YB - m.h / 2, class: "s-bg k-ink", "stroke-width": 3.5, rx: 3 }, g);
    m.pt = E("circle", { cy: YB, r: 4.5, class: "s-ink" }, g);
    lab(g, OX, sol + 46, "O", "nw-l s-ink", "middle");
    return { sol, set(cx, yh) { m.sp.setAttribute("d", boucles(MUR, cx - m.l / 2, YB, 15)); m.b.setAttribute("x", (cx - m.l / 2).toFixed(1)); m.pt.setAttribute("cx", cx.toFixed(1)); m.fil.setAttribute("d", `${yh < YH ? `M${cx.toFixed(1)} ${yh.toFixed(1)}V${YH}` : ""}M${cx.toFixed(1)} ${YH + 50}V${YB - m.h / 2 - 2}`); } };
  }

  const J = {
    aire: {
      build(g, s) {
        const a = (s.ai = {}), G = (a.G = { X: (x) => 400 + 88 * x, Y: (f) => YH - 262 * f });      // cm, fraction de la force au bout
        a.f = E("path", { class: "reg f-a" }, g);
        a.r = E("path", { class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "10 8" }, g);
        a.q = E("g", {}, g);
        E("path", { d: [1, 2, 3, 4].map((c) => `M${G.X(c)} ${G.Y(1.05)}V${YH}`).join("") + [0.25, 0.5, 0.75, 1].map((f) => `M400 ${G.Y(f)}H${G.X(4.3)}`).join(""), class: "k-dim nofill", "stroke-width": 1.2, opacity: 0.45 }, a.q);
        [[2, "2"], [4, "4"]].forEach(([c, t]) => lab(a.q, G.X(c), YH + 34, t, "nw-s s-c", "middle"));
        [[0.5, "0,5"], [1, "1,0"]].forEach(([f, t]) => lab(a.q, 386, G.Y(f) + 9, t, "nw-s s-c", "end"));
        a.l = E("g", {}, g); lab(a.l, G.X(4), YH + 34, "*X*_{m}", "nw-l s-ink", "middle"); lab(a.l, 386, G.Y(1) + 9, "*K*·*X*_{m}", "nw-l s-ink", "end");
        a.b = E("g", {}, g); lab(a.b, G.X(1.6), YH + 34, "*x*_{1}", "nw-l s-ink", "middle"); lab(a.b, G.X(3.4), YH + 34, "*x*_{2}", "nw-l s-ink", "middle");
        E("path", { d: `M400 150V${YH}M400 ${YH}H800`, class: "k-ink nofill", "stroke-width": 2.5 }, g);
        lab(g, 386, 150, "force de la main", "nw-l s-ink", "end"); a.un = lab(g, 414, 150, "", "nw-s s-c", "start"); a.ux = lab(g, 812, YH + 9, "", "nw-l s-ink", "start");
        plein(g, (x) => x / 4, 0, 4.3, G, "k-ink", 5);
        a.p = point(g, 0, 0); a.m = montage(g, 400, 880);
      },
      render(s) {
        const p = s.p, a = s.ai, G = a.G, x = p.x, b = ou(p.bande), t = ou(p.tri), xf = 4 * t;
        a.f.setAttribute("d", p.bande > 0.01
          ? `M${G.X(1.6)} ${YH}V${G.Y(0.4)}L${G.X(1.6 + 1.8 * b)} ${G.Y(0.4 + 0.45 * b)}V${YH}Z`
          : t > 0.01 ? `M400 ${YH}L${G.X(xf)} ${G.Y(xf / 4)}V${YH}Z` : "");
        a.r.setAttribute("d", `M400 ${G.Y(1)}H${G.X(4)}V${YH}`); a.r.style.opacity = ou(p.rect);
        a.q.style.opacity = ou(p.num); a.l.style.opacity = (1 - ou(p.num)) * (1 - ou(p.x12)); a.b.style.opacity = ou(p.x12);
        setFx(a.un, p.num > 0.5 ? "(N)" : ""); setFx(a.ux, p.num > 0.5 ? "*x* (cm)" : "*x*");
        setC(a.p, G.X(x), G.Y(x / 4)); a.m.set(G.X(x), G.Y(x / 4) + 10);
      },
    },

    cuvette: {
      build(g, s) {
        const c = (s.cu = {}), OX = (c.OX = 400);
        c.gr = E("path", { class: "k-dim nofill", "stroke-width": 1.2 }, g);
        c.tx = E("g", {}, g);
        E("path", { d: `M${OX} 150V${YH}M96 ${YH}H706`, class: "k-ink nofill", "stroke-width": 2.5 }, g);
        lab(g, OX + 16, 150, "énergie", "nw-l s-ink", "start"); c.ux = lab(g, 716, YH + 9, "*x*", "nw-l s-ink", "start");
        c.bo = E("g", {}, g); c.b1 = L(c.bo, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "8 8" }); c.b2 = L(c.bo, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "8 8" });
        c.t1 = lab(c.bo, 0, YH + 34, "−*X*_{m}", "nw-l s-ink", "middle"); c.t2 = lab(c.bo, 0, YH + 34, "*X*_{m}", "nw-l s-ink", "middle");
        c.e0 = L(g, "k-dim", 3, 0, 0, 0, 0, { "stroke-dasharray": "10 8" }); c.l0 = lab(g, 104, 0, "départ", "nw-s s-c", "end");
        c.pa = trait(g, "k-ink", 5); c.em = L(g, "k-ink", 4, 0, 0, 0, 0); c.lm = lab(g, 104, 0, "*E*_{m}", "nw-g s-ink", "end");
        c.sp = L(g, "k-ink", 9, 0, 0, 0, 0, { "stroke-linecap": "butt" }); c.sc = L(g, "k-a", 9, 0, 0, 0, 0, { "stroke-linecap": "butt" });
        c.lp = lab(g, 0, 0, "*E*_{pe}", "nw-g s-ink", "start"); c.lc = lab(g, 0, 0, "*E*_{c}", "nw-g s-a", "start");
        c.p = point(g, 0, 0, "s-ink", 9);
        c.ba = E("g", {}, g); L(c.ba, "k-ink", 2.5, 812, YH, 990, YH);
        c.r = [["s-a", "*E*_{c}", "s-a"], ["s-ink", "*E*_{pe}", "s-ink"], ["s-dim", "*E*_{m}", "s-ink"]].map(([cl, n, t], i) => { const x = 824 + i * 58; lab(c.ba, x + 20, YH + 36, n, `nw-l ${t}`, "middle"); return E("rect", { x, width: 40, class: cl }, c.ba); });
        c.m = montage(g, OX, 740);
      },
      render(s) {
        const p = s.p, c = s.cu, OX = c.OX, ux = 290 / p.xmax, uy = 268 / p.emax, Xx = (x) => OX + ux * x, Y = (e) => YH - uy * e;
        const w = Math.sqrt(p.K / M), fr1 = p.eau === "1", S = fr1 ? amorti(p.X, FRO.T, p.q) : libre({ X: p.X, w }), t = duree(p);
        const x = p.mv > 0.5 ? S.x(t) : p.x, em = p.mv > 0.5 && fr1 ? S.em(p.K, t) : epe(p.K, p.X), ep = epe(p.K, x);
        const n = ou(p.num) * (p.pase === 5 || p.pase === 20 ? 1 : 0);                    // l'échelle change d'un coup : jamais de nombres intermédiaires
        c.gr.style.opacity = 0.45 * n; c.tx.style.opacity = n;
        const cle = [p.xmax, p.emax, p.pasx, p.pase].join("|");
        if (n > 0 && c.cle !== cle) {
          c.cle = cle; c.tx.textContent = ""; let d = "";
          for (let k = -Math.floor(p.xmax); k <= p.xmax; k++) if (k) d += `M${Xx(k).toFixed(1)} ${Y(p.emax)}V${YH}`;
          for (let e = p.pase; e <= p.emax + 1e-6; e += p.pase) { d += `M${Xx(-p.xmax)} ${Y(e).toFixed(1)}H${Xx(p.xmax)}`; lab(c.tx, OX - 12, Y(e) - 5, fr(e, 0), "nw-s s-c", "end"); }
          c.gr.setAttribute("d", d);
          for (let k = -Math.floor(p.xmax / p.pasx) * p.pasx; k <= p.xmax; k += p.pasx) if (k) lab(c.tx, Xx(k), YH + 34, fr(k, 0), "nw-s s-c", "middle");
        }
        setFx(c.ux, n > 0.5 ? "*x* (cm)" : "*x*");
        const lim = Math.sqrt(p.emax / (0.05 * p.K)), a = -Math.min(p.pg, lim), b = Math.min(p.pd, lim);
        c.pa.setAttribute("d", b - a > 0.02 ? trace((u) => epe(p.K, u), a, b, { X: Xx, Y }, 120) : "");
        const eo = ou(p.em), xe = Xx(-p.xmax);
        setL(c.em, xe, Y(em), xe + (2 * p.xmax * ux) * eo, Y(em)); c.em.style.opacity = eo > 0.01 ? 1 : 0;
        setT(c.lm, xe - 10, Y(em) + 9); c.lm.style.opacity = eo;
        const d0 = ou(p.em0) * ou((epe(p.K, p.X) - em) / p.emax / 0.06 - 2);            // quand les deux noms ne se touchent plus
        setL(c.e0, xe, Y(epe(p.K, p.X)), Xx(p.xmax), Y(epe(p.K, p.X))); c.e0.style.opacity = d0; setT(c.l0, xe - 10, Y(epe(p.K, p.X)) + 8); c.l0.style.opacity = d0;
        const Xe = Math.sqrt(em / (0.05 * p.K)); c.bo.style.opacity = ou(p.bords) * (n > 0.5 ? 0 : 1);
        setL(c.b1, Xx(-Xe), Y(em), Xx(-Xe), YH); setL(c.b2, Xx(Xe), Y(em), Xx(Xe), YH); setT(c.t1, Xx(-Xe), YH + 34); setT(c.t2, Xx(Xe), YH + 34);
        const X0 = Xx(x), hp = uy * ep, hc = uy * (em - ep), cote = x < 0 ? -1 : 1;
        setL(c.sp, X0, YH, X0, Y(ep)); c.sp.style.opacity = ou(p.sp); setL(c.sc, X0, Y(ep), X0, Y(em)); c.sc.style.opacity = ou(p.sc) * (hc > 1 ? 1 : 0);
        const dx = X0 - OX, gc = dx > 60 || (dx <= -28 && dx > -107), pp = p.bords > 0.5 && Math.abs(x) > 0.6 * p.X && Math.abs(x) < 0.95 * p.X ? -cote : cote;   // E_c évite les nombres de l'axe, Eₚₑ le bord Xₘ
        c.lc.setAttribute("text-anchor", gc ? "end" : "start"); c.lp.setAttribute("text-anchor", pp < 0 ? "end" : "start");
        setT(c.lp, X0 + pp * 14, YH - 14); c.lp.style.opacity = hp > 26 ? ou(p.sp) : 0; setT(c.lc, X0 + (gc ? -14 : 14), Y(em) + 38); c.lc.style.opacity = hc > 26 ? ou(p.sc) : 0;
        setC(c.p, X0, Y(ep)); c.p.style.opacity = b - a > 0.02 ? 1 : 0;
        c.ba.style.opacity = ou(p.barres);
        [em - ep, ep, em].forEach((e, i) => { const h = Math.max(0, uy * e); c.r[i].setAttribute("height", h.toFixed(1)); c.r[i].setAttribute("y", (YH - h).toFixed(1)); });
        c.m.set(X0, b - a > 0.02 && p.sp < 0.05 ? Y(ep) + 10 : YH);
      },
    },

    energies: {
      build(g, s) {
        const e = (s.en = {}), D = 0.8;
        const G = (e.G = graphe(g, { x0: 130, x1: 880, y0: 160, y1: 400, u: D, v0: 0, v1: 22, gu: 0.1, gv: 5, lv: [[10, "10"], [20, "20"], [0, "0"]], nv: "énergie (mJ)", nu: "*t* (s)" }));
        [0.2, 0.4, 0.6].forEach((u) => lab(g, G.X(u), 436, fr(u, 1), "nw-s s-c", "middle"));
        plein(g, (u) => epe(K, X * Math.cos((2 * PI * u) / T0)), 0, D, G);
        e.c = E("g", {}, g); plein(e.c, (u) => EM - epe(K, X * Math.cos((2 * PI * u) / T0)), 0, D, G, "k-ink", 4.5, { "stroke-dasharray": "14 8" });
        e.n = E("g", {}, g); lab(e.n, G.X(T0 / 2), G.Y(20.7), "I", "nw-g s-ink", "middle"); lab(e.n, G.X(0.75 * T0), G.Y(20.7), "II", "nw-g s-ink", "middle");
        e.v = E("g", {}, g); lab(e.v, G.X(0.35), G.Y(20.6), "*E*_{pe}", "nw-g s-ink", "start"); lab(e.v, G.X(0.505), G.Y(20.6), "*E*_{c}", "nw-g s-a", "start");
        e.b = E("g", {}, g);
        const H = graphe(e.b, { x0: 130, x1: 880, y0: 500, y1: 660, u: D, v0: -4.4, v1: 4.4, gu: 0.1, lv: [[4, "4"], [-4, "−4"]], nv: "*x* (cm)", nu: "" });
        plein(e.b, (u) => X * Math.cos((2 * PI * u) / T0), 0, D, H, "k-ink", 4.5);
        const f = fleche(e.b, "a", 4), h = fleche(e.b, "a", 4), y = H.Y(0) + 0, mi = H.X(T0 / 2); f.set(mi, y, H.X(0) + 3, y); h.set(mi, y, H.X(T0), y); lab(e.b, mi, y - 14, "*T*_{0}", "nw-g s-a", "middle");
      },
      render(s) { const e = s.en, p = s.p; e.c.style.opacity = ou(p.c2); e.n.style.opacity = ou(p.noms) * (1 - ou(p.rv)); e.v.style.opacity = ou(p.noms) * ou(p.rv); e.b.style.opacity = ou(p.bas); },
    },

    droite: {
      build(g, s) {
        const G = graphe(g, { x0: 150, x1: 850, y0: 180, y1: 620, u: 20, v0: 0, v1: 40, gu: 2, gv: 4, lu: [[4, "4"], [8, "8"], [12, "12"], [16, "16"], [20, "20"]], lv: [[0, "0"], [8, "8"], [16, "16"], [24, "24"], [32, "32"]], nv: "*E*_{pe} (mJ)", nu: "" });
        lab(g, 850, 694, "*x*² (cm²)", "nw-l s-ink", "end");
        plein(g, (u) => (DX.E / DX.x2) * u, 0, 19, G, "k-ink", 5, {}); point(g, G.X(DX.x2), G.Y(DX.E), "s-ink", 9);
        s.dr = E("g", {}, g); E("path", { d: `M${G.X(0)} ${G.Y(DX.E)}H${G.X(DX.x2)}V${G.Y(0)}`, class: "k-a nofill", "stroke-width": 3.5, "stroke-dasharray": "10 8" }, s.dr);
        lab(s.dr, G.X(9), G.Y(10), `pente ${fr(DX_P, 0)} J·m^{−2}`, "nw-g s-a", "start");
      },
      render(s) { s.dr.style.opacity = ou(s.p.rv); },
    },

    amorti: {
      build(g, s) {
        const G = graphe(g, { x0: 130, x1: 880, y0: 180, y1: 620, u: 1.4, v0: -4.4, v1: 4.4, gu: 0.1, gv: 1, bas: 1, lu: [[0.5, "0,5"], [1, "1,0"]], lv: [[4, "4"], [2, "2"], [0, "0"], [-2, "−2"], [-4, "−4"]], nv: "*x* (cm)", nu: "*t* (s)" });
        plein(g, amorti(X, FRO.T, FRO.q).x, 0, 1.4, G, "k-ink", 5);
        point(g, G.X(0), G.Y(X), "s-ink"); point(g, G.X(FRO.T), G.Y(X * FRO.q), "s-ink");
        lab(g, G.X(FRO.T) + 16, G.Y(X * FRO.q) - 14, "2,0 cm", "nw-g s-ink", "start"); lab(g, G.X(0) + 34, G.Y(X) + 6, "4,0 cm", "nw-g s-ink", "start");
      },
      render() {},
    },

    svt25: {
      build(g, s) {
        const G = (s.s5G = graphe(g, { x0: 130, x1: 850, y0: 180, y1: 600, u0: -4, u: 4, v0: 0, v1: 50, gu: 1, gv: 10, lv: [[10, "10"]], nv: "*E*_{pe} (mJ)", nu: "" }));
        [[0, "0"], [1, "0,01"]].forEach(([u, t]) => lab(g, G.X(u), 636, t, "nw-s s-c", "middle"));
        lab(g, 940, 690, "*x* (m)", "nw-l s-ink", "end");
        plein(g, (x) => epe(S25.K, x), -4, 4, G, "k-ink", 5);
        for (const u of [-4, 4]) E("path", { d: [0, 1, 2, 3, 4, 5, 6].map((i) => `M${G.X(u)} ${G.Y(i * 5.6)}l${u < 0 ? -16 : 16} -12`).join("") + `M${G.X(u)} ${G.Y(0)}V${G.Y(40)}`, class: "k-ink nofill", "stroke-width": 2.5 }, g);
        s.s5a = E("g", {}, g); L(s.s5a, "k-a", 4, G.X(0), G.Y(S25.E), G.X(4), G.Y(S25.E), { "stroke-dasharray": "10 8" }); point(s.s5a, G.X(4), G.Y(S25.E)); lab(s.s5a, G.X(0) + 16, G.Y(S25.E) - 14, "40 mJ", "nw-g s-a", "start");
        s.s5b = E("g", {}, g); const x = G.X(S25.x);
        L(s.s5b, "k-ink", 9, x, G.Y(0), x, G.Y(S25.p), { "stroke-linecap": "butt" }); L(s.s5b, "k-a", 9, x, G.Y(S25.p), x, G.Y(S25.E), { "stroke-linecap": "butt" });
        lab(s.s5b, x - 14, G.Y(20), "*E*_{c}", "nw-g s-a", "end"); lab(s.s5b, x + 14, G.Y(2.4), "*E*_{pe}", "nw-g s-ink", "start");
      },
      render(s) { s.s5a.style.opacity = ou(s.p.rv); s.s5b.style.opacity = ou(s.p.rw); },
    },

    pc17: {
      build(g, s) {
        const G = graphe(g, { x0: 150, x1: 880, y0: 180, y1: 620, u: 0.9, v0: -6.6, v1: 6.6, gu: 0.1, gv: 3, bas: 1, lu: [[0.2, "0,2"], [0.4, "0,4"], [0.6, "0,6"], [0.8, "0,8"]], lv: [[6, "6"], [3, "3"], [0, "0"], [-3, "−3"], [-6, "−6"]], nv: "*x* (cm)", nu: "*t* (s)" });
        plein(g, (t) => P17.Xm * Math.cos((2 * PI * t) / P17.T), 0, 0.9, G, "k-ink", 5);
        s.s7 = E("g", {}, g); point(s.s7, G.X(P17.t), G.Y(0), "s-a", 11); lab(s.s7, G.X(P17.t) + 18, G.Y(0) + 38, "*t*_{1}", "nw-g s-a", "start");
      },
      render(s) { s.s7.style.opacity = ou(s.p.rv); },
    },

    pc15: {
      build(g, s) {
        const G = graphe(g, { x0: 130, x1: 880, y0: 180, y1: 620, u: 1.35, v0: -2.5, v1: 2.75, gu: 0.05, gv: 0.5, bas: 1, lu: [[0.3, "0,3"]], lv: [[1, "1"], [0, "0"]], nv: "*x* (cm)", nu: "*t* (s)" });
        plein(g, x15, 0, 1.35, G, "k-ink", 5);
        s.s1 = E("g", {}, g); point(s.s1, G.X(0), G.Y(P15.a)); point(s.s1, G.X(P15.t1), G.Y(P15.b));
        lab(s.s1, G.X(0) + 34, G.Y(P15.a) + 8, "2,5 cm", "nw-g s-a", "start"); lab(s.s1, G.X(P15.t1), G.Y(P15.b) - 20, "1,0 cm", "nw-g s-a", "middle");
      },
      render(s) { s.s1.style.opacity = ou(s.p.rv); },
    },

    cube: {
      build(g, s) {
        const y = 520, a = 190, cx = 600;
        E("path", { d: `M80 ${y - 250}V${y}H930`, class: "k-ink nofill", "stroke-width": 3.5 }, g);
        E("path", { d: [0, 1, 2, 3, 4, 5].map((i) => `M80 ${y - 240 + i * 42}l-18 16`).join(""), class: "k-ink nofill", "stroke-width": 3 }, g);
        E("path", { d: boucles(80, cx - a / 2, y - a / 2, 26), class: "k-ink nofill", "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
        E("rect", { x: cx - a / 2, y: y - a, width: a, height: a, class: "s-bg k-ink", "stroke-width": 4 }, g);
        point(g, cx, y - a / 2, "s-ink", 6); lab(g, cx + 14, y - a / 2 - 10, "G", "nw-g s-ink", "start");
        const f = fleche(g, "ink", 3), h = fleche(g, "ink", 3), x = cx + a / 2 + 34; f.set(x, y - a / 2, x, y - a); h.set(x, y - a / 2, x, y); lab(g, x + 16, y - a / 2 + 10, "*a*", "nw-g s-ink", "start");
        lab(g, 930, y + 44, "plan (P)", "nw-l s-ink", "end");
        s.cb = E("g", {}, g); const k = fleche(s.cb, "a", 5); k.set(cx, y, cx, y - a / 2 + 4); lab(s.cb, cx - 14, y - 32, "*a*/2", "nw-g s-a", "end");
      },
      render(s) { s.cb.style.opacity = ou(s.p.rv); },
    },

    sm23: {
      build(g, s) {
        const G = graphe(g, { x0: 130, x1: 880, y0: 180, y1: 610, u: 0.7, v0: 0, v1: 9, gu: 0.05, gv: 1, bas: 1, lu: [[0.1, "0,1"]], lv: [[2, "2"], [0, "0"]], nv: "*E*_{P} (mJ)", nu: "*t* (s)" });
        plein(g, e23, 0, 0.7, G, "k-ink", 5);
        s.s3a = E("g", {}, g); L(s.s3a, "k-a", 4, G.X(0), G.Y(S23.bas), G.X(0.7), G.Y(S23.bas), { "stroke-dasharray": "10 8" });
        s.s3b = E("g", {}, g); L(s.s3b, "k-ink", 4, G.X(0), G.Y(S23.haut), G.X(0.7), G.Y(S23.haut), { "stroke-dasharray": "10 8" }); lab(s.s3b, G.X(0.1), G.Y(S23.haut) - 12, "*E*_{m}", "nw-g s-ink", "start");
        L(s.s3b, "k-a", 9, G.X(S23.t), G.Y(S23.E), G.X(S23.t), G.Y(S23.haut), { "stroke-linecap": "butt" }); point(s.s3b, G.X(S23.t), G.Y(S23.E)); lab(s.s3b, G.X(S23.t) + 18, G.Y(6.1), "*E*_{c}", "nw-g s-a", "start");
      },
      render(s) { s.s3a.style.opacity = ou(s.p.rv); s.s3b.style.opacity = ou(s.p.rw); },
    },
  };

  scene("courbe", {
    p: { jeu: "cuvette", tit: "", sub: "", K, X, x: X, mv: 0, av: 0, tps: "0", q: 1, eau: "0", pg: 9, pd: 9, em: 0, em0: 0, sp: 0, sc: 0, barres: 0, bords: 0, num: 0, xmax: 5, emax: 24, pasx: 2, pase: 5, tri: 0, rect: 0, bande: 0, x12: 0, c2: 0, noms: 0, bas: 0, rv: 0, rw: 0 },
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
        lab(gg, 56, y + 8, String(i + 1), "nw-g s-ink", "start");
        lab(gg, 100, y, l[0], "nw-l s-ink", "start");
        lab(gg, 100, y + 37, l[1], "nw-s s-c", "start");
        return gg;
      });
    },
    render() {
      this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); });
    },
  });
}
