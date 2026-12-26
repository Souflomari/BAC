/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L'énergie des pendules », deuxième partie : la scène `courbe` et ses jeux, puis `end`.
 *
 * `courbe` : `jeu` choisit la figure.
 *   moment     le moment de la main, C·θ, au-dessus de la barre vue de dessus, au même angle. x (0 → 1) : la position, en
 *              fraction de θ_m ; tri (0 → 1) : l'aire de 0 à x ; bande (0 → 1) : l'aire de θ₁ à θ₂ ; x12 : les noms θ₁ et θ₂
 *   cuvette    l'énergie en fonction de θ, au-dessus du pendule, au même angle.
 *              vue : "torsion" (½·C·θ², barre vue de dessus), "petit" (½·m·g·d·θ²), "vallee" (m·g·d·(1 − cos θ))
 *              x : l'angle, ou mv = 1 : le pendule suit le temps (av, tps) : lâché de X (torsion, q l'amortissement par période),
 *              lancé d'en bas (petit : X l'amplitude ; vallee : w0 la vitesse de départ, calcul exact) ; pg (0 → 1) : la part
 *              tracée de la courbe ; niv : l'énergie de la ligne (J) ; em (0 → 1) la ligne ; niv2, em2 : une seconde ligne, en
 *              pointillé, avec ses bords ; ln, ln2 : leurs noms ; sp sc : les segments E_p et E_c ; barres ; num : les nombres ;
 *              som (0 → 1) : la hauteur du sommet
 *   pc19, pc16, pc25, sm10, qc16, pc15   les figures des sujets, redessinées ; `rv` et `rw` (0 → 1) montrent ce que la réponse révèle
 */
import { fr, TOR, TOR_T, TOR_E, MGD, SOM, E2, BAR, PETIT_T, P19, P16, P25, S10, Q16, R15, ept, lancee, ramene, haut, DEG } from "./energie-pendules-outils";
import { outilsDessin } from "./lois-de-newton-dessin";
import { inv } from "./energie-pendules-scenes-a";

