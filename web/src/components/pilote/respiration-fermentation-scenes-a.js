/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Respiration cellulaire et fermentation », première moitié :
 *   · `zoom` : du corps à la mitochondrie (`z`), le trajet d'une flèche d'O₂ (`o2`), deux levures côte à côte (`deux`) ;
 *   · `ballons` : les deux flacons de Pasteur, des levures à graine fixe (`n`), des bulles d'air (`air`), les compteurs d'ATP (`cp`) ;
 *   · `courbe` : les courbes d'ExAO, MODÈLES (jeux `exao`, `trace`, `anaer`, `mito`) : tout vient de `outils` ;
 *   · `table` : un tableau (`T`, la clé d'un tableau de `outils`), dont les lignes apparaissent avec `rv`.
 * Aucune couleur écrite en dur : des classes seulement. Aucun nombre tapé ici : tout sort de `outils`.
 */
import {
  EXAO, ANAER, MITO, ECHELLES, TAB_O2, LEVURES, PASTEUR, R1, F1, RAPPORT, TABLES, UNITE, O2_EXAO, CO2_EXAO, O2_TEMOIN, O2_ANAER, CO2_ANAER, ET_ANAER, O2_MITO, NB,
} from "./respiration-fermentation-outils.js";

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const f1 = (v) => Number(v).toFixed(1);
const RM = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

/** un générateur à graine fixe : les levures sont toujours aux mêmes places */
function graine(s) { let x = s; return () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; }; }

