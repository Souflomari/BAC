/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les limites », première partie : le rappel (`savoir`, copie de celle de la leçon
 * exponentielle) et la figure-clé `lim`, un repère, une courbe tirée d'une liste fermée, et ce qui se
 * passe PRÈS d'un point ou LOIN : des points qui glissent vers a, leurs lectures, un trou (cercle vide),
 * un point isolé, une asymptote en pointillés, une fenêtre qui s'élargit sans coupure.
 *
 * `lim` est une copie adaptée de `expo` (repère, courbes de la liste `FCN`, point et pointillés, droite
 * horizontale, cercle vide) et de `course` (fenêtre pilotée par une seule grandeur, graduations qui
 * paraissent et disparaissent en fondu selon la place qu'elles ont). Aucune couleur écrite en dur : les
 * classes de pilote.css seulement. Tous les nombres viennent de limites-outils.js.
 */
import { fr, ent, FN, FIG, CUVE, SEL, C, s1d, S1, P3, TROU, ZZ, CONJ, Q0, BAC_LIM, QUOT, COMP, LECT, lecC, ECART, T_ECART, T_PARI, NICE, sig3, fmt, TN } from "./limites-outils";

export function scenesA(ctx, O) {
const { E, clamp, show, scene, defs } = ctx;
const { fx, setFx, titre } = O;

/* ---------- 1. ce qu'il faut savoir : les limites de référence ---------- */
scene("savoir", {
  p: { q: 0, qr: 0, r1: 0, r2: 0, r3: 0 },
  build(g) {
    this.ti = titre(g, "Ce qu’il faut savoir", "les limites de référence");
    this.qg = E("g", {}, g);
    fx(this.qg, 500, 330, "lim_{*x*→0⁺} 1/*x* =", "t-big2 s-ink", "end");
    this.qm = fx(this.qg, 520, 330, "?", "t-big2 s-ink");
    this.qa = fx(this.qg, 520, 330, "+∞", "t-big2 s-a");
    const L = [["lim_{*x*→±∞} 1/*x*^{*n*} = 0", "pour un entier *n* ≥ 1"],
      ["lim_{*x*→+∞} *x*^{*n*} = +∞", "et en −∞ : +∞ si *n* est pair, −∞ si *n* est impair"],
      ["lim_{*x*→0⁺} 1/*x* = +∞ ; lim_{*x*→0⁻} 1/*x* = −∞", "lim_{*x*→+∞} √*x* = +∞", true]];
    // la dernière ligne porte un indice : elle prend la taille des autres formules, pas celle d'une légende
    this.rs = L.map(([a, b, grand], i) => { const rg = E("g", {}, g), y = 250 + i * 120 - (grand ? 20 : 0); fx(rg, 500, y, a, "t-big2 s-ink", "middle"); fx(rg, 500, y + (grand ? 54 : 38), b, grand ? "t-big2 s-ink" : "t-lab s-dim", "middle"); return rg; });
  },
  render() {
    const p = this.p;
    show(this.qg, p.q); show(this.qm, 1 - p.qr); show(this.qa, p.qr);
    this.qg.setAttribute("transform", `translate(0 ${(-p.r1 * 150).toFixed(1)})`);
    [p.r1, p.r2, p.r3].forEach((v, i) => show(this.rs[i], v));
  },
});

/* ---------- la figure-clé : la courbe et le point qui s'approche ---------- */
const PL = { x0: 190, x1: 930, y0: 150, y1: 570 };           // le cadre du repère, en unités de la toile
E("rect", { x: PL.x0, y: PL.y0, width: PL.x1 - PL.x0, height: PL.y1 - PL.y0 }, E("clipPath", { id: "lim-clip" }, defs));
const BIG = 1e9;

// les graduations : un pas parmi 1, 2, 5 × 10^k, qui paraît en fondu quand il a de la place (4 à 8 graduations)
const PAS = []; for (let e = -6; e <= 8; e++) NICE.forEach((m) => PAS.push(+(m * 10 ** e).toPrecision(6)));
function graduations(lo, hi) {
  const span = hi - lo, out = new Map();
  for (const s of PAS) {
    const n = span / s, a = clamp((n - 3) / 0.6, 0, 1) * clamp((9 - n) / 1.5, 0, 1);
    if (a < 0.03) continue;
    for (let k = Math.ceil(lo / s - 1e-9), k1 = Math.floor(hi / s + 1e-9); k <= k1; k++) {
      const v = +(k * s).toPrecision(10), o = out.get(v);
      if (!o || o.a < a) out.set(v, { v, a, s });
    }
  }
  return [...out.values()];
}
/** « 5·10^{5} » à partir de 100 000, sinon le nombre à la française */
const TEL = typeof matchMedia === "function" ? matchMedia("(max-width: 639px)") : { matches: false };
const SUP = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
function etiq(v, s, puis) {
  if (v === 0) return "0";
  const av = Math.abs(v);
  if (puis && av >= 1e5) {
    const e = Math.floor(Math.log10(av) + 1e-9), m = av / 10 ** e, ms = Math.abs(m - Math.round(m)) < 1e-9 ? String(Math.round(m)) : fr(m, 1);
    // au téléphone, l'exposant en indice du moteur ne ferait que quelques pixels : exposant d'écriture, à la taille du chiffre
    if (TEL.matches) return (v < 0 ? "−" : "") + (ms === "1" ? "10" : `${ms}·10`) + String(e).replace(/\d/g, (c) => SUP[c]);
    return (v < 0 ? "−" : "") + (ms === "1" ? `10^{${e}}` : `${ms}·10^{${e}}`);
  }
  return fr(v, Math.max(0, -Math.floor(Math.log10(s) + 1e-9)));
}

/* la liste fermée des fonctions : titres, courbes, repères et étiquettes. Les fenêtres sont dans FIG (outils). */
const POS = { tl: [PL.x0 + 18, PL.y0 + 30, "start"], tr: [PL.x1 - 18, PL.y0 + 30, "end"], bl: [PL.x0 + 18, PL.y1 - 16, "start"], br: [PL.x1 - 18, PL.y1 - 16, "end"] };
const COURBE = (fn, o = {}) => ({ fn, dom: [-Infinity, Infinity], vis: "cb", cls: "k-ink", w: 3, ...o });
const LIST = {
  cuve: { titre: "La cuve", sous: "situation modèle", xl: "*t* (min)", yl: "*C* (g/L)",
    courbes: [COURBE(C, { dom: [0, Infinity] })], lec: lecC, lecPos: "tl",
    asy: { h: CUVE.conc, tag: `${CUVE.conc} g/L`, long: `asymptote horizontale *y* = ${CUVE.conc}` },
    eq: `*C*(*t*) = ${SEL}*t* / (${CUVE.v0} + ${CUVE.debit}*t*)`, eqPos: "br",
    ecart: { x: T_ECART, lab: `${CUVE.conc} − *C*(*t*)` },
    cur: (t) => [lecC(t), `il manque ${sig3(ECART(t))} g/L pour ${CUVE.conc}`] },
  inv2: { titre: "Diviser par presque 0", sous: "f(*x*) = (*x* + 1)/(*x* − 2)", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.inv2, { poles: [2] })], lec: (x) => `f(${fr(x, 2)}) = ${ent(FN.inv2(x))}`, lecPos: "tr",
    asy: { v: 2, tag: "", long: "asymptote verticale *x* = 2", cote: -1 } },
  fi1: { titre: "Une différence d’infinis", sous: "f(*x*) = *x*^{2} − *x*", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.fi1)], lec: (x) => `f(${ent(x)}) = ${ent(FN.fi1(x))}`, lecPos: "tl" },
  fi12: { titre: "Une différence d’infinis", sous: "trois fonctions, une même forme", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.fi1, { lab: { at: 0.8, txt: "*x*^{2} − *x*", tag: "+∞ − ∞", dy: -46 } }),
      COURBE(FN.fi2, { vis: "multi", lab: { at: 0.8, txt: "*x* − *x*^{2}", tag: "+∞ − ∞", dy: 30 } })],
    encart: true, lec: null },
  dom: { titre: "Le terme qui l’emporte", sous: "f(*x*) = −2*x*^{3} − 4*x*^{2} + 1, en −∞", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.dom)], lec: null },
  quot: { titre: "Un quotient d’infinis", sous: "f(*x*) = (12*x*^{2} − *x*) / (4*x*^{2} + 5), en +∞", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.quot)], lec: null, asy: { h: QUOT.lim, tag: "", long: `asymptote horizontale *y* = ${ent(QUOT.lim)}` } },
  rap: { titre: "Un rappel", sous: "f(*x*) = (10*x* + 7) / (2*x*^{2} − 3), en +∞", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.rap, { dom: [2, Infinity] })], lec: null },
  trou: { titre: "f(2) n’existe pas", sous: "f(*x*) = (*x*^{2} + *x* − 6) / (*x* − 2)", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.trou)], lec: (x) => `f(${fr(x, 2)}) = ${fr(FN.trou(x), 2)}`, lecPos: "tr",
    hole: { x: TROU.a, y: TROU.lim, lab: "f(2) n’existe pas : un trou" }, eq: "f(*x*) = *x* + 3 pour *x* ≠ 2", eqPos: "br", lecSansEq: true },
  zz: { titre: "Un autre 0/0", sous: "g(*x*) = (*x*^{2} − 5*x* + 6) / (*x*^{2} − 4)", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.zz, { poles: [-ZZ.a] })], lec: null, hole: { x: ZZ.a, y: ZZ.lim, lab: "" } },
  conj: { titre: "Une racine carrée", sous: "k(*x*) = (√*x* − 2) / (*x* − 4)", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.conj, { dom: [0, Infinity] })], lec: null, hole: { x: CONJ.a, y: CONJ.lim, lab: "" } },
  enc: { titre: "Coincée", sous: "f est inconnue", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.encBas, { vis: "bd", w: 2.5, dash: "9 7", dom: [1, Infinity] }), COURBE(FN.encHaut, { vis: "bd", w: 2.5, dash: "9 7", dom: [1, Infinity] }), COURBE(FN.enc, { cls: "k-a", dom: [1, Infinity] })],
    bande: [FN.encBas, FN.encHaut], lec: null },
  comp: { titre: "Une limite dans une limite", sous: "f(*x*) = √((9*x* + 1) / (*x* + 2)), en +∞", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.comp, { dom: [0, Infinity] })], lec: null, asy: { h: COMP.lim, tag: "", long: `asymptote horizontale *y* = ${ent(COMP.lim)}` } },
  p3: { titre: "Une fonction définie en 3", sous: "p(*x*) = (*x*^{2} − 2*x* − 3) / (*x* − 3) si *x* ≠ 3", sous2: "p(3) = 1", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.p3)], lec: null, hole: { x: P3.a, y: P3.lim, ll: `limite : ${ent(P3.lim)}` },
    pt: { x: P3.a, y: P3.val, vis: "pt", lab: "", ll: `valeur : ${ent(P3.val)}` } },
  s1: { titre: "Deux formules, un point", sous: "s(*x*) = 2*x* + 5 si *x* < 1", sous2: "s(*x*) = *x*^{2} + *a* si *x* ≥ 1", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.s1g, { dom: [-Infinity, S1.x0] }), COURBE((x, p) => s1d(x, p.a), { dom: [S1.x0, Infinity], vis: "rp", cls: "k-a" })],
    lec: null, hole: { x: S1.x0, y: S1.lim, lab: "", base: 1 }, pt: { x: S1.x0, y: (p) => s1d(S1.x0, p.a), vis: "rp", lab: "" } },
  q0: { titre: "Continue à droite", sous: "q(*x*) = (*x*^{2} + 3*x*) / (2*x*) si *x* > 0", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.q0, { dom: [0, Infinity] })], lec: null, pt: { x: Q0.a, y: Q0.lim, vis: "pt", lab: "" } },
  bac21c: { titre: "Bac 2021, session normale", sous: "Exercice 1, question 1-c", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.bac21c)], lec: null, hole: { x: 0, y: BAC_LIM, lab: "" } },
  bac20: { titre: "Bac 2020, session normale", sous: "Exercice 3, question 1-d", xl: "*x*", yl: "*y*",
    courbes: [COURBE(() => 0, { vis: "bd", w: 2.5, dash: "9 7", dom: [1, Infinity] }), COURBE(FN.bac20h, { vis: "bd", w: 2.5, dash: "9 7", dom: [1, Infinity] }), COURBE(FN.bac20, { cls: "k-a", dom: [1, Infinity] })],
    bande: [() => 0, FN.bac20h], lec: null, eq: "entre *y* = 0 et *y* = 8/√*x*", eqPos: "tr" },
  bac21h: { titre: "Bac 2021, session normale", sous: "Problème, question 8-a", xl: "*x*", yl: "*y*",
    courbes: [COURBE(FN.bac21g, { dom: [-Infinity, 0] }), COURBE(FN.bac21d, { dom: [0, Infinity] })],
    lec: null, pt: { x: 0, y: 0, vis: "pt", lab: "h(0) = 0" } },
};
// la fenêtre de chaque fonction doit exister (outils) : la liste ne se contredit pas
Object.keys(LIST).forEach((k) => { if (!FIG[k]) throw new Error("lim : pas de fenêtre pour " + k); });