export function scenesB(ctx, O, FIN) {
  const { E, clamp, scene } = ctx;
  const { setFx, titre, lab } = O;
  const { L, setL, setC, setT, ou, fleche } = outilsDessin(ctx);
  const PI = Math.PI, f1 = (x) => x.toFixed(1);

  const duree = (p) => {
    const T = String(p.tps).split(";").map(Number), n = T.length - 1;
    if (n < 1) return T[0] || 0;
    const a = clamp(p.av, 0, n), i = Math.min(n - 1, Math.floor(a));
    return T[i] + (T[i + 1] - T[i]) * inv(clamp(a - i, 0, 1));
  };

  /* ---------- un graphe fixe : quadrillage, axes, nombres ---------- */
  function graphe(g, o) {
    const u0 = o.u0 || 0, v0 = o.v0 || 0;
    const X = (u) => o.x0 + ((o.x1 - o.x0) * (u - u0)) / (o.u - u0), Y = (v) => o.y1 - ((o.y1 - o.y0) * (v - v0)) / (o.v1 - v0);
    let d = "";
    if (o.gu) for (let k = Math.ceil(u0 / o.gu - 1e-6); k * o.gu <= o.u + 1e-6; k++) d += `M${f1(X(k * o.gu))} ${o.y0}V${o.y1}`;
    if (o.gv) for (let k = Math.ceil(v0 / o.gv - 1e-6); k * o.gv <= o.v1 + 1e-6; k++) d += `M${o.x0} ${f1(Y(k * o.gv))}H${o.x1}`;
    if (d) E("path", { d, class: "k-dim nofill", "stroke-width": 1.2, opacity: 0.45 }, g);
    E("path", { d: `M${f1(X(0))} ${o.y0 - 16}V${o.y1}M${o.x0} ${f1(Y(0))}H${o.x1 + 16}`, class: "k-ink nofill", "stroke-width": 2.5 }, g);
    (o.lu || []).forEach(([u, s, dx]) => { L(g, "k-ink", 2.5, X(u), Y(0) - 5, X(u), Y(0) + 5); lab(g, X(u) + (dx || 0), o.bas ? o.y1 + 34 : Y(0) + 34, s, "nw-s s-c ep-halo", "middle"); });
    (o.lv || []).forEach(([v, s]) => { L(g, "k-ink", 2.5, X(0) - 5, Y(v), X(0) + 5, Y(v)); lab(g, X(0) - 14, Y(v) + 9, s, "nw-s s-c ep-halo", "end"); });
    if (o.nv) lab(g, X(0) + 14, o.y0 - 8, o.nv, "nw-l s-ink", "start");
    if (o.nu) lab(g, o.nux || o.x1 + 24, o.nuy || Y(0) + 9, o.nu, "nw-s s-c", o.nux ? "end" : "start");
    return { X, Y };
  }
  const trace = (fn, u0, u1, G, n = 260) => { let d = ""; for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; d += `${i ? "L" : "M"}${f1(G.X(u))} ${f1(G.Y(fn(u)))}`; } return d; };
  const trait = (g, cls = "k-ink", w = 4.5, extra = {}) => E("path", { class: `${cls} nofill`, "stroke-width": w, "stroke-linejoin": "round", ...extra }, g);
  const plein = (g, fn, u0, u1, G, cls = "k-ink", w = 5, extra) => { const t = trait(g, cls, w, extra); t.setAttribute("d", trace(fn, u0, u1, G)); return t; };
  const point = (g, x, y, cls = "s-a", r = 10) => E("circle", { cx: f1(x), cy: f1(y), r, class: cls }, g);
  const TIR = { "stroke-dasharray": "10 8" }, PLAT = { "stroke-linecap": "butt" };

  /* ---------- le pendule, sous la courbe ---------- */
  const OX = 400, YH = 440, YP = 590, LP = 104;                        // l'axe de la courbe, son bas, le pivot, la longueur de la barre
  const arcB = (r, a, b, k) => { let d = ""; for (let i = 0; i <= 24; i++) { const t = a + ((b - a) * i) / 24, q = k ? [OX + r * Math.cos(t), YP - r * Math.sin(t)] : [OX + r * Math.sin(t), YP + r * Math.cos(t)]; d += `${i ? "L" : "M"}${f1(q[0])} ${f1(q[1])}`; } return d; };
  function pendule(g) {
    g = E("g", {}, g); const m = { g, d: E("g", {}, g), v: E("g", {}, g) };
    // vue de dessus : la barre tourne à plat autour du fil
    L(m.d, "k-dim", 2.5, OX - 160, YP, OX + 160, YP, { "stroke-dasharray": "8 8" }); m.db = E("g", {}, m.d); E("rect", { x: -130, y: -10, width: 260, height: 20, rx: 5, class: "cell k-ink", "stroke-width": 3.5 }, m.db);
    lab(m.d, OX + 190, YP + 72, "vue de dessus", "nw-s s-c", "start");
    // vue de face : la barre pend à son axe
    L(m.v, "k-dim", 2.5, OX, YP, OX, YP + LP + 14, { "stroke-dasharray": "8 8" }); m.vb = E("g", {}, m.v); E("rect", { x: -8, y: -8, width: 16, height: LP + 8, rx: 4, class: "cell k-ink", "stroke-width": 3.5 }, m.vb);
    m.a = E("path", { class: "k-ink nofill", "stroke-width": 3 }, g); m.l = lab(g, 0, 0, "*θ*", "nw-l s-ink", "middle"); E("circle", { cx: OX, cy: YP, r: 7, class: "s-ink" }, g);
    m.set = (th, dessus) => {
      m.d.style.display = dessus ? "" : "none"; m.v.style.display = dessus ? "none" : "";
      (dessus ? m.db : m.vb).setAttribute("transform", `translate(${OX} ${YP}) rotate(${(-th * DEG).toFixed(2)})`);
      const r = dessus ? 82 : 52, vis = Math.abs(th) > 0.12; m.a.setAttribute("d", vis ? arcB(r, 0, th, dessus) : "");
      const R = dessus ? 108 : 80, q = dessus ? [OX + R * Math.cos(th / 2), YP - R * Math.sin(th / 2)] : [OX + R * Math.sin(th / 2), YP + R * Math.cos(th / 2)]; setT(m.l, q[0] + (dessus ? 4 : 0), q[1] + 9); m.l.style.opacity = Math.abs(th) > (dessus ? 0.32 : 0.7) ? 1 : 0;
    };
    return m;
  }

  const VUES = {
    torsion: { f: (a) => ept(TOR.C, a), x: 0.62, e: 3.2e-3, gu: 0.125, gv: 0.5e-3, lu: [[-0.5, "−0,5"], [-0.25, "−0,25"], [0.25, "0,25"], [0.5, "0,5"]], lv: [[1e-3, "1"], [2e-3, "2"], [3e-3, "3"]], uv: "énergie (mJ)", ep: "*E*_{pt}" },
    petit: { f: (a) => ept(MGD, a), x: 0.42, e: 0.13, gu: 0.1, gv: 0.02, lu: [], lv: [], uv: "énergie", ep: "*E*_{pp}" },
    vallee: { f: (a) => MGD * (1 - Math.cos(a)), x: 1.36 * PI, e: 6.1, gu: PI / 4, gv: 1, lu: [[-PI, "−π"], [-PI / 2, "−π/2"], [PI / 2, "π/2"], [PI, "π"]], lv: [[2, "2"], [4, "4"], [6, "6"]], uv: "énergie (J)", ep: "*E*_{pp}" },
  };

  const J = {
    moment: {
      build(g, s) {
        const a = (s.mo = {}), G = (a.G = { X: (u) => OX + 330 * u, Y: (v) => YH - 236 * v });
        a.f = E("path", { class: "reg f-a" }, g); a.r = E("path", { class: "k-dim nofill", "stroke-width": 3, ...TIR }, g); a.r.setAttribute("d", `M${OX} ${G.Y(1)}H${G.X(1)}V${YH}`);
        E("path", { d: `M${OX} 150V${YH}M${OX} ${YH}H${G.X(1.14)}`, class: "k-ink nofill", "stroke-width": 2.5 }, g);
        lab(g, OX - 16, 150, "moment de la main", "nw-l s-ink", "end"); lab(g, G.X(1.14) + 14, YH + 9, "*θ*", "nw-l s-ink", "start");
        a.l = E("g", {}, g); lab(a.l, G.X(1), YH + 38, "*θ*_{m}", "nw-l s-ink", "middle"); lab(a.l, OX - 14, G.Y(1) + 9, "*C*·*θ*_{m}", "nw-l s-ink", "end");
        a.b = E("g", {}, g); lab(a.b, G.X(0.4), YH + 38, "*θ*_{1}", "nw-l s-ink", "middle"); lab(a.b, G.X(0.9), YH + 38, "*θ*_{2}", "nw-l s-ink", "middle");
        plein(g, (u) => u, 0, 1.08, G); a.p = point(g, 0, 0); a.m = pendule(g);
      },
      render(s) {
        const p = s.p, a = s.mo, G = a.G, t = ou(p.tri), b = ou(p.bande), u = 0.4 + 0.5 * b;
        a.f.setAttribute("d", b > 0.01 ? `M${f1(G.X(0.4))} ${YH}V${f1(G.Y(0.4))}L${f1(G.X(u))} ${f1(G.Y(u))}V${YH}Z` : t > 0.01 ? `M${OX} ${YH}L${f1(G.X(t))} ${f1(G.Y(t))}V${YH}Z` : "");
        a.l.style.opacity = a.r.style.opacity = 1 - ou(p.x12); a.b.style.opacity = ou(p.x12);
        setC(a.p, G.X(p.x), G.Y(p.x)); a.m.set(p.x * 0.8, true);
      },
    },

    cuvette: {
      build(g, s) {
        const c = (s.cu = { v: {} });
        Object.entries(VUES).forEach(([k, V]) => {
          const G = E("g", {}, g), Xx = (a) => OX + (300 * a) / V.x, Y = (e) => YH - (276 * e) / V.e, q = (c.v[k] = { G, X: Xx, Y });
          q.n = E("g", {}, G); let d = "";
          for (let i = -Math.floor(V.x / V.gu); i * V.gu <= V.x; i++) d += `M${f1(Xx(i * V.gu))} ${f1(Y(V.e))}V${YH}`;
          for (let e = V.gv; e <= V.e; e += V.gv) d += `M${OX - 300} ${f1(Y(e))}H${OX + 300}`;
          E("path", { d, class: "k-dim nofill", "stroke-width": 1.2, opacity: 0.45 }, q.n);
          V.lu.forEach(([a, t]) => lab(q.n, Xx(a), YH + 34, t, "nw-s s-c", "middle")); V.lv.forEach(([e, t]) => lab(q.n, OX - 10, Y(e) - 5, t, "nw-s s-c", "end"));
          q.u = lab(G, OX + 16, 148, V.uv, "nw-l s-ink", "start");
        });
        E("path", { d: `M${OX} 146V${YH}M96 ${YH}H706`, class: "k-ink nofill", "stroke-width": 2.5 }, g);
        c.ux = lab(g, 716, YH + 9, "*θ*", "nw-l s-ink", "start");
        c.b2 = [0, 1].map(() => L(g, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "5 7" })); c.a2 = [0, 1].map(() => lab(g, 0, 0, "", "nw-s s-ink", "middle"));
        c.e2 = L(g, "k-ink", 3, 0, 0, 0, 0, TIR); c.l2 = lab(g, 88, 0, "", "nw-l s-ink", "end");
        c.pa = trait(g, "k-ink", 5); c.em = L(g, "k-ink", 4, 0, 0, 0, 0); c.lm = lab(g, 88, 0, "", "nw-l s-ink", "end");
        c.so = E("g", {}, g); c.s1 = L(c.so, "k-a", 6, 0, 0, 0, 0, PLAT); c.s2 = L(c.so, "k-a", 3, 0, 0, 0, 0, TIR); c.ls = lab(c.so, 0, 0, "", "nw-g s-a", "start");
        c.s3 = E("g", {}, g); L(c.s3, "k-a", 9, OX + 300 / 1.36, YH - (276 * SOM) / 6.1, OX + 300 / 1.36, YH - (276 * E2) / 6.1, PLAT); lab(c.s3, OX + 300 / 1.36 + 16, YH - (276 * E2) / 6.1 + 42, "*E*_{c}", "nw-g s-a", "start");
        c.sp = L(g, "k-ink", 9, 0, 0, 0, 0, PLAT); c.sc = L(g, "k-a", 9, 0, 0, 0, 0, PLAT); c.lp = lab(g, 0, 0, "", "nw-g s-ink", "start"); c.lc = lab(g, 0, 0, "*E*_{c}", "nw-g s-a", "start");
        c.p = point(g, 0, 0, "s-ink", 10);
        c.ba = E("g", {}, g); L(c.ba, "k-ink", 2.5, 766, YH, 978, YH);
        c.r = [["s-a", "*E*_{c}", "s-a"], ["s-ink", "", "s-ink"], ["s-dim", "*E*_{m}", "s-ink"]].map(([cl, n, t], i) => { const x = 776 + i * 76; const l = lab(c.ba, x + 20, YH + 36, n, `nw-l ${t}`, "middle"); if (i === 1) c.rn = l; return E("rect", { x, width: 40, class: cl }, c.ba); });
        c.m = pendule(g);
      },
      render(s) {
        const p = s.p, c = s.cu, V = VUES[p.vue], q = c.v[p.vue], { X: Xx, Y } = q, t = duree(p), mv = p.mv > 0.5;
        Object.entries(c.v).forEach(([k, v]) => { v.G.style.display = k === p.vue ? "" : "none"; });
        const n = ou(p.num); q.n.style.opacity = n; setFx(q.u, n > 0.5 ? V.uv : "énergie"); setFx(c.ux, n > 0.5 && p.barres < 0.5 ? "*θ* (rad)" : "*θ*");
        // l'angle et l'énergie à cet instant
        let th = p.x, e = p.niv;
        if (mv && p.vue === "torsion") { const am = Math.pow(p.q, t / TOR_T); th = p.X * am * Math.cos((2 * PI * t) / TOR_T); e = ept(TOR.C, p.X * am); }
        if (mv && p.vue === "petit") { th = p.X * Math.sin((2 * PI * t) / PETIT_T); e = ept(MGD, p.X); }
        if (mv && p.vue === "vallee") { th = ramene(lancee(p.w0, t)); e = ept(BAR.J, p.w0); }
        const ep = V.f(th), lim = p.vue === "vallee" ? V.x : Math.min(V.x, Math.sqrt((V.e * V.x * V.x) / V.f(V.x)) * 0.995), b = lim * ou(p.pg);
        c.pa.setAttribute("d", b > 0.01 ? trace(V.f, -b, b, { X: Xx, Y }, 160) : "");
        const eo = ou(p.em), ey = Math.max(Y(e), 132);
        setL(c.em, 100, ey, 100 + 600 * eo, ey); c.em.style.opacity = eo > 0.01 ? 1 : 0; setFx(c.lm, p.ln); setT(c.lm, 88, ey + 9); c.lm.style.opacity = eo;
        const o2 = ou(p.em2); setL(c.e2, 100, Y(p.niv2), 700, Y(p.niv2)); setFx(c.l2, p.ln2); setT(c.l2, 88, Y(p.niv2) + 9); c.e2.style.opacity = c.l2.style.opacity = o2;
        const a2 = p.vue === "vallee" && p.niv2 < SOM ? haut(p.niv2) : 0; [-1, 1].forEach((sg, i) => { setL(c.b2[i], Xx(sg * a2), Y(p.niv2), Xx(sg * a2), YH); c.b2[i].style.opacity = a2 ? o2 : 0; setT(c.a2[i], Xx(sg * a2), YH + 34); setFx(c.a2[i], a2 ? `${sg < 0 ? "−" : ""}${fr(a2 * DEG, 0)}°` : ""); c.a2[i].style.opacity = o2 * (1 - n); });
        const xs = Xx(PI), ys = Y(SOM); c.so.style.opacity = p.vue === "vallee" ? ou(p.som) : 0; setL(c.s1, xs, YH, xs, ys); setL(c.s2, OX, ys, xs, ys); setFx(c.ls, p.ls); setT(c.ls, OX + 16, ys - 14);
        c.s3.style.opacity = p.vue === "vallee" ? ou(p.rw) : 0; const en = o2 > 0.5; for (const l of [c.s1, c.s2]) l.setAttribute("class", en ? "k-ink" : "k-a"); c.ls.classList.toggle("s-a", !en); c.ls.classList.toggle("s-ink", en);   // deux énergies, deux couleurs
        const X0 = Xx(th), hp = YH - Y(ep), hc = Y(ep) - ey, dr = X0 < OX + 2 ? -1 : 1;
        setL(c.sp, X0, YH, X0, Y(ep)); c.sp.style.opacity = ou(p.sp) * (hp > 1 ? 1 : 0); setL(c.sc, X0, Y(ep), X0, ey); c.sc.style.opacity = ou(p.sc) * (hc > 1 ? 1 : 0);
        for (const l of [c.lp, c.lc]) l.setAttribute("text-anchor", dr < 0 ? "end" : "start");
        setFx(c.lp, V.ep); setT(c.lp, X0 + dr * 16, YH - Math.min(hp / 2, 60) + 12); c.lp.style.opacity = hp > 40 ? ou(p.sp) : 0; setT(c.lc, X0 + dr * 16, ey + 40); c.lc.style.opacity = hc > 34 ? ou(p.sc) : 0;
        setC(c.p, X0, Y(ep)); c.p.style.opacity = b >= Math.abs(th) - 0.01 && b > 0.01 ? 1 : 0;
        c.ba.style.opacity = ou(p.barres); setFx(c.rn, V.ep);
        [e - ep, ep, e].forEach((v, i) => { const h = Math.max(0, YH - Y(v)); c.r[i].setAttribute("height", f1(h)); c.r[i].setAttribute("y", f1(YH - h)); });
        c.m.g.setAttribute("transform", n > 0.5 || p.vue !== "petit" ? "" : "translate(0 -96)"); c.m.set(th, p.vue === "torsion");   // sans nombres sous l'axe, le pendule remonte
      },
    },

    pc19: {
      build(g, s) {
        const G = graphe(g, { x0: 150, x1: 880, y0: 180, y1: 620, u: 0.8, v1: 0.06, gu: 0.05, gv: 0.005, bas: 1, lu: [[0.1, "0,1"], [0.2, "0,2"], [0.3, "0,3"], [0.4, "0,4"], [0.5, "0,5"], [0.6, "0,6"]], lv: [[0.01, "0,01"], [0.02, "0,02"], [0.03, "0,03"], [0.04, "0,04"]], nv: "*E*_{pt} (J)", nu: "*t* (s)", nux: 890, nuy: 654 });
        plein(g, P19.f, 0, 0.765, G);
        s.p19a = E("g", {}, g); L(s.p19a, "k-a", 4, G.X(0), G.Y(P19.E), G.X(0.8), G.Y(P19.E), TIR); lab(s.p19a, G.X(0.2), G.Y(P19.E) - 14, "0,05 J", "nw-g s-a ep-halo", "middle");
        s.p19b = E("g", {}, g); const x = G.X(P19.t); L(s.p19b, "k-ink", 9, x, G.Y(0), x, G.Y(P19.p), PLAT); L(s.p19b, "k-a", 9, x, G.Y(P19.p), x, G.Y(P19.E), PLAT); lab(s.p19b, x - 18, G.Y(0.037), "*E*_{c}", "nw-g s-a ep-halo", "end"); lab(s.p19b, x + 18, G.Y(0.008), "*E*_{pt}", "nw-g s-ink ep-halo", "start");
      },
      render(s) { s.p19a.style.opacity = ou(s.p.rv); s.p19b.style.opacity = ou(s.p.rw); },
    },

    pc16: {
      build(g, s) {
        const G = graphe(g, { x0: 130, x1: 870, y0: 180, y1: 620, u0: -0.3, u: 0.3, v1: 50, gu: 0.025, gv: 2.5, lu: [[-0.2, "−0,2"], [-0.1, "−0,1"], [0, "0"], [0.1, "0,1"], [0.2, "0,2"]], lv: [[10, "10"], [20, "20"], [30, "30"]], nv: "*E*_{c} (mJ)", nu: "*θ* (rad)", nux: 890, nuy: 694 });
        plein(g, (a) => 40 * (1 - (a / P16.X) ** 2), -P16.X, P16.X, G);
        s.q16a = E("g", {}, g); point(s.q16a, G.X(P16.X), G.Y(0)); point(s.q16a, G.X(-P16.X), G.Y(0));
        s.q16b = E("g", {}, g); L(s.q16b, "k-a", 4, G.X(-0.3), G.Y(40), G.X(0.3), G.Y(40), TIR); lab(s.q16b, G.X(0.3), G.Y(40) - 14, "40 mJ", "nw-g s-a ep-halo", "end");
      },
      render(s) { s.q16a.style.opacity = ou(s.p.rv); s.q16b.style.opacity = ou(s.p.rw); },
    },

    pc25: {
      build(g, s) {
        const G = graphe(g, { x0: 150, x1: 870, y0: 180, y1: 630, u: 8, v0: -0.26, v1: 0.26, gu: 0.2, gv: 0.01, lu: [[1, "1", 0]], lv: [[0.1, "0,1"], [0, "0"], [-0.1, "−0,1"]], nv: "*θ̇* (rad.s^{−1})", nu: "*t* (s)", nux: 960, nuy: 388 });
        E("path", { d: [1, 2, 3, 4, 5, 6, 7, 8].map((u) => `M${f1(G.X(u))} 180V630`).join("") + [-0.2, -0.1, 0.1, 0.2].map((v) => `M150 ${f1(G.Y(v))}H870`).join(""), class: "k-dim nofill", "stroke-width": 1.8, opacity: 0.7 }, g);
        plein(g, (u) => -P25.V * Math.sin((2 * PI * u) / P25.T), 0, 8, G);
        s.q25a = E("g", {}, g); point(s.q25a, G.X(3), G.Y(P25.V)); lab(s.q25a, G.X(3) - 20, G.Y(P25.V) + 34, "0,25", "nw-g s-a ep-halo", "end");
        s.q25b = E("g", {}, g); L(s.q25b, "k-a", 4, G.X(P25.t), G.Y(0), G.X(P25.t), G.Y(P25.w), TIR); point(s.q25b, G.X(P25.t), G.Y(P25.w)); lab(s.q25b, G.X(P25.t) + 20, G.Y(P25.w) + 6, "0,20", "nw-g s-a ep-halo", "start");
      },
      render(s) { s.q25a.style.opacity = ou(s.p.rv); s.q25b.style.opacity = ou(s.p.rw); },
    },

    sm10: {
      build(g, s) {
        const q = PI / 3, G = graphe(g, { x0: 130, x1: 850, y0: 180, y1: 610, u0: -4.5 * q, u: 4.5 * q, v1: 3, gu: q, gv: 0.5, lu: [[-PI, "−π"], [0, "0"], [PI, "π"]], lv: [[1, "1"], [2, "2"]], nv: "*E*_{p} (J), *E*_{m} (J)", nu: "*θ* (rad)", nux: 880, nuy: 684 });
        plein(g, (a) => (S10.s / 2) * (1 - Math.cos(a)), -4 * q, 4 * q, G);
        L(g, "k-ink", 3.5, G.X(-4 * q), G.Y(S10.E1), G.X(4 * q), G.Y(S10.E1)); L(g, "k-ink", 3.5, G.X(-4 * q), G.Y(S10.E2), G.X(4 * q), G.Y(S10.E2));
        lab(g, G.X(3.2 * q), G.Y(S10.E1) - 14, "*E*_{m1}", "nw-g s-ink ep-halo", "middle"); lab(g, G.X(3.2 * q), G.Y(S10.E2) - 14, "*E*_{m2}", "nw-g s-ink ep-halo", "middle");
        s.q10a = E("g", {}, g); for (const a of [-q, q]) { L(s.q10a, "k-a", 4, G.X(a), G.Y(S10.E1), G.X(a), G.Y(0), TIR); point(s.q10a, G.X(a), G.Y(S10.E1)); } lab(s.q10a, G.X(q), G.Y(0) + 36, "π/3", "nw-g s-a", "middle");
        s.q10b = E("g", {}, g); L(s.q10b, "k-a", 9, G.X(PI), G.Y(S10.s), G.X(PI), G.Y(S10.E2), PLAT); L(s.q10b, "k-a", 9, G.X(0), G.Y(0), G.X(0), G.Y(S10.E2), PLAT); lab(s.q10b, G.X(PI) - 18, G.Y(2.14), "0,5 J", "nw-g s-a ep-halo", "end"); lab(s.q10b, G.X(0) + 18, G.Y(1.45), "2,5 J", "nw-g s-a ep-halo", "start");
      },
      render(s) { s.q10a.style.opacity = ou(s.p.rv); s.q10b.style.opacity = ou(s.p.rw); },
    },

    qc16: {
      build(g, s) {
        const G = graphe(g, { x0: 130, x1: 870, y0: 180, y1: 620, u0: -0.2, u: 0.2, v1: 12, gu: 0.005, gv: 0.2, lu: [[-0.15, "−0,15"], [0, "0"], [0.15, "0,15"]], lv: [[2, "2"], [4, "4"]], nv: "*E*_{C} (mJ)", nu: "*θ* (rad)", nux: 890, nuy: 694 });
        E("path", { d: [-4, -3, -2, -1, 1, 2, 3, 4].map((i) => `M${f1(G.X(i * 0.05))} 180V620`).join("") + [2, 4, 6, 8, 10, 12].map((v) => `M130 ${f1(G.Y(v))}H870`).join(""), class: "k-dim nofill", "stroke-width": 2, opacity: 0.8 }, g);
        plein(g, (a) => 1000 * Q16.E * (1 - (a / Q16.X) ** 2), -Q16.X, Q16.X, G);
        s.qc = E("g", {}, g); L(s.qc, "k-a", 4, G.X(-0.2), G.Y(1000 * Q16.E), G.X(0.2), G.Y(1000 * Q16.E), TIR); lab(s.qc, G.X(0.2), G.Y(1000 * Q16.E) + 38, "10,8 mJ", "nw-g s-a ep-halo", "end");
      },
      render(s) { s.qc.style.opacity = ou(s.p.rv); },
    },

    pc15: {
      build(g) {
        const G = graphe(g, { x0: 130, x1: 850, y0: 160, y1: 620, u0: -0.5, u: 0.5, v1: 2, gu: 0.05, gv: 0.1, lu: [[-0.4, "−0,4"], [0, "0"], [0.4, "0,4"]], lv: [[1, "1"]], nv: "*E*_{p} ; *E*_{C} (mJ)", nu: "*θ* (rad)" });
        E("path", { d: [-0.25, 0.25].map((v) => `M${f1(G.X(v))} 160V620`).join("") + [0.5, 1, 1.5, 2].map((v) => `M130 ${f1(G.Y(v))}H870`).join(""), class: "k-dim nofill", "stroke-width": 2, opacity: 0.8 }, g);
        const m = 1000 * R15.E; plein(g, (a) => m * (1 - (a / R15.X) ** 2), -R15.X, R15.X, G); plein(g, (a) => m * (a / R15.X) ** 2, -R15.X, R15.X, G);
        lab(g, G.X(-0.2), G.Y(1.42), "(a)", "nw-g s-ink ep-halo", "end"); lab(g, G.X(0.405), G.Y(1.3), "(b)", "nw-g s-ink ep-halo", "start");
      },
      render() {},
    },
  };

  scene("courbe", {
    p: { jeu: "cuvette", tit: "", sub: "", x: 0, tri: 0, bande: 0, x12: 0, vue: "torsion", X: TOR.X, mv: 0, av: 0, tps: "0", q: 1, w0: BAR.w1, pg: 1, niv: TOR_E, em: 0, ln: "*E*_{m}", niv2: 0, em2: 0, ln2: "", sp: 0, sc: 0, barres: 0, num: 0, som: 0, ls: "", rv: 0, rw: 0 },
    build(g) {
      this.ti = titre(g, "", ""); setT(this.ti.T, 500, 42); setT(this.ti.S, 500, 88); this.G = {};   // au second essai, la scène rétrécit : le sous-titre ne doit pas toucher le titre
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
        const gg = E("g", {}, g), y = 122 + i * 82;
        lab(gg, 56, y + 8, String(i + 1), "nw-g s-ink", "start"); lab(gg, 100, y, l[0], "nw-l s-ink", "start"); lab(gg, 100, y + 36, l[1], "nw-s s-c", "start");
        return gg;
      });
    },
    render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