export function scenesA(ctx, O) {
  const { E, scene } = ctx;
  const { fx, setFx, titre } = O;
  const show = (el, o) => { el.style.opacity = o; };
  const trans = (css) => (RM.matches ? "none" : css);

  /* ============================== zoom ============================== */
  const poly = (pts, t) => {                     // le point à la fraction t d'une ligne brisée
    const L = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), T = L.reduce((a, b) => a + b, 0);
    let d = clamp(t, 0, 1) * T;
    for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const k = L[i] ? d / L[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } d -= L[i]; }
    return pts[pts.length - 1];
  };
  const ROUTE_A = [[410, 215], [410, 470], [700, 470]], ROUTE_B = [[700, 470], [600, 335]], ROUTE_C = [[600, 335], [500, 370]];
  const PLACES = [[95, -65], [125, 15], [75, 85], [-30, 95], [-125, 65], [-135, -75]];   // les mitochondries d'une levure, loin du noyau
  const mitoOvale = (parent, cx, cy, rx, ry, k) => {
    const gg = E("g", {}, parent);
    E("ellipse", { cx, cy, rx, ry, class: "s-bg k-ink", "stroke-width": 3 }, gg);
    [-0.5, -0.17, 0.17, 0.5].forEach((f) => E("line", { x1: cx + f * rx * 1.4, y1: cy - ry * 0.55, x2: cx + f * rx * 1.4, y2: cy + ry * 0.15, class: "k-dim", "stroke-width": 2.5 }, gg));
    return gg;
  };
  scene("zoom", {
    p: { z: 0, o2: 0, deux: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      const A = (this.A = E("g", {}, g)), B = (this.B = E("g", {}, g)), C = (this.C = E("g", {}, g)), D = (this.D = E("g", {}, g));
      [370, 450].forEach((x) => E("ellipse", { cx: x, cy: 215, rx: 52, ry: 78, class: "cell" }, A));
      fx(A, 410, 134, "poumons", "t-lab s-ink", "middle");
      E("path", { d: "M410 293 L410 470 L660 470", class: "k-ink nofill", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }, A);
      fx(A, 432, 395, "vaisseau sanguin", "t-lab s-ink", "start");
      [[730, 440], [800, 490], [745, 530], [840, 420], [700, 500]].forEach(([x, y]) => E("circle", { cx: x, cy: y, r: 34, class: "cell" }, A));
      fx(A, 770, 592, "cellules", "t-lab s-ink", "middle");
      // la cellule
      E("circle", { cx: 500, cy: 370, r: 225, class: "cell" }, B);
      E("circle", { cx: 415, cy: 335, r: 62, class: "s-bg k-dim", "stroke-width": 3 }, B);
      fx(B, 415, 340, "noyau", "t-lab s-ink", "middle");
      fx(B, 640, 214, "hyaloplasme", "t-lab s-ink", "middle");
      [[600, 335], [610, 455], [430, 480]].forEach(([x, y]) => mitoOvale(B, x, y, 56, 30));
      fx(B, 610, 515, "mitochondrie", "t-lab s-ink", "middle");
      // la mitochondrie
      E("ellipse", { cx: 500, cy: 372, rx: 310, ry: 190, class: "cell" }, C);
      E("ellipse", { cx: 500, cy: 372, rx: 280, ry: 160, class: "s-bg k-dim", "stroke-width": 3 }, C);
      [330, 415, 500, 585, 670].forEach((x, i) => { const dy = 160 * Math.sqrt(1 - ((x - 500) / 280) ** 2); const up = i % 2 === 0; E("line", { x1: x, y1: 372 + (up ? -dy : dy), x2: x, y2: 372 + (up ? -dy + 95 : dy - 95), class: "k-ink", "stroke-width": 8, "stroke-linecap": "round" }, C); });
      fx(C, 500, 168, "mitochondrie", "t-lab s-ink", "middle");
      // deux levures
      const lev = (cx, cle, n, r, txt) => {
        E("ellipse", { cx, cy: 350, rx: 215, ry: 160, class: "cell" }, D);
        E("circle", { cx: cx - 40, cy: 330, r: 52, class: "s-bg k-dim", "stroke-width": 3 }, D);
        PLACES.slice(0, n).forEach(([dx, dy]) => mitoOvale(D, cx + dx, 350 + dy, r * 1.5, r * 0.8));
        fx(D, cx, 560, txt, "t-lab2 s-ink", "middle");
      };
      lev(280, "aero", LEVURES.aero.n, LEVURES.aero.r, "avec O₂");
      lev(720, "ana", LEVURES.ana.n, LEVURES.ana.r, "sans O₂");
      this.dot = E("g", {}, g);
      E("circle", { cx: 0, cy: 0, r: 19, class: "s-bg k-a", "stroke-width": 3.5 }, this.dot);
      fx(this.dot, 0, 7, "O_{2}", "t-lab2 s-ink", "middle", 18);
      [A, B, C, D].forEach((x) => (x.style.transition = trans("opacity .4s ease")));
    },
    render() {
      const p = this.p, z = p.z, d = clamp(p.deux, 0, 1);
      this.T.set(p.ti, p.su);
      show(this.A, clamp(1 - Math.abs(z), 0, 1) * (1 - d)); show(this.B, clamp(1 - Math.abs(z - 1), 0, 1) * (1 - d)); show(this.C, clamp(1 - Math.abs(z - 2), 0, 1) * (1 - d)); show(this.D, d);
      const o = p.o2, seg = o <= 1 ? [ROUTE_A, o] : o <= 2 ? [ROUTE_B, o - 1] : [ROUTE_C, o - 2];
      // le jeton quitte la vue « corps » et arrive dans la vue « cellule » en fondu ; de la cellule à la mitochondrie il reste sur la même mitochondrie (600, 335) pendant le zoom
      const f = seg[1], k = seg[0] === ROUTE_A ? 0 : seg[0] === ROUTE_B ? 1 : 2, au = k === 0 || k === 2 ? 1 : clamp(f / 0.12, 0, 1), fin = k >= 1 ? 1 : clamp((1 - f) / 0.12, 0, 1);
      const [x, y] = poly(seg[0], seg[1]);
      this.dot.setAttribute("transform", `translate(${f1(x)} ${f1(y)})`);
      show(this.dot, o > 0.001 && d < 0.5 ? Math.min(au, fin) : 0);
    },
  });

  /* ============================== ballons ============================== */
  const FL = (cx) => `M${cx - 38} 150 L${cx - 38} 255 L${cx - 125} 335 L${cx - 125} 470 Q${cx - 125} 495 ${cx - 100} 495 L${cx + 100} 495 Q${cx + 125} 495 ${cx + 125} 470 L${cx + 125} 335 L${cx + 38} 255 L${cx + 38} 150`;
  scene("ballons", {
    p: { n: 0, air: 0, cp: 0, leg: "", ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      const CX = [270, 730], R = graine(7);
      this.dots = CX.map((cx, f) => {
        const id = `rf-fl${f}`, cp = E("clipPath", { id }, g);
        E("path", { d: FL(cx) }, cp);
        const liq = E("g", { "clip-path": `url(#${id})` }, g);
        E("rect", { x: cx - 130, y: 325, width: 260, height: 175, class: "s-dim", opacity: 0.22 }, liq);
        E("path", { d: FL(cx), class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, g);
        const N = f === 0 ? PASTEUR.avec : PASTEUR.sans;
        const pts = Array.from({ length: N }, () => [cx - 100 + R() * 200, 350 + R() * 120]);
        const ds = pts.map(([x, y]) => E("circle", { cx: f1(x), cy: f1(y), r: 6.5, class: "s-ink" }, g));
        fx(g, cx, 528, f === 0 ? "avec air" : "sans air", "t-lab2 s-ink", "middle");
        fx(g, cx, 553, "bouillon sucré", "t-lab s-dim", "middle");
        return ds;
      });
      // l'arrivée d'air et les bulles : seulement dans le premier flacon
      this.air = E("g", {}, g);
      E("line", { x1: 270, y1: 118, x2: 270, y2: 430, class: "k-dim", "stroke-width": 4 }, this.air);
      fx(this.air, 290, 128, "air", "t-lab s-ink", "start");
      [[236, 380], [300, 340], [250, 440], [292, 410], [230, 340], [306, 455]].forEach(([x, y]) => E("circle", { cx: x, cy: y, r: 7, class: "k-dim nofill", "stroke-width": 2.5 }, this.air));
      this.cp = E("g", {}, g);
      fx(this.cp, 270, 590, `${R1.atp} ATP par glucose`, "t-lab2 s-ink", "middle");
      fx(this.cp, 730, 590, `${F1.atp} ATP par glucose`, "t-lab2 s-ink", "middle");
      fx(this.cp, 500, 400, `×${NB}${RAPPORT}`, "t-big2 s-a", "middle");
      this.legT = fx(g, 500, 622, "", "t-lab2 s-a", "middle");
      fx(g, 40, 630, "schéma, pas une mesure", "t-tick s-dim", "start");
    },
    render() {
      const p = this.p, n = clamp(p.n, 0, 1);
      this.T.set(p.ti, p.su);
      this.dots.forEach((ds, f) => { const fin = f === 0 ? PASTEUR.avec : PASTEUR.sans, k = Math.round(lerp(PASTEUR.depart, fin, n)); ds.forEach((c, i) => show(c, i < k ? 1 : 0)); });
      show(this.air, clamp(p.air, 0, 1)); show(this.cp, clamp(p.cp, 0, 1)); setFx(this.legT, p.leg || "");
    },
  });

  /* ============================== courbe ============================== */
  const X0 = 130, Y0 = 540, Y1 = 160;
  const JEUX = {
    exao: { tmax: EXAO.tmax, vmax: 250, pas: 50, X1: 930 },
    trace: { tmax: TAB_O2[TAB_O2.length - 1].t, vmax: 250, pas: 50, X1: 620 },
    anaer: { tmax: ANAER.tmax, vmax: 250, pas: 50, X1: 930 },
    mito: { tmax: MITO.tmax, vmax: 250, pas: 50, X1: 930 },
  };
  scene("courbe", {
    p: { jeu: "exao", c: 1, gh: 0, et: 0, curve: 0, ech: -1, ligne: 0, mk: 1, ti: "", su: "" },
    placed: [], prev: null,
    build(g) {
      this.T = titre(g, "", "");
      this.ax = E("g", {}, g);
      this.axX = E("line", { class: "k-ink", "stroke-width": 2.5 }, g); this.axY = E("line", { class: "k-ink", "stroke-width": 2.5 }, g);
      this.xt = Array.from({ length: 8 }, () => ({ l: E("line", { class: "k-dim", "stroke-width": 1.5 }, g), t: fx(g, 0, 0, "", "t-tick s-ink", "middle") }));
      this.yt = Array.from({ length: 10 }, () => ({ l: E("line", { class: "k-line", "stroke-width": 1 }, g), t: fx(g, 0, 0, "", "t-tick s-ink", "end") }));
      this.yTit = fx(g, X0, 126, "", "t-lab s-ink", "start"); this.xTit = fx(g, 0, 596, "temps (min)", "t-lab s-ink", "middle");
      this.s = {
        o2: E("polyline", { class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, g),
        co2: E("polyline", { class: "k-a nofill", "stroke-width": 4, "stroke-linejoin": "round" }, g),
        et: E("polyline", { class: "k-b nofill", "stroke-width": 4, "stroke-linejoin": "round", "stroke-dasharray": "12 7" }, g),
        gh: E("polyline", { class: "k-dim nofill", "stroke-width": 3.5, "stroke-dasharray": "10 8" }, g),
        lg: E("polyline", { class: "k-a nofill", "stroke-width": 3.5 }, g),
      };
      this.lab = { o2: fx(g, 0, 0, "O_{2}", "t-lab2 s-ink", "start"), co2: fx(g, 0, 0, "CO_{2}", "t-lab2 s-a", "start"), et: fx(g, 0, 0, "éthanol", "t-lab2 s-ink", "start"), gh: fx(g, 0, 0, "témoin : sans levures", "t-lab s-dim", "end") };
      this.mk = [0, 1].map(() => ({ l: E("line", { class: "k-a", "stroke-width": 2.5, "stroke-dasharray": "7 6" }, g), t: fx(g, 0, 0, "", "t-lab s-a", "middle") }));
      this.note = fx(g, 930, 132, "", "t-lab s-ink", "end");
      this.pts = Array.from({ length: 5 }, () => E("circle", { r: 8, class: "s-a" }, g));
      this.prevC = E("circle", { r: 9, class: "s-bg k-a", "stroke-width": 3 }, g);
      // le tableau de l'ExAO (jeu trace)
      this.tab = E("g", {}, g);
      E("rect", { x: 660, y: 150, width: 300, height: 360, class: "cell" }, this.tab);
      fx(this.tab, 810, 184, "O₂ restant", "t-lab2 s-ink", "middle"); fx(this.tab, 810, 210, `(${UNITE})`, "t-lab s-ink", "middle");
      this.tr = TAB_O2.map((r, i) => [fx(this.tab, 705, 262 + i * 52, `${r.t} min`, "t-lab s-ink", "start"), fx(this.tab, 935, 262 + i * 52, String(r.o2), "t-lab2 s-ink", "end")]);
    },
    render() {
      const p = this.p, J = JEUX[p.jeu] || JEUX.exao, X1 = J.X1, tmax = J.tmax;
      const trace = p.jeu === "trace", E_ = trace ? ECHELLES[p.ech] : null;
      const vmax = trace ? (E_ ? E_.max : J.vmax) : J.vmax, pas = trace ? (E_ ? E_.pas : J.pas) : J.pas;
      const X = (t) => X0 + ((X1 - X0) * t) / tmax, Y = (v) => Y0 - ((Y0 - Y1) * v) / vmax;
      this.T.set(p.ti, p.su);
      this.axX.setAttribute("x1", X0); this.axX.setAttribute("x2", X1); this.axX.setAttribute("y1", Y0); this.axX.setAttribute("y2", Y0);
      this.axY.setAttribute("x1", X0); this.axY.setAttribute("x2", X0); this.axY.setAttribute("y1", Y0); this.axY.setAttribute("y2", Y1 - 12);
      const dx = tmax > 20 ? 5 : tmax > 14 ? 5 : 2;
      this.xt.forEach((x, i) => { const t = i * dx, ok = t <= tmax; show(x.l, ok ? 1 : 0); show(x.t, ok ? 1 : 0); if (!ok) return; x.l.setAttribute("x1", X(t)); x.l.setAttribute("x2", X(t)); x.l.setAttribute("y1", Y0); x.l.setAttribute("y2", Y0 + 8); setFx(x.t, String(t)); x.t.setAttribute("x", X(t)); x.t.setAttribute("y", Y0 + 30); });
      this.xTit.setAttribute("x", (X0 + X1) / 2);
      const grad = !trace || !!E_;
      this.yt.forEach((y, i) => { const v = i * pas, ok = grad && v <= vmax; show(y.l, ok ? 1 : 0); show(y.t, ok ? 1 : 0); if (!ok) return; y.l.setAttribute("x1", X0); y.l.setAttribute("x2", X1); y.l.setAttribute("y1", Y(v)); y.l.setAttribute("y2", Y(v)); setFx(y.t, String(v)); y.t.setAttribute("x", X0 - 10); y.t.setAttribute("y", Y(v) + 5); });
      setFx(this.yTit, trace ? `O₂ restant (${UNITE})` : `quantité (${UNITE})`);
      const serie = (fn, t0, t1, tc) => { const pts = []; const N = 120; for (let i = 0; i <= N; i++) { const t = lerp(t0, t1, i / N); if (t > tc + 1e-9) { pts.push(`${f1(X(tc))},${f1(Y(fn(tc)))}`); break; } pts.push(`${f1(X(t))},${f1(Y(fn(t)))}`); } return pts.join(" "); };
      let tc = tmax;
      const cache = (k) => { show(this.s[k], 0); if (this.lab[k]) show(this.lab[k], 0); };
      ["o2", "co2", "et", "gh", "lg"].forEach(cache);
      const lab = (k, t, fn, dxl = 8, dyl = -8) => { const L = this.lab[k]; L.setAttribute("x", X(t) + dxl); L.setAttribute("y", Y(fn(t)) + dyl); show(L, 1); };
      this.mk.forEach((m) => { show(m.l, 0); show(m.t, 0); });
      const marque = (i, t, txt) => { const m = this.mk[i]; m.l.setAttribute("x1", X(t)); m.l.setAttribute("x2", X(t)); m.l.setAttribute("y1", Y0); m.l.setAttribute("y2", Y1 - 6); m.t.setAttribute("x", X(t)); m.t.setAttribute("y", Y1 - 14); setFx(m.t, txt); show(m.l, clamp(p.mk, 0, 1)); show(m.t, clamp(p.mk, 0, 1)); };
      show(this.tab, 0); show(this.note, 0);
      this.pts.forEach((c) => show(c, 0)); show(this.prevC, 0);
      if (p.jeu === "exao") {
        tc = lerp(0, tmax, clamp(p.c, 0, 1));
        this.s.o2.setAttribute("points", serie(O2_EXAO, 0, tmax, tc)); show(this.s.o2, 1); this.s.co2.setAttribute("points", serie(CO2_EXAO, 0, tmax, tc)); show(this.s.co2, 1);
        lab("o2", Math.min(tc, tmax), O2_EXAO, 10, 22); lab("co2", Math.min(tc, tmax), CO2_EXAO, 10, -6);
        this.s.gh.setAttribute("points", serie(O2_TEMOIN, 0, tmax, tmax)); show(this.s.gh, clamp(p.gh, 0, 1)); this.lab.gh.setAttribute("x", X1 - 6); this.lab.gh.setAttribute("y", Y(O2_TEMOIN(0)) - 12); show(this.lab.gh, clamp(p.gh, 0, 1));
        marque(0, EXAO.t_inj, "glucose injecté");
        setFx(this.note, "Bioréacteur : levures dans l’eau, 20 °C"); show(this.note, 1);
      } else if (p.jeu === "anaer") {
        tc = tmax;
        this.s.o2.setAttribute("points", serie(O2_ANAER, 0, tmax, tc)); show(this.s.o2, 1); this.s.co2.setAttribute("points", serie(CO2_ANAER, 0, tmax, tc)); show(this.s.co2, 1);
        lab("o2", 0.5, O2_ANAER, 10, -12); lab("co2", tmax, CO2_ANAER, -70, 40);
        const e = clamp(p.et, 0, 1); this.s.et.setAttribute("points", serie(ET_ANAER, ANAER.t_o2, tmax, lerp(ANAER.t_o2, tmax, e))); show(this.s.et, e > 0 ? 1 : 0); this.lab.et.setAttribute("x", X(ANAER.t_o2) + 14); this.lab.et.setAttribute("y", Y(0) - 70); show(this.lab.et, e > 0.15 ? 1 : 0);
        setFx(this.note, "aucun apport d’O₂"); show(this.note, 1);
      } else if (p.jeu === "mito") {
        tc = lerp(MITO.t_glu, tmax, clamp(p.curve, 0, 1));
        this.s.o2.setAttribute("points", serie(O2_MITO, 0, tmax, tc)); show(this.s.o2, 1); lab("o2", 0, O2_MITO, 12, 28);
        marque(0, MITO.t_glu, "glucose"); marque(1, MITO.t_pyr, "pyruvate");
        setFx(this.note, "Mitochondries isolées, milieu riche en O₂"); show(this.note, 1);
      } else {
        // trace : les points posés par l'élève, puis la droite
        show(this.tab, 1);
        const T = this.placed;
        this.pts.forEach((c, i) => { const r = T[i]; if (r) { c.setAttribute("cx", X(r.t)); c.setAttribute("cy", Y(r.v)); show(c, 1); } });
        if (this.prev && E_) { this.prevC.setAttribute("cx", X(this.prev.t)); this.prevC.setAttribute("cy", Y(Math.min(this.prev.v, vmax))); show(this.prevC, 1); }
        if (T.length >= 2) { this.s.lg.setAttribute("points", T.map((r) => `${f1(X(r.t))},${f1(Y(r.v))}`).join(" ")); show(this.s.lg, clamp(p.ligne, 0, 1)); }
        setFx(this.note, E_ ? `échelle : ${E_.nom}` : "échelle verticale : à choisir"); show(this.note, 1);
      }
    },
    /** les coordonnées d'un clic (pour la manipulation `trace`) : { t, v } en unités de données, ou null hors du cadre */
    donnees(x, y) {
      const J = JEUX.trace, E_ = ECHELLES[this.p.ech]; if (!E_) return null;
      const t = ((x - X0) / (J.X1 - X0)) * J.tmax, v = ((Y0 - y) / (Y0 - Y1)) * E_.max;
      return t < -1 || t > J.tmax + 1 || y > Y0 + 20 || y < Y1 - 40 ? null : { t, v };
    },
  });

  /* ============================== table ============================== */
  const RH = 58, TY = 150;
  scene("table", {
    p: { T: "c14", rv: 0 },
    build(g) {
      this.Tt = titre(g, "", "");
      this.head = E("rect", { x: 70, y: TY, width: 860, height: RH, class: "cell" }, g);
      this.hc = Array.from({ length: 4 }, () => fx(g, 0, TY + 37, "", "t-lab2 s-ink", "middle"));
      this.rows = Array.from({ length: 6 }, (_, i) => {
        const gg = E("g", {}, g), y = TY + RH * (i + 1);
        const rect = E("rect", { x: 70, y, width: 860, height: RH, class: "cell" }, gg);
        const hl = E("rect", { y, height: RH, class: "cell hl-a" }, gg);
        const cs = Array.from({ length: 4 }, () => fx(gg, 0, y + 37, "", "t-lab s-ink", "middle"));
        return { gg, rect, hl, cs, y };
      });
      this.nb = fx(g, 70, 604, "", "t-lab s-ink", "start");
    },
    render() {
      const p = this.p, T = TABLES[p.T]; if (!T) return;
      this.Tt.set(T.ti, T.su);
      const nc = T.cols.length, maxL = Math.max(...T.rows.map((r) => r.l.length), 6), labW = T.lab || clamp(maxL * 12 + 50, 120, nc <= 2 ? 570 : 430), W = 860, cw = (W - labW) / (nc - 1);
      const cx = (j) => (j === 0 ? 70 + labW / 2 : 70 + labW + cw * (j - 1) + cw / 2);
      this.hc.forEach((t, j) => { setFx(t, j < nc ? T.cols[j] : ""); if (j < nc) { t.setAttribute("x", cx(j)); } });
      this.rows.forEach((R, i) => {
        const r = T.rows[i];
        show(R.gg, r ? 1 : 0);
        if (!r) return;
        const vis = clamp((p.rv - (r.n || 0)) * 2 + 1, 0, 1);
        const cache = r.q != null && p.rv < r.q - 1e-6;
        R.cs.forEach((t, j) => {
          const txt = j === 0 ? r.l : j - 1 < r.c.length ? (cache ? "?" : r.c[j - 1]) : "";
          setFx(t, txt); t.setAttribute("x", cx(j));
          t.setAttribute("class", `${j === 0 ? "t-lab" : "t-lab2"} ${r.fort && !cache ? "s-a" : "s-ink"}`);
          t.style.fontWeight = j === 0 && !r.fort ? "400" : "700";
          show(t, j < nc ? vis : 0);
        });
        const H = T.hl, on = !!H && H.rows.includes(i) && p.rv >= H.n && vis > 0.5;
        R.hl.setAttribute("x", H ? 70 + labW + cw * (H.col - 1) : 0); R.hl.setAttribute("width", cw); show(R.hl, on ? 1 : 0);
      });
    },
  });
}
