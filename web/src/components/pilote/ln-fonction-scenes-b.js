/* eslint-disable */
// @ts-nocheck
/**
 * Scène `etude` de « La fonction logarithme népérien : étude et limites » : la figure-clé, un repère gradué et
 * une liste fermée de figures (`f`), copie adaptée de `der` (derivation-scenes-a.js) : deux courbes, tangente,
 * sécante qui pivote (`sec`, `h`), points, asymptotes, écarts verticaux, lectures et notes.
 * Ajoutés par copie : `zm`, la fenêtre interpolée entre deux cadres (mécanisme `dz` de `lim`,
 * limites-scenes-a.js) ; `lo`, l'abscisse où la courbe de ln commence d'être tracée, animée (mécanisme `lnL` du
 * `courbe` de la leçon logarithme) ; des droites (`dr`), des flèches (`fl`, `fm`), la série de Mercator (`rv`).
 *
 * Jeux (`f`) : ln, lntan, taux1, merc, ln60, xlnx, lnu1, lnu2, lnu3, lnsx, bac21, bac23, log2, log1.
 * Un titre de scène par étape se choisit par `tt`, parmi ceux du jeu : un titre ne dit jamais la réponse avant
 * la question.
 * Aucune couleur écrite en dur : les classes de pilote.css seulement. Tous les nombres viennent de
 * ln-fonction-outils.js.
 */
import * as T from "./ln-fonction-outils";

const { fr, ent } = T;
const LN = Math.log;

