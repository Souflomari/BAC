/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Plans et sphères », deuxième partie.
 *
 *   `coupe`  une vue plane, copie adaptée de la scène `plan` (complexes-3-scenes-b.js : cercle tracé, droite, segments,
 *            points), sans axes. Quatre décors : `droit` (deux vecteurs, l'angle et le produit), `vu` (les points d'où l'on
 *            voit [AB] à angle droit), `perce` (une droite et une sphère), `med` (la médiatrice du sujet).
 *   `table`  des valeurs ou des lignes à lire, copie adaptée de `table` (respiration-fermentation-scenes-a.js) : une ligne
 *            de rang n paraît quand rv atteint n ; une case dont la réponse est demandée (`q`) reste cachée.
 *   `end`    ce que l'élève a compris, copie de complexes-3-scenes-c.js.
 */
import { fr } from "./radioactivite-outils.js";
import { outilsDessin } from "./mouvement-plan-dessin.js";

export function scenesB(ctx, O, TABLES, FIN) {
  const { E, show, scene, clamp } = ctx;
  const { setFx, titre, lab } = O;
  const { L, setL, setC, setT, fleche, ptsPath, ou } = outilsDessin(ctx);
  const chemin = (g, cls, w, dash) => E("path", { class: `${cls} nofill`, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...(dash ? { "stroke-dasharray": dash } : {}) }, g);
  const arc = (cx, cy, r, a0, a1, n = 80) => ptsPath(Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }));
  const point = (g, nom, cls = "s-ink", anc = "middle") => { const s = E("g", {}, g); const c = E("circle", { r: 9, class: cls }, s), t = lab(s, 0, 0, nom, `nw-g ${cls} ps-halo`, anc); return { g: s, set(x, y, dx, dy) { setC(c, x, y); setT(t, x + dx, y + dy); } }; };
  /** l'équerre au sommet S, entre les directions de P et de Q */
  const equerre = (S, P, Q, k = 26) => { const un = (A) => { const x = A[0] - S[0], y = A[1] - S[1], l = Math.hypot(x, y) || 1; return [(k * x) / l, (k * y) / l]; }, a = un(P), b = un(Q); return ptsPath([[S[0] + a[0], S[1] + a[1]], [S[0] + a[0] + b[0], S[1] + a[1] + b[1]], [S[0] + b[0], S[1] + b[1]]]); };

  const DECORS = {
    /* deux vecteurs de longueurs 5 et 4 ; th : l'angle, en degrés */
    droit: {
      build(g, t) {
        t.arc = chemin(g, "k-dim", 3); t.eq = chemin(g, "k-a", 4);
        t.u = fleche(g, "ink", 6); t.v = fleche(g, "a", 6); t.u.set(500, 470, 830, 470, 18); lab(g, 846, 480, "*u⃗*", "nw-g s-ink");
        t.vt = lab(g, 0, 0, "*v⃗*", "nw-g s-a ps-halo", "middle"); t.at = lab(g, 0, 0, "", "nw-l s-ink ps-halo", "middle");
        t.pr = lab(g, 500, 570, "", "nw-g s-ink", "middle");
      },
      draw(p, t) {
        const a = (p.th * Math.PI) / 180, x = 500 + 264 * Math.cos(a), y = 470 - 264 * Math.sin(a);
        t.v.set(500, 470, x, y, 18); setT(t.vt, 500 + 300 * Math.cos(a), 480 - 300 * Math.sin(a) + (p.th > 160 || p.th < 15 ? -34 : 0));
        const droit = Math.abs(p.th - 90) < 0.5; show(t.eq, droit ? 1 : 0); t.eq.setAttribute("d", equerre([500, 470], [830, 470], [500, 200], 34));
        t.arc.setAttribute("d", arc(500, 470, 74, 0, a)); show(t.arc, droit ? 0 : 1);
        setFx(t.at, `${fr(p.th, 0)}°`); setT(t.at, 500 + 122 * Math.cos(a / 2), p.th < 25 ? 522 : 480 - 122 * Math.sin(a / 2));
        const s = 20 * Math.cos(a); setFx(t.pr, p.lect ? `*u⃗* · *v⃗* = ${fr(Math.abs(s) < 1e-9 ? 0 : s, Math.abs(s) < 1e-9 ? 0 : 1)}` : ""); t.pr.setAttribute("class", `nw-g ${droit ? "s-a" : "s-ink"}`);
      },
    },
    /* [AB] fixe ; ph : la place de M, en degrés ; ci : le cercle tracé ; sp : la sphère */
    vu: {
      build(g, t) {
        Object.assign(t, { cx: 500, cy: 360, r: 210 });
        t.sp = E("circle", { cx: t.cx, cy: t.cy, r: t.r, class: "ps-boule" }, g);
        t.e1 = E("ellipse", { cx: t.cx, cy: t.cy, rx: 62, ry: t.r, class: "k-dim nofill", "stroke-width": 2.5, "stroke-dasharray": "5 8" }, g);
        t.ci = chemin(g, "k-a", 5); L(g, "k-ink", 5, t.cx - t.r, t.cy, t.cx + t.r, t.cy);
        t.a = L(g, "k-ink", 4, 0, 0, 0, 0); t.b = L(g, "k-ink", 4, 0, 0, 0, 0); t.eq = chemin(g, "k-ink", 3.5);
        t.pA = point(g, "A"); t.pB = point(g, "B"); t.pA.set(t.cx - t.r, t.cy, -30, 12); t.pB.set(t.cx + t.r, t.cy, 30, 12); t.pM = point(g, "M", "s-a");
        t.mi = point(g, "", "s-ink"); t.mi.set(t.cx, t.cy, 0, 0);
      },
      draw(p, t) {
        const a = (p.ph * Math.PI) / 180, M = [t.cx + t.r * Math.cos(a), t.cy - t.r * Math.sin(a)], A = [t.cx - t.r, t.cy], B = [t.cx + t.r, t.cy];
        setL(t.a, ...M, ...A); setL(t.b, ...M, ...B); t.eq.setAttribute("d", equerre(M, A, B));
        t.pM.set(...M, 30 * Math.cos(a), 12 - 34 * Math.sin(a));
        t.ci.setAttribute("d", arc(t.cx, t.cy, t.r, (60 * Math.PI) / 180, (60 * Math.PI) / 180 + 2 * Math.PI * ou(p.ci))); show(t.ci, p.ci > 0.001 ? 1 : 0);
        show(t.sp, p.sp); show(t.e1, p.sp); show(t.mi.g, p.sp);
      },
    },
    /* une droite et une sphère, dans le plan qui contient la droite et le centre ; rv : la figure remplace les équations */
    perce: {
      build(g, t) {
        t.q = lab(g, 500, 0, "(*S*) : *x*² + *y*² + *z*² = 9", "nw-g s-ink", "middle"); t.d = lab(g, 500, 0, "la droite : *x* = *t* ; *y* = 1 ; *z* = 2", "nw-g s-ink", "middle");
        t.f = E("g", {}, g); const k = 68, cx = 500, cy = 420, h = k * Math.sqrt(5), a = k * 2;
        E("circle", { cx, cy, r: 3 * k, class: "ps-boule k-ink", "stroke-width": 4 }, t.f);
        L(t.f, "k-ink", 5, 150, cy - h, 850, cy - h); point(t.f, "O").set(cx, cy, 0, 44);
        const p1 = point(t.f, "(−2 ; 1 ; 2)", "s-a", "end"), p2 = point(t.f, "(2 ; 1 ; 2)", "s-a", "start"); p1.set(cx - a, cy - h, -14, -20); p2.set(cx + a, cy - h, 14, -20);
        void k;
      },
      draw(p, t) { const k = ou(p.rv * 1.6); setT(t.q, 500, 290 - 180 * k); setT(t.d, 500, 370 - 215 * k); show(t.f, ou(p.rv * 1.6 - 0.6)); },
    },
    /* 2024 N, 4 c) : dans le plan qui contient (AB) et (Δ) ; AB = 2√2, ΩH = 3, à l'échelle */
    med: {
      build(g, t) {
        const k = 98, cx = 500, cy = 250, a = k * Math.SQRT2, y = cy + 3 * k; Object.assign(t, { cx, cy });
        L(g, "k-ink", 5, cx - a, cy, cx + a, cy); point(g, "A").set(cx - a, cy, -30, 12); point(g, "B").set(cx + a, cy, 30, 12);
        t.f = E("g", {}, g); L(t.f, "k-a", 5, cx, cy - 90, cx, y + 40); lab(t.f, cx + 18, cy - 68, "(Δ)", "nw-l s-a ps-halo");
        point(t.f, "Ω").set(cx, y, 34, 12); point(t.f, "H").set(cx, cy, 30, 44); chemin(t.f, "k-ink", 3.5).setAttribute("d", equerre([cx, cy], [cx - 90, cy], [cx, cy + 90]));
        [-1, 1].forEach((s) => { L(t.f, "k-ink", 3.5, cx + (s * a) / 2 - 8, cy + 12, cx + (s * a) / 2 + 2, cy - 12); L(t.f, "k-ink", 3.5, cx + (s * a) / 2, cy + 12, cx + (s * a) / 2 + 10, cy - 12); });
      },
      draw(p, t) { show(t.f, ou(p.rv)); },
    },
  };
  scene("coupe", {
    p: { dc: "droit", th: 40, lect: 1, ph: 60, ci: 0, sp: 0, rv: 0, tit: "", sub: "" },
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

  const TY = 150, RH = 82, NC = 5, NR = 5;
  scene("table", {
    p: { T: "savoir", rv: 0 },
    build(g) {
      this.ti = titre(g);
      this.grille = E("g", {}, g);
      this.rows = Array.from({ length: NR }, (_, i) => {
        const gg = E("g", {}, this.grille), y = TY + RH * i;
        return { gg, r: E("rect", { x: 60, y, width: 880, height: RH, class: "cell" }, gg), cs: Array.from({ length: NC }, () => lab(gg, 0, y + 52, "", "nw-l s-ink", "middle")) };
      });
      this.lignes = Array.from({ length: 6 }, () => lab(g, 500, 0, "", "nw-g s-ink", "middle"));
    },
    render() {
      const p = this.p, T = TABLES[p.T]; if (!T) return;
      this.ti.set(T.ti || "", T.su || "");
      const vis = (r) => ou((p.rv - (r.n || 0)) * 2 + 1);
      this.grille.style.display = T.rows ? "" : "none";
      if (T.rows) {
        const nc = T.rows[0].c.length, w0 = T.w0 || 880 / nc, cw = (880 - w0) / (nc - 1);
        this.rows.forEach((R, i) => {
          const r = T.rows[i]; R.gg.style.display = r ? "" : "none"; if (!r) return;
          show(R.gg, r.tout ? vis(r) : 1);
          R.cs.forEach((t, j) => { setFx(t, j < nc ? r.c[j] : ""); setT(t, j === 0 ? 60 + w0 / 2 : 60 + w0 + cw * (j - 0.5), TY + RH * i + 52); t.setAttribute("class", `nw-l ${r.fort ? "s-a" : "s-ink"}`); show(t, j === 0 ? 1 : vis(r)); });
        });
      }
      const LI = T.lignes || [], pas = T.pas || 84, y0 = T.y0 || 360 - ((LI.length - 1) * pas) / 2 + 10;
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