/** l'encart de `trois` : √(x² + 4x) − x, gradué de 0 à 3, avec la droite y = 2 */
const EB = { x0: 236, x1: 490, y0: 196, y1: 300, xmax: 1000, ymax: 2.6 };

scene("lim", {
  p: { f: "cuve", dz: 45, yz: 60, cb: 0, bd: 0, rp: 0, multi: 0, a: 0, gry: 1, np: 0, x1: 1, x2: 3, x3: 5, lect: 0, cur: 0, tt: 10, trou: 0, pt: 0, asy: 0, asyL: 0, ecart: 0, eq: 0, ll: 0, vers: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    this.ti2 = fx(g, 500, 118, "", "t-sous", "middle");
    // le repère
    this.ax = E("g", {}, g);
    this.axB = E("line", { x1: PL.x0, x2: PL.x1, y1: PL.y1, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.axL = E("line", { x1: PL.x0, x2: PL.x0, y1: PL.y0, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.xl = fx(this.ax, PL.x1, PL.y1 + 56, "", "t-lab s-dim", "end");
    this.yl = fx(this.ax, PL.x0 - 4, PL.y0 - 14, "", "t-lab s-dim", "start");
    this.gx = new Map(); this.gy = new Map();
    this.gr = E("g", {}, this.ax);
    this.cg = E("g", { "clip-path": "url(#lim-clip)" }, g);
    this.z0x = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.5 }, this.cg);
    this.z0y = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.5 }, this.cg);
    // l'aplat entre deux bornes, puis les courbes (trois emplacements)
    this.band = E("path", { class: "s-a lim-zone", stroke: "none" }, this.cg);
    this.cv = [0, 1, 2].map(() => E("path", { class: "k-ink nofill", "stroke-width": 3, pathLength: 1000, "stroke-dasharray": "1000 1000", "stroke-linejoin": "round" }, this.cg));
    // l'asymptote, la lecture « écart », le curseur
    this.asyL = E("line", { class: "k-ink", "stroke-dasharray": "9 7", "stroke-width": 2 }, this.cg);
    this.ecL = E("line", { class: "k-a", "stroke-width": 6, "stroke-linecap": "round" }, this.cg);
    // trois points avec leurs pointillés
    this.dots = [0, 1, 2, 3].map(() => {
      const gg = E("g", {}, this.cg);
      const h = E("line", { class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 1.6 }, gg), v = E("line", { class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 1.6 }, gg);
      const d = E("circle", { r: 8, class: "s-a" }, gg);
      return { gg, h, v, d };
    });
    this.hole = E("circle", { r: 9, class: "s-bg k-a", "stroke-width": 4 }, this.cg);
    this.isol = E("circle", { r: 8, class: "s-a" }, this.cg);
    // « x tend vers 0 » avant toute courbe : un repère vide ne disait rien (bac 2021 N, 1-c)
    this.vers = E("g", {}, this.cg);
    this.versF = [0, 1].map(() => E("path", { class: "k-a nofill", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, this.vers));
    this.versT = fx(this.vers, 0, 0, "*x* tend vers 0 : et la fraction ?", "t-lab2 s-ink lim-halo", "middle");
    // les textes
    this.tAsy = fx(g, 0, 0, "", "t-lab2 s-ink lim-halo", "end");
    this.tEc = fx(g, 0, 0, "", "t-lab2 s-ink lim-halo", "start");
    this.tHole = fx(g, 0, 0, "", "t-lab2 s-ink lim-halo", "start");
    this.tPt = fx(g, 0, 0, "", "t-lab2 s-ink lim-halo", "start");
    this.tEq = fx(g, 0, 0, "", "t-lab2 s-ink lim-halo", "end");
    this.tLect = [0, 1, 2].map(() => fx(g, 0, 0, "", "t-lab2 s-ink lim-halo", "start"));
    this.tCv = [0, 1].map(() => ({ l: fx(g, 0, 0, "", "t-lab2 s-ink lim-halo", "end"), t: fx(g, 0, 0, "", "t-lab s-dim lim-halo", "end") }));
    // l'encart de `trois`
    this.en = E("g", {}, g);
    E("rect", { x: EB.x0, y: EB.y0, width: EB.x1 - EB.x0, height: EB.y1 - EB.y0, class: "s-bg k-dim", "stroke-width": 1.6 }, this.en);
    const ex = (x) => EB.x0 + (EB.x1 - EB.x0) * x / EB.xmax, ey = (y) => EB.y1 - (EB.y1 - EB.y0) * y / EB.ymax;
    this.ex = ex; this.ey = ey;
    [0, 1, 2].forEach((v) => { E("line", { x1: EB.x0 - 5, x2: EB.x0, y1: ey(v), y2: ey(v), class: "k-dim" }, this.en); fx(this.en, EB.x0 - 9, ey(v) + 5, String(v), "t-tick s-dim", "end"); });
    fx(this.en, EB.x0, EB.y1 + 22, "0", "t-tick s-dim", "middle"); fx(this.en, EB.x1, EB.y1 + 22, ent(EB.xmax), "t-tick s-dim", "middle");
    let d = ""; for (let i = 0; i <= 120; i++) { const x = (EB.xmax * i) / 120; d += (i ? "L" : "M") + ex(x).toFixed(1) + " " + ey(FN.fi3(x)).toFixed(1); }
    this.enC = E("path", { d, class: "k-ink nofill", "stroke-width": 3 }, this.en);
    E("line", { x1: EB.x0, x2: EB.x1, y1: ey(2), y2: ey(2), class: "k-ink", "stroke-dasharray": "9 7", "stroke-width": 2 }, this.en);
    fx(this.en, EB.x1 + 10, ey(2) + 6, "*y* = 2", "t-lab s-dim", "start");
    fx(this.en, EB.x0, EB.y0 - 46, "*u*(*x*) = √(*x*^{2} + 4*x*) − *x*", "t-lab2 s-ink lim-halo");
    fx(this.en, EB.x0, EB.y0 - 20, "forme « +∞ − ∞ »", "t-lab s-dim lim-halo");
    this.enL = LECT.fi3.map((s, i) => fx(this.en, EB.x1 - 10, EB.y1 - 34 + i * 24, s, "t-lab s-ink", "end"));
  },
  /** le chemin de la courbe c dans la fenêtre W : une ligne par morceau, jamais à travers un pôle */
  chemin(c, W, X, Y, p) {
    const a = Math.max(c.dom[0], W.x0), b = Math.min(c.dom[1], W.x1);
    if (!(b > a)) return "";
    const N = 240, xs = [];
    for (let i = 0; i <= N; i++) xs.push(a + ((b - a) * i) / N);
    const poles = (c.poles || []).filter((q) => q > a && q < b);
    poles.forEach((q) => { for (let k = 1; k <= 26; k++) { const dd = 0.5 ** k * Math.min(q - a, b - q); xs.push(q - dd, q + dd); } });
    xs.sort((u, v) => u - v);
    const ys = W.y1 - W.y0, lim = 40 * ys;
    let d = "", cote = -1, ouvert = false;
    for (const x of xs) {
      const y = c.fn(x, p);
      if (!Number.isFinite(y)) { ouvert = false; continue; }
      const k = poles.filter((q) => q <= x).length;
      const yc = Math.max(W.y0 - lim, Math.min(W.y1 + lim, y));
      d += (ouvert && k === cote ? "L" : "M") + X(x).toFixed(1) + " " + Y(yc).toFixed(1);
      ouvert = true; cote = k;
    }
    return d;
  },
  render() {
    const p = this.p, f = LIST[p.f] || LIST.cuve, W = FIG[p.f].fen(p), fi = (v) => v.toFixed(1);
    const X = (x) => PL.x0 + ((PL.x1 - PL.x0) * (x - W.x0)) / (W.x1 - W.x0), Y = (y) => PL.y1 - ((PL.y1 - PL.y0) * (y - W.y0)) / (W.y1 - W.y0);
    this.X = X; this.Y = Y;
    this.ti.set(f.titre, f.sous); setFx(this.ti2, f.sous2 || "");
    setFx(this.xl, f.xl); setFx(this.yl, f.yl); show(this.yl, 1);
    // graduations (l'axe vertical de l'énigme n'est gradué qu'après la première réponse : `gry`)
    const tick = (pool, v, a, s, vert) => {
      let e = pool.get(v);
      if (!e) {
        e = vert
          ? { l: E("line", { y1: 0, y2: 0, class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, etiq(v, s, this._puis), "t-tick s-dim", "end") }
          : { l: E("line", { y1: PL.y1, y2: PL.y1 + 6, class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, etiq(v, s, this._puis), "t-tick s-dim", "middle") };
        e.s = s; pool.set(v, e);
      }
      if (vert) { const yy = fi(Y(v)); e.l.setAttribute("x1", PL.x0 - 6); e.l.setAttribute("x2", PL.x0); e.l.setAttribute("y1", yy); e.l.setAttribute("y2", yy); e.t.setAttribute("x", PL.x0 - 12); e.t.setAttribute("y", fi(Y(v) + 5)); }
      else { const xx = fi(X(v)); e.l.setAttribute("x1", xx); e.l.setAttribute("x2", xx); e.t.setAttribute("x", TEL.matches ? Math.min(+xx, 895) : xx); e.t.setAttribute("y", PL.y1 + 28); }
      if (Math.abs(e.s - s) > 1e-12 || e.p !== this._puis + "|" + TEL.matches) { e.s = s; e.p = this._puis + "|" + TEL.matches; setFx(e.t, etiq(v, s, this._puis)); }
      show(e.l, a); show(e.t, a);
    };
    [[this.gx, graduations(W.x0, W.x1), false, 1], [this.gy, graduations(W.y0, W.y1), true, p.gry]].forEach(([pool, list, vert, vis]) => {
      const vus = new Set(); this._puis = (vert ? Math.max(Math.abs(W.y0), Math.abs(W.y1)) : Math.max(Math.abs(W.x0), Math.abs(W.x1))) >= 3e5;
      // au téléphone, un repère sur deux sur tout l'axe dès qu'une étiquette visible est longue (« 120 000 » ne tient pas à côté de « 100 000 ») : la graduation reste régulière
      const unSurDeux = TEL.matches && !vert && list.some(({ v, a, s }) => a > 0.5 && etiq(v, s, this._puis).length > 5);
      list.forEach(({ v, a, s }) => { if (unSurDeux && Math.round(v / s) % 2) return; vus.add(v); tick(pool, v, a * vis, s, vert); });
      pool.forEach((e, k) => { if (!vus.has(k)) { show(e.l, 0); show(e.t, 0); } });
      if (pool.size > 90) pool.forEach((e, k) => { if (!vus.has(k)) { e.l.remove(); e.t.remove(); pool.delete(k); } });
    });
    show(this.axL, 1);
    // les axes de coordonnées, quand ils sont dans la fenêtre
    this.z0x.setAttribute("x1", PL.x0); this.z0x.setAttribute("x2", PL.x1); this.z0x.setAttribute("y1", fi(Y(0))); this.z0x.setAttribute("y2", fi(Y(0))); show(this.z0x, W.y0 < 0 && W.y1 > 0 ? 1 : 0);
    this.z0y.setAttribute("y1", PL.y0); this.z0y.setAttribute("y2", PL.y1); this.z0y.setAttribute("x1", fi(X(0))); this.z0y.setAttribute("x2", fi(X(0))); show(this.z0y, W.x0 < 0 && W.x1 > 0 ? 1 : 0);
    // les courbes
    this.cv.forEach((el, i) => {
      const c = f.courbes[i];
      if (!c) { show(el, 0); return; }
      el.setAttribute("d", this.chemin(c, W, X, Y, p));
      el.setAttribute("class", `${c.cls} nofill`); el.setAttribute("stroke-width", c.w);
      el.setAttribute("stroke-dasharray", c.dash ? c.dash : "1000 1000");
      const v = p[c.vis];
      if (c.dash) { el.removeAttribute("pathLength"); el.style.strokeDashoffset = 0; show(el, v); }
      else { el.setAttribute("pathLength", 1000); el.style.strokeDashoffset = 1000 * (1 - v); show(el, v > 0 ? 1 : 0); }
    });
    // l'aplat entre les deux bornes
    if (f.bande && p.bd > 0) {
      const a = Math.max(W.x0, 1), N = 160; let up = "", dn = "";
      for (let i = 0; i <= N; i++) { const x = a + ((W.x1 - a) * i) / N; up += (i ? "L" : "M") + fi(X(x)) + " " + fi(Y(f.bande[1](x))); dn = "L" + fi(X(x)) + " " + fi(Y(f.bande[0](x))) + dn; }
      this.band.setAttribute("d", up + dn + "Z"); show(this.band, p.bd);
    } else show(this.band, 0);
    // l'asymptote
    const A = f.asy;
    if (A) {
      if (A.h != null) { this.asyL.setAttribute("x1", PL.x0); this.asyL.setAttribute("x2", PL.x1); this.asyL.setAttribute("y1", fi(Y(A.h))); this.asyL.setAttribute("y2", fi(Y(A.h))); }
      else { this.asyL.setAttribute("y1", PL.y0); this.asyL.setAttribute("y2", PL.y1); this.asyL.setAttribute("x1", fi(X(A.v))); this.asyL.setAttribute("x2", fi(X(A.v))); }
      show(this.asyL, p.asy);
      const long = p.asyL > 0.5 || !A.tag;
      setFx(this.tAsy, long ? A.long : A.tag);
      if (A.h != null) { this.tAsy.setAttribute("text-anchor", "end"); this.tAsy.setAttribute("x", PL.x1 - 14); this.tAsy.setAttribute("y", fi(Y(A.h) - 12)); }
      else { const c = A.cote || 1; this.tAsy.setAttribute("text-anchor", c < 0 ? "end" : "start"); this.tAsy.setAttribute("x", fi(X(A.v) + c * 14)); this.tAsy.setAttribute("y", fi(Y(Math.max(W.y0, Math.min(W.y1, 0))) - 14)); }
      show(this.tAsy, A.tag ? p.asy : p.asyL);
    } else { show(this.asyL, 0); show(this.tAsy, 0); }
    // l'écart (segment vertical entre la courbe et l'asymptote)
    if (f.ecart) {
      const x = X(f.ecart.x);
      this.ecL.setAttribute("x1", fi(x)); this.ecL.setAttribute("x2", fi(x)); this.ecL.setAttribute("y1", fi(Y(C(f.ecart.x)))); this.ecL.setAttribute("y2", fi(Y(CUVE.conc)));
      setFx(this.tEc, f.ecart.lab); this.tEc.setAttribute("x", fi(x + 14)); this.tEc.setAttribute("y", fi(Y(CUVE.conc) - 16));
      show(this.ecL, p.ecart); show(this.tEc, p.ecart);
    } else { show(this.ecL, 0); show(this.tEc, 0); }
    // les points : les trois du pari, puis celui du curseur
    const src = FN[p.f === "fi12" ? "fi1" : p.f] || C, xs = [p.x1, p.x2, p.x3];
    this.dots.forEach((q, i) => {
      const t = i < 3 ? xs[i] : p.tt, v = i < 3 ? clamp(p.np - i, 0, 1) * (1 - 0) : p.cur;
      const ok = f.lec != null || i === 3;
      if (!ok || v <= 0 || !(src)) { show(q.gg, 0); return; }
      const y = src(t), yy = Math.max(W.y0, Math.min(W.y1, y)), cx = X(t), cy = Y(yy);
      q.d.setAttribute("cx", fi(cx)); q.d.setAttribute("cy", fi(cy));
      q.h.setAttribute("x1", PL.x0); q.h.setAttribute("x2", fi(cx)); q.h.setAttribute("y1", fi(cy)); q.h.setAttribute("y2", fi(cy));
      q.v.setAttribute("x1", fi(cx)); q.v.setAttribute("x2", fi(cx)); q.v.setAttribute("y1", fi(cy)); q.v.setAttribute("y2", PL.y1);
      show(q.gg, v);
    });
    [-1, 1].forEach((s, i) => this.versF[i].setAttribute("d", `M${fi(X(s * 1.5))} ${fi(Y(0))}H${fi(X(s * 0.18))}m${s * 16} -13l${-s * 16} 13l${s * 16} 13`));
    this.versT.setAttribute("x", fi(X(0))); this.versT.setAttribute("y", fi(Y(-2)));
    show(this.vers, p.vers);
    // le trou, le point isolé
    const H = f.hole;
    if (H) {
      this.hole.setAttribute("cx", fi(X(H.x))); this.hole.setAttribute("cy", fi(Y(H.y)));
      show(this.hole, H.base ? 1 : clamp(p.trou * 2, 0, 1));
      const lab = H.lab || H.ll || "";
      setFx(this.tHole, lab); this.tHole.setAttribute("x", fi(X(H.x) + 18)); this.tHole.setAttribute("y", fi(Y(H.y) + 34));
      show(this.tHole, H.lab ? clamp(p.trou * 2 - 1, 0, 1) : H.ll ? p.ll : 0);
    } else { show(this.hole, 0); show(this.tHole, 0); }
    const P = f.pt;
    if (P) {
      const y = typeof P.y === "function" ? P.y(p) : P.y;
      this.isol.setAttribute("cx", fi(X(P.x))); this.isol.setAttribute("cy", fi(Y(y)));
      show(this.isol, p[P.vis]);
      setFx(this.tPt, P.lab || P.ll || ""); this.tPt.setAttribute("x", fi(X(P.x) + 18)); this.tPt.setAttribute("y", fi(Y(y) + (P.ll ? 8 : -14)));
      show(this.tPt, P.lab ? p[P.vis] : P.ll ? p.ll : 0);
    } else { show(this.isol, 0); show(this.tPt, 0); }
    // l'équation sous la courbe, les lectures
    if (f.eq) { setFx(this.tEq, f.eq); const [qx, qy, an] = POS[f.eqPos || "tr"]; this.tEq.setAttribute("x", qx); this.tEq.setAttribute("y", qy); this.tEq.setAttribute("text-anchor", an); show(this.tEq, p.eq); } else show(this.tEq, 0);
    // les lectures : celles des trois points, ou celles du curseur
    const lignes = p.cur > 0.5 && f.cur ? f.cur(p.tt) : f.lec && !(f.lecSansEq && p.eq > 0.01) ? [0, 1, 2].filter((i) => p.np - i > 0.5).map((i) => f.lec(xs[i])) : [];
    const [lx, ly, la] = POS[f.lecPos || "tl"];
    this.tLect.forEach((t, i) => {
      setFx(t, lignes[i] || ""); t.setAttribute("x", lx); t.setAttribute("y", ly + i * 30); t.setAttribute("text-anchor", la);
      show(t, lignes[i] ? (p.cur > 0.5 ? p.cur : p.lect) : 0);
    });
    // les noms des courbes de `trois`
    this.tCv.forEach((q, i) => {
      const c = f.courbes[i];
      if (!c || !c.lab) { show(q.l, 0); show(q.t, 0); return; }
      const x = W.x0 + c.lab.at * (W.x1 - W.x0), y = c.fn(x);
      setFx(q.l, c.lab.txt); setFx(q.t, c.lab.tag);
      q.l.setAttribute("x", fi(X(x) - 6)); q.l.setAttribute("y", fi(Y(y) + c.lab.dy)); q.t.setAttribute("x", fi(X(x) - 6)); q.t.setAttribute("y", fi(Y(y) + c.lab.dy + 24));
      show(q.l, p[c.vis]); show(q.t, p[c.vis]);
    });
    // l'encart
    show(this.en, f.encart ? p.multi : 0);
    this.enL.forEach((t) => show(t, f.encart ? clamp(p.lect * 1, 0, 1) : 0));
  },
});
}