export function scenesB(ctx, O) {
const { E, clamp, show, scene, defs } = ctx;
const { fx, setFx, titre } = O;

const PL = { x0: 185, x1: 930, y0: 150, y1: 570 };
E("rect", { x: PL.x0, y: PL.y0, width: PL.x1 - PL.x0, height: PL.y1 - PL.y0 }, E("clipPath", { id: "lnf-clip" }, defs));
const POS = { tl: [PL.x0 + 18, PL.y0 + 30, "start", 1], tr: [PL.x1 - 18, PL.y0 + 30, "end", 1], bl: [PL.x0 + 18, PL.y1 - 16, "start", -1], br: [PL.x1 - 18, PL.y1 - 16, "end", -1] };
const fi = (v) => v.toFixed(1);

/* ---------- les fenêtres ---------- */
const FEN = (x0, x1, y0, y1) => ({ x0, x1, y0, y1 });
const lerpFen = (a, b, t) => FEN(a.x0 + (b.x0 - a.x0) * t, a.x1 + (b.x1 - a.x1) * t, a.y0 + (b.y0 - a.y0) * t, a.y1 + (b.y1 - a.y1) * t);
/** un cadre à échelle égale sur les deux axes, centré en cx, de y0 à y1 */
const serre = (cx, y0, y1) => { const xs = ((y1 - y0) * (PL.x1 - PL.x0)) / (PL.y1 - PL.y0); return FEN(cx - xs / 2, cx + xs / 2, y0, y1); };
const W_LN = FEN(-0.5, 9, -3.5, 3), W_TAN = serre(1, -0.8, 0.6), W_TAUX = serre(1, -0.55, 0.85);   // W_TAUX : le point (2 ; ln 2) y tient
// la série de Mercator se pose à droite de l'axe des y du cadre serré (x = 0), pour qu'il ne la traverse pas
const SER_X = PL.x0 + ((PL.x1 - PL.x0) * (0 - W_TAN.x0)) / (W_TAN.x1 - W_TAN.x0) + 18;

const COURBE = (fn, o = {}) => ({ fn, dom: [-Infinity, Infinity], vis: "cb", cls: "k-ink", w: 3, ...o });
const lnDom = (p) => [Math.max(1e-6, p.lo), Infinity];
const FLE = (x1, y1, x2, y2, lab, o = {}) => ({ x1, y1, x2, y2, lab, ...o });

const LIST = {
  ln: {
    tis: { sf: ["Plus haut que 1000 ?", "ln est strictement croissante"], zero: ["Quand *x* tend vers 0⁺", "ln *x* = −ln(1/*x*)"], tab: ["La courbe de ln", "continue, strictement croissante"], rap: ["Un rappel", "la courbe de ln"] },
    fen: () => W_LN, xl: "*x*", yl: "*y*",
    courbes: [COURBE(LN, { dom: lnDom })],
    pts: T.PTS_SF.map((q) => ({ x: q.x, y: q.y, lab: `(${q.x} ; ${fr(q.y, 2)})`, bas: true })),
    asys: [{ v: 0, lab: "*x* = 0", vis: "asy" }],
    fleches: [FLE(7.4, LN(7.4) + 0.12, 8.9, LN(8.9) + 0.12, "+∞", { vis: "fl", lx: -30, ly: -26, ancre: "end" }), FLE(0.1, LN(0.1) + 0.25, 0.045, LN(0.045) + 0.1, "−∞", { vis: "fm", lx: 26, ly: 10, ancre: "start" })],
  },
  lntan: {
    tis: { t1: ["La tangente en 1", "*y* = *f*′(*a*)(*x* − *a*) + *f*(*a*)"], pos: ["La courbe et sa tangente", "en (1 ; 0)"] },
    fen: (p) => lerpFen(W_LN, W_TAN, p.zm), xl: "*x*", yl: "*y*",
    courbes: [COURBE(LN, { dom: lnDom })],
    tans: [{ x0: 1, y0: 0, m: 1, dom: "fen", lab: "*y* = *x* − 1", lx: (p) => (p.zm > 0.5 ? 1.5 : 3.4), dy: -12 }],
    pts: [{ x: 1, y: 0, lab: "(1 ; 0)", bas: true }],
    ecarts: T.ECARTS_X.map((x) => ({ x, y1: LN(x), y2: x - 1, lab: fr(T.ecartTan(x), 2) })),
    note: "au-dessous, sauf en (1 ; 0)",
  },
  taux1: {
    tis: { t: ["Le taux d’accroissement de ln", "entre 1 et 1 + *x*"] },
    fen: () => W_TAUX, xl: "*t*", yl: "*y*",
    courbes: [COURBE(LN)],
    sec: { a: 1, fn: LN },
    pts: [{ x: 1, y: 0, lab: "(1 ; 0)", bas: true }],
    lecPos: "br",
    lec: (p) => T.H_ROWS.filter((h) => p.h <= h + 0.001).map((h) => T.tauxTxt(h).replace(/\*h\*/, "*x*")),
  },
  merc: {
    tis: { t: ["1668 : Mercator", "la courbe et sa tangente"] },
    fen: () => W_TAN, xl: "*t*", yl: "*y*",
    courbes: [COURBE(LN)],
    tans: [{ x0: 1, y0: 0, m: 1, dom: "fen", lab: "*y* = *t* − 1", lx: () => 0.6, dy: -12 }],
    pts: [{ x: T.MERC_PT.x, y: T.MERC_PT.y, lab: "1 + *x*", dy: 64 }],
    lecPos: "br", lec: () => [T.MERC_LECT],
    serie: ["ln(1 + *x*) = *x* − *x*^{2}/2 + *x*^{3}/3 − …", "(la suite est hors programme)"],
  },
  ln60: {
    tis: { branche: ["Loin de l’origine", "*x* de 0 à 60"], retour: ["La courbe de ln et des droites", "*y* = *mx*, avec *m* > 0"] },
    fen: () => FEN(0, T.X_BRANCHE, -1, 7), xl: "*x*", yl: "*y*",
    courbes: [COURBE(LN, { dom: [0.05, Infinity] })],
    droites: T.DROITES.map((m) => ({ m, b: 0, lab: `*y* = ${fr(m, 1)}*x*`, lx: m === 0.5 ? 9 : 50, dy: m === 0.5 ? -40 : -14 })),
    pts: [{ x: T.X_CROISE, y: LN(T.X_CROISE), lab: `(${fr(T.X_CROISE, 1)} ; ${fr(LN(T.X_CROISE), 1)})`, bas: true }],
    fleches: [FLE(40, LN(40) + 1.0, 58, LN(40) + 1.0, "direction : l’axe des abscisses, noté (Ox)", { vis: "fl", lx: 0, ly: -16, ancre: "end", fin: true })],
  },
  xlnx: {
    tis: { t: ["En 0⁺", "*x* ln *x*"] },
    fen: () => FEN(-0.1, 1.5, -0.5, 0.7), xl: "*x*", yl: "*y*",
    courbes: [COURBE((x) => x * LN(x), { dom: [1e-6, Infinity] })],
    pts: [{ x: 0, y: 0, lab: "(0 ; 0)", creux: true }],
  },
  lnu1: { tis: { t: ["ln d’une fonction", "*f*(*x*) = ln(*x*^{2} + 1)"] }, fen: () => FEN(-4, 4, -1, 3), xl: "*x*", yl: "*y*", courbes: [COURBE(T.FN_U1)] },
  lnu2: {
    tis: { t: ["ln d’une fonction", "*f*(*x*) = ln(*x*^{2} − 4*x* + 5)"] },
    fen: () => FEN(-2, 6, -1, 3.2), xl: "*x*", yl: "*y*",
    courbes: [COURBE(T.FN_U2)],
    pts: [{ x: T.U2_MIN.x, y: T.U2_MIN.y, lab: `(${T.U2_MIN.x} ; ${ent(T.U2_MIN.y)})`, bas: true }],
  },
  lnu3: { tis: { t: ["ln d’une fonction", "*f*(*x*) = ln(3*x*)"] }, fen: () => FEN(-0.5, 5, -3, 3), xl: "*x*", yl: "*y*", courbes: [COURBE(T.FN_U3, { dom: [1e-6, Infinity] }), COURBE(LN, { dom: [1e-6, Infinity], vis: "cb2", cls: "k-a", w: 3 })], lab2: [["ln(3*x*)", 1, "k-ink", T.FN_U3, -62], ["ln *x*", 3, "k-a", LN, 44]] },
  lnsx: {
    tis: { t: ["Une étude complète", "*f*(*x*) = (ln *x*)/*x* sur ]0,+∞["] },
    fen: () => FEN(-0.5, 10, -3, 1), xl: "*x*", yl: "*y*",
    courbes: [COURBE(T.F_ET, { dom: [1e-6, Infinity] })],
    asys: [{ v: 0, lab: "*x* = 0", vis: "asy" }, { h: 0, lab: "*y* = 0", vis: "asy2", dy: 34 }],
    droites: [{ m: 0, b: T.K_ET, lab: `*y* = ${fr(T.K_ET, 2)}`, lx: 9.4, dy: -12 }],
    pts: T.SOLS_ET.map((x) => ({ x, y: T.K_ET, lab: fr(x, 2), dy: 66 })),
  },
  bac21: {
    tis: { q1: ["Bac 2021, session normale", "Problème, question 1"], q2a: ["Bac 2021, session normale", "Problème, question 2-a"], q2b: ["Bac 2021, session normale", "Problème, question 2-b"] },
    fen: () => FEN(-0.3, 5, -3, 7), xl: "*x*", yl: "*y*",
    courbes: [COURBE(T.F21, { dom: [0, Infinity] })],
    pts: [{ x: 0, y: 0, lab: "(0 ; 0)", bas: true }],
    fleches: [FLE(4.1, 3.2, 4.1, 5.6, "direction : l’axe des ordonnées", { vis: "fl", lx: -14, ly: 40, ancre: "end", fin: true })],
  },
  bac23: {
    tis: { q1b: ["Bac 2023, session normale", "Problème, question 1-b"], q1d: ["Bac 2023, session normale", "Problème, question 1-d"] },
    fen: () => FEN(-0.5, 10, -6, 6), xl: "*x*", yl: "*y*",
    courbes: [COURBE(T.F23, { dom: [1e-6, Infinity] })],
    asys: [{ v: 0, lab: "*x* = 0", vis: "asy" }],
    fleches: [FLE(6, T.F23(8) - 1.5, 9.4, T.F23(8) - 1.5, "direction : l’axe des abscisses", { vis: "fl", lx: 0, ly: 30, ancre: "end", fin: true })],
  },
  bac19: {
    tis: { q2d: ["Bac 2019, session normale", "Problème, première partie, question 2-d"] },
    fen: () => FEN(0, 60, 0, 66), xl: "*x*", yl: "*y*",
    courbes: [COURBE(T.F19, { dom: [1e-3, Infinity] })],
    droites: [{ m: 1, b: 0, lab: "(Δ) : *y* = *x*", lx: 56, dy: 110 }],
  },
  log2: {
    tis: { t: ["Le logarithme décimal", "log *x* = ln *x* / ln 10"] },
    fen: () => FEN(-0.5, 15, -1.5, 3.2), xl: "*x*", yl: "*y*",
    courbes: [COURBE(LN, { dom: [0.02, Infinity] }), COURBE(T.LOG, { dom: [0.02, Infinity], vis: "cb2", cls: "k-a", w: 3.4 })],
    lab2: [["ln", 9.5, "k-ink", LN, -20], ["log", 13, "k-a"]],
  },
  log1: {
    tis: { t: ["Le logarithme décimal", "la courbe de log"] },
    fen: () => FEN(-20, 400, -1, 7), xl: "*x*", yl: "*y*",
    courbes: [COURBE(T.LOG, { dom: [0.5, Infinity], cls: "k-a", w: 3.4 })],
    pts: [{ x: T.LOG_EQ.a, y: T.LOG_EQ.x, lab: `(${T.LOG_EQ.a} ; log ${T.LOG_EQ.a})`, bas: true }],
    lecPos: "br", lec: () => [`≈ ${fr(T.LOG_EQ.x, 2)}`],
  },
};

scene("etude", {
  p: { f: "ln", tt: "sf", cb: 0, cb2: 0, lo: T.LO_DEBUT, zm: 0, tan: 0, pt: 0, asy: 0, asy2: 0, ec: 0, sec: 0, h: 1, lect: 0, note: 0, fl: 0, fm: 0, dr: 0, rv: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    this.ax = E("g", {}, g);
    E("line", { x1: PL.x0, x2: PL.x1, y1: PL.y1, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
    E("line", { x1: PL.x0, x2: PL.x0, y1: PL.y0, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.xl = fx(this.ax, PL.x1, PL.y1 + 56, "", "t-lab s-dim", "end");
    this.yl = fx(this.ax, PL.x0 - 4, PL.y0 - 14, "", "t-lab s-dim", "start");
    this.gx = new Map(); this.gy = new Map();
    this.gr = E("g", {}, this.ax);
    this.cg = E("g", { "clip-path": "url(#lnf-clip)" }, g);
    this.z0x = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.45 }, this.cg);
    this.z0y = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.45 }, this.cg);
    this.cv = [0, 1].map(() => E("path", { class: "k-ink nofill", "stroke-width": 3, pathLength: 1000, "stroke-dasharray": "1000 1000", "stroke-linejoin": "round" }, this.cg));
    this.asys = [0, 1].map(() => E("line", { class: "k-ink", "stroke-dasharray": "9 7", "stroke-width": 2 }, this.cg));
    this.drs = [0, 1].map(() => E("line", { class: "k-dim", "stroke-dasharray": "9 7", "stroke-width": 2.4 }, this.cg));
    this.secL = E("line", { class: "k-a", "stroke-width": 3 }, this.cg);
    this.secB = E("circle", { r: 7, class: "s-a" }, this.cg);
    this.tans = [E("line", { class: "k-a", "stroke-width": 3.2 }, this.cg)];
    this.ecs = [0, 1, 2].map(() => E("line", { class: "k-a", "stroke-width": 5, "stroke-linecap": "round" }, this.cg));
    this.pts = [0, 1, 2].map(() => E("circle", { r: 7.5, class: "s-a" }, this.cg));
    this.fls = [0, 1].map(() => ({ l: E("line", { class: "k-a", "stroke-width": 3.4, "stroke-linecap": "round" }, this.cg), h1: E("line", { class: "k-a", "stroke-width": 3.4, "stroke-linecap": "round" }, this.cg), h2: E("line", { class: "k-a", "stroke-width": 3.4, "stroke-linecap": "round" }, this.cg) }));
    this.tPts = [0, 1, 2].map(() => fx(g, 0, 0, "", "t-lab2 s-ink lnf-halo", "start"));
    this.tTan = fx(g, 0, 0, "", "t-lab2 s-a lnf-halo", "start");
    this.tAsys = [0, 1].map(() => fx(g, 0, 0, "", "t-lab2 s-ink lnf-halo", "end"));
    this.tDrs = [0, 1].map(() => fx(g, 0, 0, "", "t-lab2 s-ink lnf-halo", "start"));
    this.tEcs = [0, 1, 2].map(() => fx(g, 0, 0, "", "t-lab s-a lnf-halo", "start"));
    this.tFls = [0, 1].map(() => fx(g, 0, 0, "", "t-lab2 s-a lnf-halo", "start"));
    this.tLect = [0, 1, 2, 3].map(() => fx(g, 0, 0, "", "t-lab2 s-ink lnf-halo", "start"));
    this.tNote = fx(g, PL.x1 - 18, PL.y1 - 18, "", "t-lab2 s-ink lnf-halo", "end");
    this.tSer = [0, 1].map((i) => fx(g, SER_X, PL.y0 + 34 + i * 34, "", i ? "t-lab s-dim lnf-halo" : "t-lab2 s-ink lnf-halo", "start"));
    this.tL2 = [0, 1].map(() => fx(g, 0, 0, "", "t-lab2 s-ink lnf-halo", "start"));
  },
  chemin(c, p, W, X, Y) {
    const dom = typeof c.dom === "function" ? c.dom(p) : c.dom;
    const a = Math.max(dom[0], W.x0), b = Math.min(dom[1], W.x1);
    if (!(b > a)) return "";
    const N = 300, ys = W.y1 - W.y0, lim = 0.5 * ys;   // juste hors cadre : plus loin, le tracé animé passerait son temps sous le repère
    let d = "", ouvert = false;
    for (let i = 0; i <= N; i++) {
      const t = i / N, x = a + (b - a) * t * t;   // plus serré près de l'extrémité gauche, où ln descend vite
      const y = c.fn(x);
      if (!Number.isFinite(y)) { ouvert = false; continue; }
      d += (ouvert ? "L" : "M") + X(x).toFixed(1) + " " + Y(Math.max(W.y0 - lim, Math.min(W.y1 + lim, y))).toFixed(1);
      ouvert = true;
    }
    return d;
  },
  tick(pool, v, a, s, vert, X, Y) {
    let e = pool.get(v);
    const txt = T.etiq(v, s);
    if (!e) {
      e = vert
        ? { l: E("line", { y1: 0, y2: 0, class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, txt, "t-tick s-dim", "end") }
        : { l: E("line", { y1: PL.y1, y2: PL.y1 + 6, class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, txt, "t-tick s-dim", "middle") };
      e.s = txt; pool.set(v, e);
    }
    if (vert) { const yy = fi(Y(v)); e.l.setAttribute("x1", PL.x0 - 6); e.l.setAttribute("x2", PL.x0); e.l.setAttribute("y1", yy); e.l.setAttribute("y2", yy); e.t.setAttribute("x", PL.x0 - 12); e.t.setAttribute("y", fi(Y(v) + 5)); }
    else { const xx = fi(X(v)); e.l.setAttribute("x1", xx); e.l.setAttribute("x2", xx); e.t.setAttribute("x", xx); e.t.setAttribute("y", PL.y1 + 28); }
    if (e.s !== txt) { e.s = txt; setFx(e.t, txt); }
    show(e.l, a); show(e.t, a);
  },
  render() {
    const p = this.p, f = LIST[p.f] || LIST.ln, W = f.fen(p);
    const X = (x) => PL.x0 + ((PL.x1 - PL.x0) * (x - W.x0)) / (W.x1 - W.x0);
    const Y = (y) => PL.y1 - ((PL.y1 - PL.y0) * (y - W.y0)) / (W.y1 - W.y0);
    const ti = (f.tis || {})[p.tt] || (f.tis ? Object.values(f.tis)[0] : ["", ""]);
    this.ti.set(ti[0], ti[1]);
    setFx(this.xl, f.xl); setFx(this.yl, f.yl);
    [[this.gx, T.graduations(W.x0, W.x1), false], [this.gy, T.graduations(W.y0, W.y1), true]].forEach(([pool, list, vert]) => {
      const vus = new Set();
      list.forEach(({ v, a, s }) => { vus.add(v); this.tick(pool, v, a, s, vert, X, Y); });
      pool.forEach((e, k) => { if (!vus.has(k)) { show(e.l, 0); show(e.t, 0); } });
      if (pool.size > 80) pool.forEach((e, k) => { if (!vus.has(k)) { e.l.remove(); e.t.remove(); pool.delete(k); } });
    });
    this.z0x.setAttribute("x1", PL.x0); this.z0x.setAttribute("x2", PL.x1); this.z0x.setAttribute("y1", fi(Y(0))); this.z0x.setAttribute("y2", fi(Y(0))); show(this.z0x, W.y0 < 0 && W.y1 > 0 ? 1 : 0);
    this.z0y.setAttribute("y1", PL.y0); this.z0y.setAttribute("y2", PL.y1); this.z0y.setAttribute("x1", fi(X(0))); this.z0y.setAttribute("x2", fi(X(0))); show(this.z0y, W.x0 < 0 && W.x1 > 0 ? 1 : 0);
    // courbes
    this.cv.forEach((el, i) => {
      const c = (f.courbes || [])[i];
      if (!c) { show(el, 0); return; }
      el.setAttribute("d", this.chemin(c, p, W, X, Y));
      el.setAttribute("class", `${c.cls} nofill`); el.setAttribute("stroke-width", c.w);
      const v = p[c.vis];
      el.setAttribute("pathLength", 1000); el.style.strokeDashoffset = 1000 * (1 - v); show(el, v > 0 ? 1 : 0);
    });
    // asymptotes
    this.asys.forEach((el, i) => {
      const A = (f.asys || [])[i], t = this.tAsys[i], v = A ? p[A.vis] : 0;
      if (!A || v <= 0) { show(el, 0); show(t, 0); return; }
      if (A.h != null) {
        el.setAttribute("x1", PL.x0); el.setAttribute("x2", PL.x1); el.setAttribute("y1", fi(Y(A.h))); el.setAttribute("y2", fi(Y(A.h)));
        t.setAttribute("x", PL.x1 - 14); t.setAttribute("y", fi(Y(A.h) + (A.dy != null ? A.dy : -12))); t.setAttribute("text-anchor", "end");
      } else {
        el.setAttribute("y1", PL.y0); el.setAttribute("y2", PL.y1); el.setAttribute("x1", fi(X(A.v))); el.setAttribute("x2", fi(X(A.v)));
        t.setAttribute("x", fi(X(A.v) + 12)); t.setAttribute("y", PL.y0 + 64); t.setAttribute("text-anchor", "start");
      }
      setFx(t, A.lab || ""); show(el, v); show(t, A.lab ? v : 0);
    });
    // droites (y = mx + b)
    this.drs.forEach((el, i) => {
      const D = (f.droites || [])[i], t = this.tDrs[i];
      if (!D || p.dr <= 0) { show(el, 0); show(t, 0); return; }
      el.setAttribute("x1", fi(X(W.x0))); el.setAttribute("y1", fi(Y(D.m * W.x0 + D.b))); el.setAttribute("x2", fi(X(W.x1))); el.setAttribute("y2", fi(Y(D.m * W.x1 + D.b)));
      const yl = D.m * D.lx + D.b;
      t.setAttribute("x", fi(X(D.lx))); t.setAttribute("y", fi(Math.max(PL.y0 + 30, Math.min(PL.y1 - 20, Y(yl) + D.dy)))); t.setAttribute("text-anchor", "end");
      setFx(t, D.lab); show(el, p.dr); show(t, p.dr);
    });
    // sécante mobile (taux d'accroissement de ln en 1)
    if (f.sec && p.sec > 0) {
      const a = f.sec.a, h = Math.max(0.001, p.h), y0 = f.sec.fn(a), y1 = f.sec.fn(a + h), m = (y1 - y0) / h;
      const xL = Math.max(W.x0, a - 1.2), xR = Math.min(W.x1, a + Math.max(1.3, h + 0.3));
      this.secL.setAttribute("x1", fi(X(xL))); this.secL.setAttribute("y1", fi(Y(y0 + m * (xL - a))));
      this.secL.setAttribute("x2", fi(X(xR))); this.secL.setAttribute("y2", fi(Y(y0 + m * (xR - a))));
      this.secB.setAttribute("cx", fi(X(a + h))); this.secB.setAttribute("cy", fi(Y(y1)));
      show(this.secL, p.sec); show(this.secB, p.sec);
    } else { show(this.secL, 0); show(this.secB, 0); }
    // tangente
    {
      const Tn = (f.tans || [])[0], t = this.tTan;
      if (!Tn || p.tan <= 0) { show(this.tans[0], 0); show(t, 0); }
      else {
        const d0 = Tn.dom === "fen" ? W.x0 : Tn.dom[0], d1 = Tn.dom === "fen" ? W.x1 : Tn.dom[1];
        this.tans[0].setAttribute("x1", fi(X(d0))); this.tans[0].setAttribute("y1", fi(Y(Tn.y0 + Tn.m * (d0 - Tn.x0))));
        this.tans[0].setAttribute("x2", fi(X(d1))); this.tans[0].setAttribute("y2", fi(Y(Tn.y0 + Tn.m * (d1 - Tn.x0))));
        const xm = Tn.lx(p), ym = Tn.y0 + Tn.m * (xm - Tn.x0);
        t.setAttribute("x", fi(Math.min(PL.x1 - 24, Math.max(PL.x0 + 24, X(xm) - 12)))); t.setAttribute("y", fi(Math.max(PL.y0 + 34, Math.min(PL.y1 - 24, Y(ym) + Tn.dy))));
        t.setAttribute("text-anchor", "end");
        setFx(t, Tn.lab); show(this.tans[0], p.tan); show(t, p.tan);
      }
    }
    // écarts verticaux
    this.ecs.forEach((el, i) => {
      const E0 = (f.ecarts || [])[i], t = this.tEcs[i];
      if (!E0 || p.ec <= 0) { show(el, 0); show(t, 0); return; }
      const xx = fi(X(E0.x));
      el.setAttribute("x1", xx); el.setAttribute("x2", xx); el.setAttribute("y1", fi(Y(E0.y1))); el.setAttribute("y2", fi(Y(E0.y2)));
      setFx(t, E0.lab); t.setAttribute("x", fi(X(E0.x) + 10)); t.setAttribute("y", fi(Math.max(PL.y0 + 24, Math.min(PL.y1 - 10, (Y(E0.y1) + Y(E0.y2)) / 2 + 6)))); t.setAttribute("text-anchor", "start");
      show(el, p.ec); show(t, p.ec);
    });
    // points marqués
    this.pts.forEach((el, i) => {
      const P = (f.pts || [])[i], t = this.tPts[i];
      if (!P || p.pt <= 0) { show(el, 0); show(t, 0); return; }
      const cx = X(P.x), cy = Y(P.y), right = cx < PL.x1 - 160;
      el.setAttribute("cx", fi(cx)); el.setAttribute("cy", fi(cy));
      // un point creux : la courbe tend vers lui sans le contenir
      el.setAttribute("class", P.creux ? "s-bg k-a" : "s-a"); el.setAttribute("stroke-width", P.creux ? 3.2 : 0);
      t.setAttribute("x", fi(cx + (right ? 14 : -14))); t.setAttribute("y", fi(P.dy != null ? cy + P.dy : P.bas ? cy + 36 : Math.max(PL.y0 + 30, cy - 12)));
      t.setAttribute("text-anchor", right ? "start" : "end");
      setFx(t, P.lab || ""); show(el, p.pt); show(t, P.lab ? p.pt : 0);
    });
    // flèches (directions, limites infinies)
    this.fls.forEach((o, i) => {
      const A = (f.fleches || [])[i], t = this.tFls[i], v = A ? p[A.vis] : 0;
      if (!A || v <= 0) { [o.l, o.h1, o.h2, t].forEach((e) => show(e, 0)); return; }
      const x1 = X(A.x1), y1 = Y(A.y1), x2 = X(A.x2), y2 = Y(A.y2), ang = Math.atan2(y2 - y1, x2 - x1), L = 16;
      o.l.setAttribute("x1", fi(x1)); o.l.setAttribute("y1", fi(y1)); o.l.setAttribute("x2", fi(x2)); o.l.setAttribute("y2", fi(y2));
      [[o.h1, 0.5], [o.h2, -0.5]].forEach(([h, s]) => { h.setAttribute("x1", fi(x2)); h.setAttribute("y1", fi(y2)); h.setAttribute("x2", fi(x2 - L * Math.cos(ang - s))); h.setAttribute("y2", fi(y2 - L * Math.sin(ang - s))); });
      const tx = A.fin ? x2 : x2 + A.lx, ty = (A.fin ? y2 : y2) + A.ly;
      t.setAttribute("x", fi(A.fin ? Math.min(PL.x1 - 14, x2) : tx)); t.setAttribute("y", fi(ty)); t.setAttribute("text-anchor", A.ancre);
      setFx(t, A.lab); [o.l, o.h1, o.h2, t].forEach((e) => show(e, v));
    });
    // deux étiquettes de courbes (ln, log)
    this.tL2.forEach((t, i) => {
      const L = (f.lab2 || [])[i];
      if (!L) { show(t, 0); return; }
      const fn = L[3] || (i === 0 ? LN : T.LOG), vis = i === 0 ? p.cb : p.cb2;
      t.setAttribute("x", fi(X(L[1]) + 8)); t.setAttribute("y", fi(Y(fn(L[1])) + (L[4] != null ? L[4] : -12))); setFx(t, L[0]);
      t.setAttribute("class", `t-lab2 ${L[2] === "k-a" ? "s-a" : "s-ink"} lnf-halo`); show(t, vis);
    });
    // lectures
    const lignes = f.lec ? f.lec(p) : [];
    const [lx, ly, la, sens] = POS[f.lecPos || "tl"];
    this.tLect.forEach((t, i) => {
      const k = sens > 0 ? i : lignes.length - 1 - i;
      setFx(t, lignes[i] || ""); t.setAttribute("x", lx); t.setAttribute("y", ly + (sens > 0 ? i : -k) * 32); t.setAttribute("text-anchor", la);
      show(t, lignes[i] ? p.lect : 0);
    });
    // la série de Mercator
    this.tSer.forEach((t, i) => { setFx(t, (f.serie || [])[i] || ""); show(t, (f.serie || [])[i] ? p.rv : 0); });
    setFx(this.tNote, f.note || ""); show(this.tNote, f.note ? p.note : 0);
  },
});
}
