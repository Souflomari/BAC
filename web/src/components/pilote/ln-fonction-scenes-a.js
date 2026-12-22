/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La fonction logarithme népérien : étude et limites », première partie : le rappel (`savoir`,
 * copie adaptée de celle de la leçon « fonction exponentielle ») et `course`, la courbe de ln vue de loin
 * (copie adaptée de la scène `course` de la leçon exponentielle, procédé du dézoom continu).
 *
 * `course` a deux modes, posés par `mode` :
 *  · `feuille` : l'énigme. Hauteur y fixe en cm (de 0 à 30, puis plus haut si la hauteur visée l'exige), distance x
 *    dézoomée en cm, m puis km ; la droite y = H en pointillés, le point de la courbe à cette hauteur, une colonne
 *    « hauteur : distance ». Une seule grandeur pilote la fenêtre : `h`.
 *  · `course` : y = x et y = ln x dans la même fenêtre, pilotée par `lx` = log10 x ; colonne ln x / x.
 * Les graduations paraissent en fondu selon la place qu'elles ont. Aucune couleur écrite en dur : les classes
 * de pilote.css seulement. Tous les nombres viennent de ln-fonction-outils.js.
 */
import * as T from "./ln-fonction-outils";

const { fr, ent, NB } = T;

export function scenesA(ctx, O) {
const { E, clamp, show, scene, defs } = ctx;
const { fx, setFx, titre } = O;

/* ---------- 0. ce qu'il faut savoir : la pente de ln ---------- */
scene("savoir", {
  p: { q: 0, qr: 0, r1: 0, r2: 0, r3: 0 },
  build(g) {
    this.ti = titre(g, "Ce qu’il faut savoir", "la courbe de ln");
    this.qg = E("g", {}, g);
    fx(this.qg, 600, 340, `pente de ln en *x* = ${fr(T.SAV.x, 1)} :`, "t-big2 s-ink", "end");
    this.qm = fx(this.qg, 624, 340, "?", "t-big2 s-ink");
    this.qa = fx(this.qg, 624, 340, ent(T.SAV.pente), "t-big2 s-a");
    const L = [["ln′(*x*) = 1/*x* : la pente en *x* vaut 1/*x*", "la dérivée de ln"],
      ["ln 1 = 0 et ln e = 1", "ln est strictement croissante sur ]0,+∞["],
      ["ln(*a*^{*n*}) = *n* ln *a*", "et ln(1/*a*) = −ln *a*"]];
    this.rs = L.map(([a, b], i) => { const rg = E("g", {}, g), y = 210 + i * 120; fx(rg, 500, y, a, "t-big2 s-ink", "middle"); fx(rg, 500, y + 38, b, "t-lab s-dim", "middle"); return rg; });
  },
  render() {
    const p = this.p;
    show(this.qg, p.q); show(this.qm, 1 - p.qr); show(this.qa, p.qr);
    this.qg.setAttribute("transform", `translate(0 ${(clamp(p.r1, 0, 1) * 250).toFixed(1)})`);
    [p.r1, p.r2, p.r3].forEach((v, i) => show(this.rs[i], v));
  },
});

/* ---------- la scène `course` ---------- */
const X0 = 150, Y0 = 585, W = 510, H = 440;       // le coin bas-gauche du repère, sa largeur, sa hauteur
const PX = 706;                                   // la colonne de droite
const f1 = (v) => v.toFixed(1);
E("rect", { x: X0, y: Y0 - H - 14, width: W + 14, height: H + 14 + 22 }, E("clipPath", { id: "lnf-course-clip" }, defs));
// une puissance de dix lisible : 10^{5}, 2 × 10^{6}
const puis = (v) => { const e = Math.floor(Math.log10(v) + 1e-9), m = Math.round(v / 10 ** e); return m === 1 ? `10^{${e}}` : `${m} × 10^{${e}}`; };

scene("course", {
  p: { mode: "feuille", h: 0, pt: 0, lect: 0, lx: T.LX_DEBUT, col: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    E("line", { x1: X0, y1: Y0, x2: X0 + W + 14, y2: Y0, class: "k-dim", "stroke-width": 2 }, g);
    E("line", { x1: X0, y1: Y0 - H - 14, x2: X0, y2: Y0, class: "k-dim", "stroke-width": 2 }, g);
    this.xl = fx(g, X0 + W, Y0 + 56, "", "t-lab s-dim", "end");
    this.yl = fx(g, X0 + 8, Y0 - H - 24, "", "t-lab s-dim", "start");
    this.gx = new Map(); this.gy = new Map();
    this.gr = E("g", {}, g);
    this.cg = E("g", { "clip-path": "url(#lnf-course-clip)" }, g);
    this.cLin = E("path", { class: "k-ink nofill", "stroke-width": 3.5 }, this.cg);
    this.cLn = E("path", { class: "k-a nofill", "stroke-width": 4 }, this.cg);
    this.cible = E("line", { class: "k-ink", "stroke-width": 2.2, "stroke-dasharray": "3 8", "stroke-linecap": "round" }, this.cg);
    this.gap = E("line", { class: "k-dim", "stroke-width": 2, "stroke-dasharray": "5 5" }, this.cg);
    this.dLin = E("circle", { r: 6, class: "s-ink" }, this.cg);
    this.dLn = E("circle", { r: 8, class: "s-a" }, this.cg);
    this.fp = T.FEUILLE_PTS.map(() => E("circle", { r: 6, class: "s-ink" }, this.cg));
    this.fpl = T.FEUILLE_PTS.map((q, i) => fx(g, 0, 0, i === 0 ? "(1 ; 0)" : i === 1 ? "(e ; 1)" : `(10 ; ${fr(T.LN_10, 1)})`, "t-lab s-ink lnf-halo", "start"));
    this.lC = fx(g, X0 + 22, Y0 - H + 14, "*y* = ln *x*", "t-lab2 s-a lnf-halo");
    this.lD = fx(g, X0 + 22, Y0 - H + 46, "*y* = *x*", "t-lab2 s-ink lnf-halo");
    this.lH = fx(g, X0 + 18, 0, "", "t-lab2 s-ink lnf-halo", "start");
    // la colonne de droite
    this.vx = fx(g, PX, 175, "", "t-lab2 s-ink");
    this.ve = fx(g, PX, 213, "", "t-lab2 s-a");
    this.sep = E("line", { x1: PX, x2: PX + 250, y1: 235, y2: 235, class: "k-dim", "stroke-width": 1.5 }, g);
    this.cap = fx(g, PX, 272, "ln *x* / *x*", "t-lab s-dim");
    this.vq = fx(g, PX, 312, "", "t-cle s-ink");
    this.cell = E("rect", { x: PX, y: 330, width: 250, height: 16, class: "cell" }, g);
    this.jau = E("rect", { x: PX, y: 330, height: 16, class: "s-a" }, g);
    this.rowsC = T.COURSE_ROWS.map((x, i) => ({ x, t: fx(g, PX, 380 + i * 40, `*x* = ${T.XL(x)} : ${T.fRatio(T.ratioLn(x))}`, "t-lab s-ink") }));
    this.rowsF = [...T.H_CRANS, T.H_DOUBLE].map((h, i) => ({ h, t: fx(g, PX, 215 + i * 44, `${h}${NB}cm : ${T.lenTxt(T.distCm(h))}`, "t-lab s-ink") }));
    this.capF = fx(g, PX, 165, "hauteur : distance", "t-lab s-dim");
  },
  tick(pool, v, a, s, vert, X, Y, txt) {
    let e = pool.get(v);
    if (!e) {
      e = vert
        ? { l: E("line", { class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, txt, "t-tick s-dim", "end") }
        : { l: E("line", { y1: Y0, y2: Y0 + 7, class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, txt, "t-tick s-dim", "middle") };
      e.s = txt; pool.set(v, e);
    }
    if (vert) { const yy = f1(Y(v)); e.l.setAttribute("x1", X0 - 7); e.l.setAttribute("x2", X0); e.l.setAttribute("y1", yy); e.l.setAttribute("y2", yy); e.t.setAttribute("x", X0 - 12); e.t.setAttribute("y", f1(Y(v) + 5)); }
    else { const xx = f1(X(v)); e.l.setAttribute("x1", xx); e.l.setAttribute("x2", xx); e.t.setAttribute("x", xx); e.t.setAttribute("y", Y0 + 28); }
    if (e.s !== txt) { e.s = txt; setFx(e.t, txt); }
    show(e.l, a); show(e.t, a);
  },
  ticks(pool, lo, hi, vert, X, Y, txtOf, nmin, nmax) {
    const vus = new Set();
    T.graduations(lo, hi, nmin, nmax).forEach(({ v, a, s }) => { vus.add(v); this.tick(pool, v, a, s, vert, X, Y, txtOf(v, s)); });
    pool.forEach((e, k) => { if (!vus.has(k)) { show(e.l, 0); show(e.t, 0); } });
    if (pool.size > 60) pool.forEach((e, k) => { if (!vus.has(k)) { e.l.remove(); e.t.remove(); pool.delete(k); } });
  },
  render() {
    const p = this.p, feuille = p.mode === "feuille";
    let xMax, yMax, X, Y;
    if (feuille) {
      const h = p.h;
      xMax = T.xMaxFeuille(h); yMax = Math.max(30, 1.15 * h);
      // l'unité de l'axe : cm, m ou km selon la fenêtre
      const uni = xMax < 1000 ? 1 : xMax < 1e5 ? 100 : 1e5, un = uni === 1 ? "cm" : uni === 100 ? "m" : "km";
      X = (v) => X0 + (W * v) / xMax; Y = (v) => Y0 - (H * v) / yMax;
      this.ti.set("Une feuille", "unité : 1 cm");
      setFx(this.xl, `distance *x* (${un})`); setFx(this.yl, "hauteur *H* (cm)");
      this.ticks(this.gx, 0, xMax / uni, false, (v) => X(v * uni), Y, (v, s) => (v >= 1e6 ? puis(v) : T.etiq(v, s)), 1.5, 3.6);
      this.ticks(this.gy, 0, yMax, true, X, Y, (v, s) => T.etiq(v, s));
      // la courbe de ln, de 0,6 au bord : pas géométrique, pour garder la forme près de l'origine
      let d = ""; const N = 220, a = 0.6;
      for (let i = 0; i <= N; i++) { const x = a * (xMax / a) ** (i / N), y = Math.max(-1.4, Math.min(yMax * 1.05, Math.log(x))); d += (i ? "L" : "M") + f1(X(x)) + " " + f1(Y(y)); }
      this.cLn.setAttribute("d", d); show(this.cLn, 1);
      show(this.cLin, 0); show(this.dLin, 0); show(this.lD, 0);
      // la droite y = H : 25 cm tant qu'aucune hauteur n'est choisie
      const yh = h > 0 ? h : T.H_PARI;
      this.cible.setAttribute("x1", X0); this.cible.setAttribute("x2", X0 + W + 14); this.cible.setAttribute("y1", f1(Y(yh))); this.cible.setAttribute("y2", f1(Y(yh))); show(this.cible, 1);
      setFx(this.lH, `${fr(yh, 0)}${NB}cm`); this.lH.setAttribute("y", f1(Y(yh) - 10)); show(this.lH, 1);
      // les trois points de départ, tant que la fenêtre est celle de la feuille
      const vis = clamp((60 - xMax) / 40, 0, 1);
      this.fp.forEach((c, i) => { const q = T.FEUILLE_PTS[i]; c.setAttribute("cx", f1(X(q.x))); c.setAttribute("cy", f1(Y(q.y))); show(c, vis); const t = this.fpl[i]; t.setAttribute("x", f1(X(q.x) + 12)); t.setAttribute("y", f1(Y(q.y) + (i === 0 ? 30 : -14))); show(t, vis); });
      // le point à la hauteur H
      const ph = h > 0 ? p.pt : 0;
      this.dLn.setAttribute("cx", f1(X(T.distCm(h || 1)))); this.dLn.setAttribute("cy", f1(Y(h))); show(this.dLn, ph);
      this.gap.setAttribute("x1", f1(X(T.distCm(h || 1)))); this.gap.setAttribute("x2", f1(X(T.distCm(h || 1)))); this.gap.setAttribute("y1", f1(Y(0))); this.gap.setAttribute("y2", f1(Y(h))); show(this.gap, ph);
      show(this.lC, 1);
      // la colonne : les hauteurs déjà visées
      this.rowsF.forEach((r) => show(r.t, clamp((h - r.h + 0.5) / 0.5, 0, 1) * p.lect));
      show(this.capF, p.lect);
      [this.vx, this.ve, this.vq, this.cap, this.sep, this.cell, this.jau].forEach((e) => show(e, 0));
      this.rowsC.forEach((r) => show(r.t, 0));
    } else {
      const x = 10 ** p.lx, ln = Math.log(x);
      xMax = Math.max(3.3, x * 1.1); yMax = xMax;
      X = (v) => X0 + (W * v) / xMax; Y = (v) => Y0 - (H * v) / yMax;
      this.ti.set("ln *x* et *x*, dans la même fenêtre", x < 500 ? `la fenêtre va de 0 à ${fr(xMax, xMax < 10 ? 1 : 0)}` : "ln *x* se colle à l’axe");
      setFx(this.xl, "*x*"); setFx(this.yl, "");
      const nb = (v, s) => (v >= 1e5 ? puis(v) : T.etiq(v, s));
      this.ticks(this.gx, 0, xMax, false, X, Y, nb, 1.5, 3.6);
      this.ticks(this.gy, 0, yMax, true, X, Y, nb);
      let d = ""; const N = 200, a = 1;
      for (let i = 0; i <= N; i++) { const xx = a * (xMax / a) ** (i / N); d += (i ? "L" : "M") + f1(X(xx)) + " " + f1(Y(Math.log(xx))); }
      this.cLn.setAttribute("d", d); show(this.cLn, 1);
      this.cLin.setAttribute("d", `M${f1(X(0))} ${f1(Y(0))}L${f1(X(xMax))} ${f1(Y(xMax))}`); show(this.cLin, 1);
      show(this.cible, 0); show(this.lH, 0);
      this.gap.setAttribute("x1", f1(X(x))); this.gap.setAttribute("x2", f1(X(x))); this.gap.setAttribute("y1", f1(Y(ln))); this.gap.setAttribute("y2", f1(Y(x))); show(this.gap, 1);
      this.dLin.setAttribute("cx", f1(X(x))); this.dLin.setAttribute("cy", f1(Y(x))); show(this.dLin, 1);
      this.dLn.setAttribute("cx", f1(X(x))); this.dLn.setAttribute("cy", f1(Y(ln))); show(this.dLn, 1);
      show(this.lC, 1); show(this.lD, 1);
      this.fp.forEach((c) => show(c, 0)); this.fpl.forEach((t) => show(t, 0));
      // la colonne de droite : n'est écrite qu'après le pari
      const c = p.col;
      setFx(this.vx, `*x* = ${T.xCol(x)}`);
      setFx(this.ve, `ln *x* = ${fr(ln, ln < 10 ? 2 : 1)}`);
      setFx(this.vq, T.fRatio(T.ratioLn(x)));
      // la jauge suit le rapport ln x / x lui-même (échelle logarithmique) : pleine à 0,37, vide à 1,4 × 10^{−5}
      this.jau.setAttribute("width", f1(250 * (1 - clamp(Math.log10(T.ratioLn(x) / T.ratioLn(3)) / Math.log10(T.ratioLn(1e6) / T.ratioLn(3)), 0, 1))));
      [this.vx, this.ve, this.vq, this.cap, this.sep, this.cell, this.jau].forEach((e) => show(e, c));
      this.rowsC.forEach((r) => show(r.t, clamp((p.lx - Math.log10(r.x) + 0.04) / 0.04, 0, 1) * c));
      this.rowsF.forEach((r) => show(r.t, 0)); show(this.capF, 0);
    }
  },
});
}
