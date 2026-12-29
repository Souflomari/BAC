/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le produit vectoriel », deuxième partie. Toutes reprennent un type de la leçon 1 (plans-spheres-scenes-b.js).
 *
 *   `coupe`        une vue plane, en vraie grandeur. Quatre décors : `aire` (le parallélogramme, sa moitié, sa hauteur), `glisse` (le
 *                  même point M, une base qui glisse sur la droite), `perce` (une droite et une sphère), `carre` (le plan y = 1 du
 *                  sujet de 2022 normale : Ω, A, C et D y sont tous).
 *   `composantes`  un jeu de `table` : deux vecteurs en colonnes, une ligne cachée, les deux diagonales, les lignes de calcul à droite.
 *   `table`        des lignes à lire : une ligne de rang n paraît quand rv atteint n.
 *   `end`          ce que l'élève a compris.
 */
import { outilsDessin } from "./mouvement-plan-dessin.js";
import { N22 } from "./produit-vectoriel-outils.js";

export function scenesB(ctx, O, JEUX, TABLES, FIN) {
  const { E, show, scene, clamp } = ctx;
  const { setFx, titre, lab } = O;
  const { L, setL, setC, setT, fleche, ptsPath, ou } = outilsDessin(ctx);
  const chemin = (g, cls, w, dash) => E("path", { class: `${cls} nofill`, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...(dash ? { "stroke-dasharray": dash } : {}) }, g);
  const point = (g, nom, cls = "s-ink", anc = "middle") => { const s = E("g", {}, g); const c = E("circle", { r: 9, class: cls }, s), t = lab(s, 0, 0, nom, `nw-g ${cls} ps-halo`, anc); return { g: s, set(x, y, dx, dy) { setC(c, x, y); setT(t, x + dx, y + dy); } }; };
  const equerre = (S, P, Q, k = 26) => { const un = (A) => { const x = A[0] - S[0], y = A[1] - S[1], l = Math.hypot(x, y) || 1; return [(k * x) / l, (k * y) / l]; }, a = un(P), b = un(Q); return ptsPath([[S[0] + a[0], S[1] + a[1]], [S[0] + a[0] + b[0], S[1] + a[1] + b[1]], [S[0] + b[0], S[1] + b[1]]]); };
  const poly = (pts) => `${ptsPath(pts)}Z`;

  const DECORS = {
    /* bx : la base ; vx vy : l'autre côté ; ech : l'échelle ; diag : la moitié ; hau : la hauteur ; les étiquettes tb tv th tc, et tu tw (les vecteurs) */
    aire: {
      build(g, t) {
        t.par = E("path", { class: "f-a reg" }, g); t.moi = E("path", { class: "f-a k-a", "stroke-width": 5 }, g);
        t.c1 = L(g, "k-dim", 3, 0, 0, 0, 0); t.c2 = L(g, "k-dim", 3, 0, 0, 0, 0);
        t.h = L(g, "k-ink", 4, 0, 0, 0, 0, { "stroke-dasharray": "9 8" }); t.eq = chemin(g, "k-ink", 3);
        t.u = fleche(g, "ink", 6); t.v = fleche(g, "ink", 6);
        t.A = point(g, "A"); t.B = point(g, "B"); t.C = point(g, "C");
        const n = (cls = "nw-g s-ink ps-halo", a = "middle") => lab(g, 0, 0, "", cls, a);
        t.tb = n(); t.tv = n("nw-g s-ink ps-halo", "end"); t.th = n("nw-g s-a ps-halo", "start"); t.tc = n("nw-g s-ink"); t.t1 = n("nw-g s-a"); t.t2 = n();
      },
      draw(p, t) {
        const k = p.ech, x0 = 500 - (k * (p.bx + p.vx)) / 2, y0 = 370 + (k * p.vy) / 2, A = [x0, y0], C = [x0 + k * p.bx, y0], B = [x0 + k * p.vx, y0 - k * p.vy], Q = [B[0] + k * p.bx, B[1]], F = [B[0], y0];
        t.par.setAttribute("d", poly([A, C, Q, B])); t.moi.setAttribute("d", poly([A, C, B])); show(t.moi, p.diag);
        t.u.set(...A, ...C, 20); t.v.set(...A, ...B, 20); setL(t.c1, ...C, ...Q); setL(t.c2, ...B, ...Q);
        setL(t.h, ...B, ...F); show(t.h, p.hau); t.eq.setAttribute("d", equerre(F, B, A, 24)); show(t.eq, p.hau);
        [[t.A, A, -26, 36], [t.B, B, -12, -20], [t.C, C, 20, 40]].forEach(([q, P, a, b]) => { q.set(...P, a, b); show(q.g, p.pts); });
        setFx(t.tb, p.tb); setT(t.tb, (A[0] + C[0]) / 2, y0 + 46); setFx(t.tv, p.tv); setT(t.tv, (A[0] + B[0]) / 2 - 18, (A[1] + B[1]) / 2 - 4);
        setFx(t.th, p.th); setT(t.th, F[0] + 14, (B[1] + F[1]) / 2 + 12); setFx(t.tc, p.tc); setT(t.tc, (A[0] + Q[0]) / 2, (A[1] + Q[1]) / 2 + 12); show(t.tc, 1 - ou(p.diag * 2));
        setFx(t.t1, p.t1); setT(t.t1, (A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3 + 12); setFx(t.t2, p.t2); setT(t.t2, (Q[0] + B[0] + C[0]) / 3, (Q[1] + B[1] + C[1]) / 3 + 12); show(t.t1, ou(p.diag * 2 - 1)); show(t.t2, ou(p.diag * 2 - 1));
      },
    },
    /* s : 0 en A, 1 en A′ ; hau : la hauteur issue de M */
    glisse: {
      build(g, t) {
        t.par = E("path", { class: "f-a reg" }, g); L(g, "k-ink", 5, 90, 450, 910, 450); lab(g, 884, 430, "(D)", "nw-l s-ink ps-halo", "middle");
        t.am = L(g, "k-ink", 5, 0, 0, 0, 0); t.c = [0, 1].map(() => L(g, "k-dim", 3, 0, 0, 0, 0));
        t.h = L(g, "k-a", 5, 640, 230, 640, 450, { "stroke-dasharray": "10 8" }); t.eq = chemin(g, "k-ink", 3); t.eq.setAttribute("d", equerre([640, 450], [640, 230], [600, 450]));
        t.u = fleche(g, "a", 7); t.ut = lab(g, 0, 0, "*u⃗*", "nw-g s-a ps-halo", "middle");
        point(g, "A").set(500, 450, 0, 48); point(g, "A′").set(190, 450, 0, 48); point(g, "M").set(640, 230, 0, -22);
      },
      draw(p, t) {
        const x = 500 - 310 * ou(p.s), M = [640, 230], b = 170;
        t.par.setAttribute("d", poly([[x, 450], [x + b, 450], [M[0] + b, M[1]], M])); setL(t.am, x, 450, ...M); setL(t.c[0], x + b, 450, M[0] + b, M[1]); setL(t.c[1], ...M, M[0] + b, M[1]);
        t.u.set(x, 450, x + b, 450, 20); setT(t.ut, x + b / 2, 500); show(t.h, p.hau); show(t.eq, p.hau);
      },
    },
    /* une sphère de rayon 2, vue dans le plan qui contient la droite et le centre ; rv : la droite et sa distance √2 */
    perce: {
      build(g, t) {
        const k = 112, cx = 500, cy = 370, h = k * Math.SQRT2;
        E("circle", { cx, cy, r: 2 * k, class: "pv-boule k-ink", "stroke-width": 4 }, g);
        L(g, "k-ink", 4, cx, cy, cx + 2 * k * Math.cos(0.5), cy + 2 * k * Math.sin(0.5)); lab(g, cx + 84, cy + 100, "2", "nw-g s-ink ps-halo", "middle"); point(g, "Ω").set(cx, cy, -30, 34);
        t.f = E("g", {}, g); L(t.f, "k-ink", 5, 170, cy - h, 830, cy - h); lab(t.f, 806, cy - h - 20, "(Δ)", "nw-l s-ink ps-halo", "middle");
        L(t.f, "k-a", 5, cx, cy, cx, cy - h); lab(t.f, cx + 16, cy - h / 2 + 16, "√2", "nw-g s-a ps-halo", "start"); chemin(t.f, "k-ink", 3).setAttribute("d", equerre([cx, cy - h], [cx, cy], [cx - 50, cy - h]));
        [-1, 1].forEach((s) => E("circle", { cx: cx + s * h, cy: cy - h, r: 10, class: "s-a" }, t.f));
      },
      draw(p, t) { show(t.f, ou(p.rv)); },
    },
    /* 2022 N : le plan y = 1, x vers la droite et z vers le haut */
    carre: {
      build(g, t) {
        const k = 128, P = ([x, , z]) => [500 + k * (x - 0.5), 372 - k * (z - 2)], Om = P(N22.O), A = P(N22.A), C = P(N22.C), D = P(N22.D), aff = (a, b, s) => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s];
        E("circle", { cx: Om[0], cy: Om[1], r: k * Math.SQRT2, class: "pv-boule k-ink", "stroke-width": 4 }, g);
        t.pl = E("g", {}, g); const q1 = aff(C, A, -0.62), q2 = aff(C, A, 1.85); L(t.pl, "k-ink", 5, ...q1, ...q2); lab(t.pl, q2[0] - 24, q2[1] + 4, "(ABC)", "nw-l s-ink ps-halo", "end");
        t.dl = E("g", {}, g); const d1 = aff(C, D, -0.75), d2 = aff(C, D, 1.7); L(t.dl, "k-ink", 5, ...d1, ...d2); lab(t.dl, d2[0] - 20, d2[1] + 14, "(Δ)", "nw-l s-ink ps-halo", "end");
        t.ra = E("g", {}, g); L(t.ra, "k-a", 6, ...Om, ...A); chemin(t.ra, "k-ink", 3).setAttribute("d", equerre(A, Om, C)); lab(t.ra, (Om[0] + A[0]) / 2 + 18, (Om[1] + A[1]) / 2 + 30, "√2", "nw-g s-a ps-halo", "start");
        t.ac = E("g", {}, g); L(t.ac, "k-a", 6, ...A, ...C); chemin(t.ac, "k-ink", 3).setAttribute("d", equerre(C, A, D)); lab(t.ac, (A[0] + C[0]) / 2 - 18, (A[1] + C[1]) / 2 + 30, "√2", "nw-g s-a ps-halo", "end");
        t.rd = E("g", {}, g); L(t.rd, "k-dim", 4, ...Om, ...D, { "stroke-dasharray": "8 8" }); chemin(t.rd, "k-ink", 3).setAttribute("d", equerre(D, Om, C));
        point(g, "Ω").set(...Om, 32, 10); t.pA = point(g, "A"); t.pA.set(...A, 0, 50); t.pC = point(g, "C"); t.pC.set(...C, -34, 12); t.pD = point(g, "D", "s-a"); t.pD.set(...D, 6, -24);
      },
      draw(p, t) { [["pl", t.pl], ["dl", t.dl], ["ra", t.ra], ["ac", t.ac], ["pD", t.rd], ["pA", t.pA.g], ["pC", t.pC.g], ["pD", t.pD.g]].forEach(([k, e]) => show(e, ou(p[k]))); },
    },
  };
  scene("coupe", {
    p: { dc: "aire", bx: 4, vx: 0, vy: 3, ech: 100, diag: 0, hau: 0, pts: 0, tb: "", tv: "", th: "", tc: "", t1: "", t2: "", s: 0, rv: 0, pl: 0, dl: 0, ra: 0, ac: 0, pA: 0, pC: 0, pD: 0, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g);
      this.d = Object.fromEntries(Object.entries(DECORS).map(([k, D]) => { const gg = E("g", {}, g), t = {}; D.build(gg, t); return [k, { gg, t }]; }));
    },
    render() {
      const p = this.p; this.ti.set(p.tit, p.sub);
      for (const k in this.d) this.d[k].gg.style.display = k === p.dc ? "" : "none";
      DECORS[p.dc].draw(p, this.d[p.dc].t);
    },
  });

  /* =====================================================================================
     composantes : J, le jeu ; cache : la ligne cachée (0, 1, 2, 3) ; cr : 0 à 1 puis 2, les deux diagonales ; rv : les lignes de calcul
     ===================================================================================== */
  const X0 = 60, WL = 90, WC = 160, Y0 = 190, RH = 96, xc = (j) => X0 + WL + WC * (j + 0.5), yr = (i) => Y0 + RH * (i + 0.5);
  scene("composantes", {
    p: { J: "premiere", cache: 0, cr: 0, rv: 0 },
    build(g) {
      this.ti = titre(g);
      const tg = this.tg = E("g", {}, g);
      this.te = [0, 1].map((j) => lab(tg, xc(j), Y0 - 24, "", "nw-g s-ink", "middle"));
      this.R = [0, 1, 2].map((i) => {
        const s = E("g", {}, tg); E("rect", { x: X0, y: Y0 + RH * i, width: WL + 2 * WC, height: RH, class: "cell" }, s); lab(s, X0 + WL / 2, yr(i) + 11, ["*x*", "*y*", "*z*"][i], "nw-l s-c", "middle");
        return [0, 1].map((j) => lab(s, xc(j), yr(i) + 12, "", "nw-g s-ink", "middle"));
      });
      this.c = E("g", {}, tg); this.cr = E("rect", { x: X0 + 3, width: WL + 2 * WC - 6, height: RH - 6, class: "cell pv-cache" }, this.c); this.ct = lab(this.c, X0 + (WL + 2 * WC) / 2, 0, "ligne cachée", "nw-l s-c", "middle");
      this.x1 = L(tg, "k-a", 6, 0, 0, 0, 0); this.x2 = L(tg, "k-ink", 4, 0, 0, 0, 0, { "stroke-dasharray": "8 9" });
      this.r = [0, 1, 2].map((i) => lab(g, 735, yr(i) + 11, "", "nw-l s-ink", "middle"));
      this.b = [0, 1, 2].map((i) => lab(g, 500, 538 + 48 * i, "", "nw-g s-ink", "middle"));
    },
    render() {
      const p = this.p, J = JEUX[p.J]; if (!J) return; this.ti.set(J.ti || "", J.su || "");
      const vis = (n) => ou((p.rv - (n || 0)) * 2 + 1);
      this.tg.setAttribute("transform", `translate(${J.r ? 0 : 500 - X0 - WL / 2 - WC} 0)`);   // sans lignes de calcul, le tableau est au milieu
      this.te.forEach((t, j) => setFx(t, j ? J.nv || "*v⃗*" : J.nu || "*u⃗*"));
      this.R.forEach((r, i) => r.forEach((t, j) => setFx(t, String((j ? J.v : J.u)[i]).replace("-", "−"))));
      const c = Math.round(p.cache); show(this.c, c > 0 ? 1 : 0);
      if (c > 0) {
        this.cr.setAttribute("y", Y0 + RH * (c - 1) + 3); setT(this.ct, X0 + (WL + 2 * WC) / 2, yr(c - 1) + 11);
        const [h, b] = [0, 1, 2].filter((i) => i !== c - 1), G = xc(0) + 40, D2 = xc(1) - 40, des = [G, yr(h), D2, yr(b)], mon = [G, yr(b), D2, yr(h)], [p1, p2] = c === 2 ? [mon, des] : [des, mon];
        show(this.ct, c === 2 ? 1 - ou(p.cr * 2) : 1);                                        // la croix passe sur la ligne cachée du milieu
        const tr = (l, q, s) => { setL(l, q[0], q[1], q[0] + (q[2] - q[0]) * s, q[1] + (q[3] - q[1]) * s); show(l, s > 0.01 ? 1 : 0); };
        tr(this.x1, p1, ou(p.cr)); tr(this.x2, p2, ou(p.cr - 1));
      } else { show(this.x1, 0); show(this.x2, 0); }
      const pose = (t, r) => { setFx(t, r ? r.t : ""); show(t, r ? vis(r.n) : 0); };
      this.r.forEach((t, i) => { const r = (J.r || [])[i]; pose(t, r); t.setAttribute("class", `nw-l ${r && r.fort ? "s-a" : "s-ink"}`); });
      this.b.forEach((t, i) => { const r = (J.b || [])[i]; pose(t, r); t.setAttribute("class", `${r && r.petit ? "nw-l" : "nw-g"} ${r && r.fort ? "s-a" : "s-ink"}`); });
    },
  });

  scene("table", {
    p: { T: "controle", rv: 0 },
    build(g) { this.ti = titre(g); this.lignes = Array.from({ length: 7 }, () => lab(g, 500, 0, "", "nw-g s-ink", "middle")); },
    render() {
      const p = this.p, T = TABLES[p.T]; if (!T) return;
      this.ti.set(T.ti || "", T.su || "");
      const vis = (r) => ou((p.rv - (r.n || 0)) * 2 + 1), LI = T.lignes, pas = T.pas || 84, y0 = 360 - ((LI.length - 1) * pas) / 2 + 10;
      this.lignes.forEach((t, i) => { const r = LI[i]; setFx(t, r ? r.t : ""); setT(t, 500, y0 + pas * i); t.setAttribute("class", `${r && r.petit ? "nw-l" : "nw-g"} ${r && r.fort ? "s-a" : "s-ink"}`); show(t, r ? vis(r) : 0); });
    },
  });

  scene("end", {
    p: { n: 0 },
    build(g) {
      titre(g, "Ce que tu as compris", "");
      this.items = FIN.map((l, i) => {
        const gg = E("g", {}, g), y = 150 + i * 124;
        lab(gg, 56, y + 18, String(i + 1), "nw-g s-ink", "start"); lab(gg, 110, y, l[0], "nw-l s-ink", "start"); lab(gg, 110, y + 42, l[1], "nw-s s-c", "start");
        return gg;
      });
    },
    render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
