/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Primitives et calcul intégral », première partie : le rappel (`savoir`, copie adaptée de celle
 * de la leçon « Le théorème des valeurs intermédiaires ») et la figure-clé `aire`, un repère et une liste
 * fermée de jeux (`arch`, `arch2`, `para`, `para1`, `ln`, `cond`, `fam`, `x3`, `moy`, `prod`, `ordre`,
 * `bac24`, `bac22`, `bac20`, `ua`, `rien`), chacun avec sa fenêtre calculée dans primitives-outils.js.
 *
 * `aire` est une copie adaptée de `courbe` (tvi-scenes-a.js : graduations en fondu, courbes à emplacements
 * fixes, points avec pointillés) et de la scène `hyper` du pilote `logarithme` (région hachurée, bande fine,
 * copie étirée, pente = hauteur). Ajoutés dans la même scène, sans type nouveau : les triangles d'Archimède
 * (un étage par cran `n`), les régions hachurées entre deux courbes, les signes « + » et « − », les cotes
 * (largeur h, hauteur, écart de deux hauteurs), le rectangle de la valeur moyenne, le rectangle unité en cm.
 * Aucune couleur écrite en dur : les classes de pilote.css seulement. Tous les nombres viennent de
 * primitives-outils.js.
 */
import * as T from "./primitives-outils";

const { fr, ent, FEN, NICE, z1, z2, z3, fracTxt, NI, NJ } = T;

/** l'état complet d'une figure `aire` : tout est redit à chaque étape, rien n'est hérité */
export const P_AIRE = { f: "arch", k: "x4", t: "", s: "",
    c1: 0, c2: 0, c3: 0, c4: 0, c5: 0, c6: 0, r1: 0, r2: 0, r3: 0, rn: 0, rp: 0, g1: 0, g2: 0,
    p1: 0, p2: 0, p3: 0, p4: 0, p5: 0, pf: 0, pl: 0, l1: 0, l2: 0, l3: 0, l4: 0, l5: 0, l6: 0, l7: 0, b1: 0, b2: 0, b3: 0, b4: 0,
    x1: 0, x2: 0, x3: 0, x4: 0, x5: 0, x6: 0, x7: 0, x8: 0, x9: 0, x10: 0, sn: 0, sp: 0,
    xb: 1, h: 0.6, n: 1, ne: 1, mv: 0, dy: 0, cp: 0, tgx: 0, hv: 0 };

export function scenesA(ctx, O) {
const { E, clamp, show, scene, defs } = ctx;
const { fx, setFx, titre } = O;

/* ---------- 1. ce qu'il faut savoir : sept dérivées, à l'endroit ---------- */
const REGLES = [
  "(*x*^{*n*})′ = *n* *x*^{*n*−1}",
  "(1/*x*)′ = −1/*x*^{2}",
  "(*u*^{*n*})′ = *n* *u*′ *u*^{*n*−1}",
  "(√*u*)′ = *u*′ / (2√*u*)",
  "(ln *u*)′ = *u*′/*u*  et  (e^{*u*})′ = *u*′ e^{*u*}",
  "(sin *u*)′ = *u*′ cos *u*  et  (cos *u*)′ = −*u*′ sin *u*",
  "dérivée nulle sur un intervalle : fonction constante",
];
scene("savoir", {
  p: { q: 0, qr: 0, sh: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0 },
  build(g) {
    this.ti = titre(g, "Ce qu’il faut savoir", "les dérivées, à l’endroit");
    this.ti.S.setAttribute("y", 108);
    this.qg = E("g", {}, g);
    fx(this.qg, 500, 310, "((*x*² + 1)³)′ =", "t-big2 s-ink", "end");
    this.qm = fx(this.qg, 516, 310, "?", "t-big2 s-ink");
    this.qa = fx(this.qg, 516, 310, "6*x*(*x*² + 1)²", "t-big2 s-a");
    this.rs = REGLES.map((r, i) => fx(g, 500, 268 + i * 46, r, "t-lab2 s-ink", "middle"));
  },
  render() {
    const p = this.p;
    show(this.qg, p.q); show(this.qm, 1 - p.qr); show(this.qa, p.qr);
    this.qg.setAttribute("transform", `translate(0 ${(-p.sh * 150).toFixed(1)})`);
    this.rs.forEach((t, i) => show(t, p["r" + (i + 1)]));
  },
});

/* ---------- la figure-clé : un repère et une liste fermée de jeux ---------- */
const PL = { x0: 170, x1: 950, y0: 150, y1: 575 };           // le cadre du repère, en unités de la toile
E("rect", { x: PL.x0, y: PL.y0, width: PL.x1 - PL.x0, height: PL.y1 - PL.y0 }, E("clipPath", { id: "pr-clip" }, defs));
const pat = E("pattern", { id: "pr-hach", width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, defs);
E("line", { x1: 0, y1: 0, x2: 0, y2: 10, class: "k-dim", "stroke-width": 1.5 }, pat);

const PAS = []; for (let e = -6; e <= 3; e++) NICE.forEach((m) => PAS.push(+(m * 10 ** e).toPrecision(6)));
function graduations(lo, hi, tmax = 8.5) {
  const span = hi - lo, out = new Map();
  let fin = 0;
  for (const s of PAS) {
    const n = span / s, a0 = clamp((n - 2.5) / 0.6, 0, 1) * clamp((tmax - n) / 0.5, 0, 1), a = a0 * (1 - fin);
    fin = Math.max(fin, a0);
    if (a < 0.03) continue;
    for (let k = Math.ceil(lo / s - 1e-9), k1 = Math.floor(hi / s + 1e-9); k <= k1; k++) {
      const v = +(k * s).toPrecision(10), o = out.get(v);
      if (!o || o.a < a) out.set(v, { v, a, s });
    }
  }
  return [...out.values()];
}
const etiq = (v, s) => (v === 0 ? "0" : fr(v, Math.max(0, -Math.floor(Math.log10(s) + 1e-9))));

/* les constructeurs de la liste fermée */
const C = (fn, vis, o = {}) => ({ fn, vis, dom: [-Infinity, Infinity], cls: "k-ink", w: 3, ...o });
const R = (f, g, a, b, vis, o = {}) => ({ f, g, a, b, vis, cls: "f-a", hach: true, ...o });
const PG = (sub, vis, o = {}) => ({ sub, vis, cls: "k-ink nofill", w: 2, ...o });
const P = (x, y, vis, o = {}) => ({ x, y, vis, ...o });
const L = (spec, vis, o = {}) => ({ ...spec, vis, ...o });
const TX = (txt, vis, o = {}) => ({ txt, vis, ...o });
/** une cote verticale (x fixe, de ya à yb) : un trait et ses deux petits traits d'extrémité, en pixels */
const coteV = (x, ya, yb, vis) => [
  L({ at: (X, Y) => [X(x), Y(ya), X(x), Y(yb)] }, vis, { cls: "k-a", w: 2.5 }),
  L({ at: (X, Y) => [X(x) - 8, Y(ya), X(x) + 8, Y(ya)] }, vis, { cls: "k-a", w: 2.5 }),
  L({ at: (X, Y) => [X(x) - 8, Y(yb), X(x) + 8, Y(yb)] }, vis, { cls: "k-a", w: 2.5 }),
];
/** une cote horizontale (y fixe, de xa à xb) */
const coteH = (xa, xb, y, vis) => [
  L({ at: (X, Y) => [X(xa), Y(y), X(xb), Y(y)] }, vis, { cls: "k-a", w: 2.5 }),
  L({ at: (X, Y) => [X(xa), Y(y) - 8, X(xa), Y(y) + 8] }, vis, { cls: "k-a", w: 2.5 }),
  L({ at: (X, Y) => [X(xb), Y(y) - 8, X(xb), Y(y) + 8] }, vis, { cls: "k-a", w: 2.5 }),
];
/** un trait vertical pointillé de (x, y0) à (x, y1) */
const vert = (x, y0, y1, vis, o = {}) => L({ at: (X, Y) => [X(x), Y(y0), X(x), Y(y1)] }, vis, { cls: "k-dim", w: 1.8, dash: "6 5", ...o });
/** la tangente en (x0, y0) de pente m */
const tang = (x0, y0, m, half, vis, o = {}) => L({ pt: [x0, y0], m, half }, vis, { cls: "k-a", w: 2.5, ...o });
/** une lecture se pose en haut à gauche du cadre, à droite de l'axe des ordonnées quand il traverse la fenêtre ({ lect: true, row }) */
const nb = (v) => z1(v);

/* le segment de parabole d'Archimède, sur [0 ; 1] et sur [0 ; 2] */
const TRI1 = [[0, 0], [T.M_ARCH.x, T.M_ARCH.y], [1, 1]];
const TRI2 = [[0, 0], [1, 1], [2, 4]];
const RIEN = {
  lin: [[`∫_{0}^{1} *f*(*x*) d*x* = ${ent(T.LIN.f)}`, "t-big2 s-ink"], [`∫_{0}^{1} *g*(*x*) d*x* = ${ent(T.LIN.g)}`, "t-big2 s-ink"]],
  cha: [[`∫_{0}^{5} *f*(*x*) d*x* = ${ent(T.CHA.tot)}`, "t-big2 s-ink"], [`∫_{0}^{2} *f*(*x*) d*x* = ${ent(T.CHA.gauche)}`, "t-big2 s-ink"]],
  pos: [["∫_{1}^{3} *f*(*x*) d*x* ≥ 0", "t-big2 s-ink"]],
};

const LIST = {
  arch: { titre: (p) => (p.k === "seg" ? "Le segment d’Archimède" : "Archimède"), sous: (p) => (p.k === "seg" ? "*y* = *x*² et la corde *y* = *x*, sur [0 ; 1]" : "le segment et le triangle"), xl: "*x*", yl: "*y*",
    draw(p) {
      const n = clamp(Math.round(p.n), 1, T.ETAGES);
      return {
        courbes: [C(T.fPar, "c1", { dom: [0, 1] }), C((x) => x, "c2", { dom: [0, 1], cls: "k-dim", w: 2.5 })],
        regs: [R((x) => x / 2, T.fPar, 0, 0.5, "r1", { cls: "f-b" }), R((x) => T.M_ARCH.y + 1.5 * (x - 0.5), T.fPar, 0.5, 1, "r1", { cls: "f-b" }), R((x) => x, T.fPar, 0, 1, "r3", { cls: "f-b" })],
        polys: [PG([TRI1], "g1"), PG([TRI1], "g2", { cls: "reg f-a" }),
          ...[2, 3, 4, 5].map((k) => PG(T.etage(k), clamp(p.n - (k - 1), 0, 1) * p.ne, { cls: "f-b k-ink", w: 1.2 }))],
        pts: [P(0, 0, "p1", { lab: "O", dx: -12, dy: 30, anc: "end" }), P(1, 1, "p2", { lab: "B", dx: -14, dy: -4, anc: "end" }), P(T.M_ARCH.x, T.M_ARCH.y, "p3", { lab: "M", dx: 16, dy: 28 })],
        tx: [TX(`étage ${n} : segment ≈ ${z3(T.CUMUL[n])} × triangle`, "x1", { lect: true }),
          TX(`segment : ${fracTxt(T.SEG)}`, "x2", { lect: true }), TX(`triangle : ${fracTxt(T.T_ARCH)}`, "x3", { lect: true, row: 1 })],
      };
    } },
  arch2: { titre: "Plus large", sous: "la corde de 0 à 2", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fPar, "c1", { dom: [0, 2] }), C((x) => 2 * x, "c2", { dom: [0, 2], cls: "k-dim", w: 2.5 })],
        regs: [R((x) => 2 * x, T.fPar, 0, 2, "r3", { cls: "f-b" })],
        polys: [PG([TRI2], "g1"), PG([TRI2], "g2", { cls: "reg f-a" })],
        pts: [P(0, 0, "p1", { lab: "O", dx: -12, dy: 30, anc: "end" }), P(2, 4, "p2", { lab: "B", dx: -14, dy: 4, anc: "end" }), P(1, 1, "p3", { lab: "M", dx: 16, dy: 28 })],
        tx: [TX(`triangle : aire ${fracTxt(T.LARGE.tri)}`, "x2", { lect: true }), TX(`segment : ${fracTxt(T.LARGE.seg)}`, "x3", { lect: true, row: 1 })],
      };
    } },
  para: { titre: (p) => p.t || "Sous la parabole", sous: (p) => p.s || "*y* = *x*², depuis 0", xl: "*x*", yl: "*y*",
    draw(p) {
      const xb = p.xb, bx = T.BANDE.x, h = p.h;
      const sx = 1 + p.mv * (T.ETIRE.sx - 1), sy = 1 + p.mv * (T.ETIRE.sy - 1);
      const copie = [...Array.from({ length: 31 }, (_, i) => [(i / 30) * sx, ((i / 30) ** 2) * sy]), [sx, 0], [0, 0]];
      const cx = T.X_TG, tg = p.tgx;
      return {
        courbes: [C(T.fPar, "c1", { dom: [p.t ? -Infinity : 0, Infinity] }), C(T.A, "c2", { cls: "k-a", dom: [p.t ? -Infinity : 0, Infinity] }),
          ...T.COPIES.map((c, i) => C((x) => T.A(x) + c * p.cp, "c" + (3 + i), { cls: "k-dim", w: 2.5 })),
          C((x) => T.A(x) + T.CB.k, "c6", { cls: "k-a", w: 2.5 })],
        regs: [R(T.fPar, null, 0, xb, "r1"), R(T.fPar, null, bx, bx + h, "r2", { cls: "f-b" }), R(T.fPar, null, T.INT.a, T.INT.b, "r3")],
        polys: [PG([[[bx, 0], [bx + h, 0], [bx + h, T.BANDE.haut], [bx, T.BANDE.haut]]], "g1", { dash: "6 5" }), PG([copie], "g2", { cls: "k-a nofill", w: 3, dash: "9 6" })],
        pts: [P(1, T.A(1), "p1", { lab: p.pl ? `*A*(1) = ${fracTxt(T.A(1))}` : "", dx: 16, dy: 58, drop: "xy" }),
          P(2, T.A(2), "p2", { lab: `*A*(2) = ${fracTxt(T.A(2))}`, dx: 14, dy: 30, anc: "start", drop: "xy" }),
          P(1, T.A(1) + T.CB.k, "p3", { drop: "xy" }), P(2, T.A(2) + T.CB.k, "p4", { drop: "xy" }),
          P(tg, T.A(tg), "p5")],
        lines: [vert(xb, 0, T.fPar(xb), "l1"),
          tang(tg, T.A(tg), tg * tg, 0.5, "l2"), vert(tg, 0, tg * tg, "l3", { cls: "k-ink" }),
          tang(cx, T.A(cx), 1, 0.5, "l4"), ...T.COPIES.map((c, i) => tang(cx, T.A(cx) + c * p.cp, 1, 0.5, "l" + (5 + i), { cls: "k-dim" })),
          ...coteH(bx, bx + h, -0.85, "b1"), ...coteV(bx - 0.1, 0, T.BANDE.haut, "b2"),
          ...coteV(-0.1, T.A(1), T.A(2), "b3"), ...coteV(0.3, T.A(1) + T.CB.k, T.A(2) + T.CB.k, "b4")],
        tx: [TX(`*A*(1) ≈ ${z2(T.A(1))}`, "x1", { lect: true }), TX(p.xb > 1.02 ? `*A*(${nb(xb)}) ≈ ${z2(T.A(Math.round(xb * 10) / 10))}` : "", "x1", { lect: true, row: 1 }),
          TX("aire × 8", "x3", { at: [1.72, 1.0], anc: "middle", cls: "t-big2 s-a pr-halo" }),
          TX(`*x* = ${nb(xb)}`, "x4", { at: [xb, 0], dy: 30, anc: "middle" }),
          TX(`pente de *x*³/3 = hauteur de *x*² = ${z2(tg * tg)}`, "x5", { lect: true }),
          TX("largeur *h*", "x6", { at: [bx + h / 2, -0.85], dy: 34, anc: "middle" }),
          TX(p.hv > 0.5 ? "hauteur *x*²" : "hauteur", "x7", { at: [bx - 0.14, T.BANDE.haut / 2], anc: "end" }),
          TX(`${fracTxt(T.INT.v)}`, "x8", { at: [-0.14, (T.A(1) + T.A(2)) / 2], anc: "end", dy: 8 }),
          TX(`${fracTxt(T.CB.v)}`, "x9", { at: [0.36, (T.A(1) + T.A(2)) / 2 + T.CB.k], anc: "start", dy: 8 }),
          TX("pente 1", "x10", { at: [cx + 0.5, T.A(cx) + T.COPIES[2] * p.cp + 0.5], dx: -2, dy: -16, anc: "end" })],
      };
    } },
  para1: { titre: (p) => p.t || "Descendre la parabole", sous: (p) => p.s || (p.dy < -0.98 ? "*f*(*x*) = *x*² − 1 sur [0 ; 1]" : "la parabole *y* = *x*²"), xl: "*x*", yl: "*y*",
    draw(p) {
      const f = (x) => x * x + p.dy, F = (x) => x ** 3 / 3 + p.dy * x;
      return {
        courbes: [C(f, "c1"), C(F, "c2", { cls: "k-a", dom: [T.SIG.a, T.SIG.b], w: 3 })],
        regs: [R(f, null, 0, 1, "rn", { cls: "f-b" }), R(f, null, 1, 2, "rp", { cls: "f-a" })],
        pts: [P(0, 0, "pf", { lab: "(0 ; 0)", dx: 16, dy: 34 }), P(1, T.SIG.Fb, "pf", { lab: `(1 ; ${fracTxt(T.SIG.Fb)})`, dx: 16, dy: 8, drop: "xy" })],
        lines: [vert(2, 0, f(2), "l1")],
        tx: [TX("−", "sn", { at: [0.3, -0.72], anc: "middle", cls: "t-big2 s-a pr-halo" }), TX("+", "sp", { at: [1.62, 0.9], anc: "middle", cls: "t-big2 s-a pr-halo" }),
          TX(`*F*(1) − *F*(0) = ${fracTxt(1 / 3)} − 1 = ${fracTxt(T.SIG.v)}`, "x1", { br: true }),
          TX("*x* = 2", "x4", { at: [2, 0], dy: 30, anc: "middle" })],
      };
    } },
  ln: { titre: "Vérifier une primitive", sous: "sur ]0 ; +∞[", xl: "*x*", yl: "*y*",
    draw(p) {
      const g = p.tgx, d = [0.005, Infinity];
      return {
        courbes: [C(T.fLn, "c1", { dom: d }), C(T.HLN, "c2", { dom: d, cls: "k-a" })],
        pts: [P(g, T.HLN(g), "p5")],
        lines: [tang(g, T.HLN(g), T.fLn(g), 0.7, "l2"), vert(g, 0, T.fLn(g), "l3", { cls: "k-ink" })],
        tx: [TX("*h*", "c1", { at: [3.4, T.fLn(3.4)], dy: -14, anc: "middle" }), TX("*H*", "c2", { at: [2.2, T.HLN(2.2)], dy: 32, anc: "middle", cls: "t-lab2 s-a pr-halo" }),
          TX(`pente de *H* = hauteur de *h* = ${z2(T.fLn(g))}`, "x5", { lect: true })],
      };
    } },
  cond: { titre: "Une condition", sous: "*f*(*x*) = 2*x* + 1, pour tout réel *x*", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [...T.COND.courbes.map((c) => C((x) => T.FAFF(x) + c, "c1", { cls: "k-dim", w: 2.5 })), C((x) => T.FAFF(x) + T.COND.c, "c4", { cls: "k-a" })],
        pts: [P(T.COND.x0, T.COND.y0, "p1", { lab: `(${ent(T.COND.x0)} ; ${ent(T.COND.y0)})`, dx: 16, dy: 34, drop: "xy" })],
        tx: [],
      };
    } },
  fam: { titre: (p) => T.CAS[p.k].titre, sous: (p) => T.CAS[p.k].sous, xl: "*x*", yl: "*y*",
    draw(p) {
      const c = T.CAS[p.k], g = p.tgx, W = c.fen, half = 0.14 * (W.x1 - W.x0);
      return {
        courbes: [C(c.f, "c1", { dom: c.dom }), C(c.F, "c2", { dom: c.dom, cls: "k-a" })],
        regs: [R(c.f, null, (c.reg || [0, 0])[0], (c.reg || [0, 0])[1], "r1")],
        pts: [P(g, c.F(g), "p5")],
        lines: [tang(g, c.F(g), c.f(g), half, "l2"), vert(g, 0, c.f(g), "l3", { cls: "k-ink" })],
        tx: [TX("pente de *F* = hauteur de *f*", "x5", p.k === "inv2" ? { at: [1.6, 4.6], anc: "start" } : { lect: true })],
      };
    } },
  x3: { titre: "Entre deux courbes", sous: "*y* = *x* et *y* = *x*³ sur [0 ; 1]", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fX, "c1", { dom: [0, 1.3] }), C(T.fX3, "c2", { dom: [0, 1.3] })],
        regs: [R(T.fX, T.fX3, 0, 1, "r1")],
        pts: [P(1, 1, "p1", { drop: "x" })],
        tx: [],
      };
    } },
  moy: { titre: "Pour aller plus loin", sous: "*f*(*x*) = *x*² sur [0 ; 3]", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fPar, "c1", { dom: [0, 3.6] })],
        regs: [R(T.fPar, null, T.MOY.a, T.MOY.b, "r1")],
        polys: [PG([[[T.MOY.a, 0], [T.MOY.b, 0], [T.MOY.b, T.MOY.v], [T.MOY.a, T.MOY.v]]], "g1", { cls: "f-b k-ink", w: 2 })],
        tx: [TX(`hauteur ${ent(T.MOY.v)}`, "g1", { at: [0.8, T.MOY.v], dy: -14, anc: "middle" })],
      };
    } },
  prod: { titre: "Et le produit ?", sous: "sur [0 ; 1]", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C((x) => x, "c1", { dom: [0, 1.15] }), C(T.fPar, "c2", { dom: [0, 1.15], cls: "k-a" })],
        regs: [R((x) => x, null, 0, 1, "r1"), R(T.fPar, null, 0, 1, "r2", { cls: "f-b" })],
        tx: [TX(`aire ${fracTxt(T.PROD.a)}`, "x1", { at: [0.66, 0.1], anc: "middle" })],
      };
    } },
  ordre: { titre: "L’ordre", sous: "sur [0 ; 1]", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fPar, "c1", { dom: [0, 1.15] }), C(T.fX3, "c2", { dom: [0, 1.15], cls: "k-a" })],
        regs: [R(T.fPar, null, 0, 1, "r1", { cls: "f-b" }), R(T.fX3, null, 0, 1, "r2")],
        tx: [TX("*x*²", "c1", { at: [0.7, T.fPar(0.7)], dx: -12, dy: -14, anc: "end" }), TX("*x*³", "c2", { at: [0.7, T.fX3(0.7)], dx: 14, dy: 28, anc: "start", cls: "t-lab2 s-a pr-halo" })],
      };
    } },
  bac24: { titre: "Bac 2024, session normale", sous: "Problème, partie I, question 3", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(Math.exp, "c1", { dom: [-0.3, 1.5] }), C((x) => x, "c2", { dom: [-0.3, 1.5], cls: "k-dim", w: 2.5 })],
        regs: [R(Math.exp, (x) => x, 0, 1, "r1")],
        tx: [TX("(*C*_{*u*})", "c1", { at: [0.86, Math.exp(0.86)], dx: -10, dy: -14, anc: "end" }), TX("(*C*_{*v*})", "c2", { at: [1.3, 1.3], dx: 14, dy: 22, anc: "start" }),
          TX(`*e* − ${fracTxt(1.5)} ≈ ${z2(T.B24.aire)} unités d’aire`, "x2", { lect: true })],
      };
    } },
  bac20: { titre: "Bac 2020, session normale", sous: "Exercice 3, question 2", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.gB, "c1", { dom: [0.03, 5] })],
        regs: [R(T.gB, null, T.B20.a, T.B20.b, "r1")],
        tx: [TX("*g*", "c1", { at: [0.3, T.gB(0.3)], dx: 16, dy: -8, anc: "start" }), TX(`∫_{1}^{4} *g*(*x*) d*x* ≈ ${z2(T.B20.v)}`, "x2", { lect: true })],
      };
    } },
  bac22: { titre: "Bac 2022, session normale", sous: "Exercice 4, question 1-a", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.hB, "c1", { dom: [-1.7, 0.45] })],
        regs: [R(T.hB, null, T.B22.a, T.B22.b, "r1")],
        tx: [TX("*h*", "c1", { at: [0.12, T.hB(0.12)], dx: 16, dy: 22, anc: "start" }), TX(`*I* = 1/*e* ≈ ${z2(T.B22.v)}`, "x2", { at: [-1.15, 0.85], anc: "middle" })],
      };
    } },
  ua: { titre: "En cm²", sous: "un repère orthogonal", xl: "", yl: "",
    draw() {
      const r = [[0, 0], [T.UA.i, 0], [T.UA.i, T.UA.j], [0, T.UA.j]];
      return {
        polys: [PG([r], "g1", { w: 2.5 }), PG([r], "g2", { cls: "reg f-a" })],
        lines: [...coteH(0, T.UA.i, -0.3, "b1"), ...coteV(-0.3, 0, T.UA.j, "b2")],
        tx: [TX(`${NI} = ${ent(T.UA.i)} cm`, "b1", { at: [T.UA.i / 2, -0.3], dy: 34, anc: "middle" }), TX(`${NJ} = ${ent(T.UA.j)} cm`, "b2", { at: [-0.3, T.UA.j / 2], dx: -16, dy: 8, anc: "end" }),
          TX("1 u.a.", "x1", { at: [T.UA.i / 2, T.UA.j / 2], dy: -6, anc: "middle", cls: "t-lab2 s-ink pr-halo" }), TX(`= ${ent(T.UA.u)} cm²`, "x1", { at: [T.UA.i / 2, T.UA.j / 2], dy: 26, anc: "middle", cls: "t-lab2 s-ink pr-halo" })],
      };
    } },
  rien: { titre: (p) => p.t || "", sous: (p) => p.s || "", xl: "", yl: "",
    draw(p) {
      const r = RIEN[p.k] || RIEN.lin;
      return { tx: r.map(([txt, cls], i) => TX(txt, "x" + (i + 1), { px: [500, 330 + i * 80], anc: "middle", cls })) };
    } },
};
Object.keys(LIST).forEach((k) => { if (!FEN[k]) throw new Error("aire : pas de fenêtre pour " + k); });

scene("aire", {
  p: { ...P_AIRE },
  build(g) {
    this.ti = titre(g, "", "");
    this.ti.S.setAttribute("y", 108);
    this.ax = E("g", {}, g);
    this.axB = E("line", { x1: PL.x0, x2: PL.x1, y1: PL.y1, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.axL = E("line", { x1: PL.x0, x2: PL.x0, y1: PL.y0, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.xl = fx(this.ax, PL.x1, PL.y1 + 56, "", "t-lab s-dim", "end");
    this.yl = fx(this.ax, PL.x0 - 4, PL.y0 - 14, "", "t-lab s-dim", "start");
    this.gx = new Map(); this.gy = new Map();
    this.gr = E("g", {}, this.ax);
    this.cg = E("g", { "clip-path": "url(#pr-clip)" }, g);
    this.z0x = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.5 }, this.cg);
    this.z0y = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.5 }, this.cg);
    this.rg = [0, 1, 2, 3, 4].map(() => ({ f: E("path", { class: "reg f-a" }, this.cg), h: E("path", { fill: "url(#pr-hach)", stroke: "none" }, this.cg) }));
    this.pg = [0, 1, 2, 3, 4, 5].map(() => E("path", { class: "k-ink nofill", "stroke-linejoin": "round" }, this.cg));
    this.cv = [0, 1, 2, 3, 4, 5].map(() => E("path", { class: "k-ink nofill", "stroke-width": 3, pathLength: 1000, "stroke-dasharray": "1000 1000", "stroke-linejoin": "round" }, this.cg));
    this.ln = Array.from({ length: 24 }, () => E("line", { class: "k-ink" }, this.cg));
    this.dots = [0, 1, 2, 3, 4].map(() => {
      const gg = E("g", {}, this.cg);
      const h = E("line", { class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 1.6 }, gg), v = E("line", { class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 1.6 }, gg);
      const d = E("circle", { r: 8, class: "s-a" }, gg);
      return { gg, h, v, d };
    });
    this.tP = [0, 1, 2, 3, 4].map(() => fx(g, 0, 0, "", "t-lab2 s-ink pr-halo", "start"));
    this.tX = Array.from({ length: 12 }, () => fx(g, 0, 0, "", "t-lab2 s-ink pr-halo", "start"));
  },
  chemin(c, W, X, Y) {
    const a = Math.max(c.dom[0], W.x0), b = Math.min(c.dom[1], W.x1);
    if (!(b > a)) return "";
    const N = 300, ys = W.y1 - W.y0, lim = 40 * ys;
    let d = "", ouvert = false;
    for (let i = 0; i <= N; i++) {
      const x = a + ((b - a) * i) / N, y = c.fn(x);
      if (!Number.isFinite(y)) { ouvert = false; continue; }
      const yc = Math.max(W.y0 - lim, Math.min(W.y1 + lim, y));
      d += (ouvert ? "L" : "M") + X(x).toFixed(1) + " " + Y(yc).toFixed(1);
      ouvert = true;
    }
    return d;
  },
  /** la région entre g (dessous, 0 par défaut) et f, de a à b */
  region(r, W, X, Y) {
    if (!(r.b > r.a + 1e-9)) return "";
    const N = 90, ys = W.y1 - W.y0, lim = 40 * ys, cl = (y) => Math.max(W.y0 - lim, Math.min(W.y1 + lim, Number.isFinite(y) ? y : 0));
    let top = "", bas = "";
    for (let i = 0; i <= N; i++) {
      const x = r.a + ((r.b - r.a) * i) / N;
      top += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(cl(r.f(x))).toFixed(1);
      const xr = r.b - ((r.b - r.a) * i) / N;
      bas += "L" + X(xr).toFixed(1) + " " + Y(cl(r.g ? r.g(xr) : 0)).toFixed(1);
    }
    return top + bas + "Z";
  },
  render() {
    const p = this.p, f = LIST[p.f] || LIST.arch;
    const W = FEN[p.f](p), fi = (v) => v.toFixed(1);
    const X = (x) => PL.x0 + ((PL.x1 - PL.x0) * (x - W.x0)) / (W.x1 - W.x0), Y = (y) => PL.y1 - ((PL.y1 - PL.y0) * (y - W.y0)) / (W.y1 - W.y0);
    const D = f.draw(p), V = (v) => (typeof v === "number" ? v : p[v] || 0);
    const dedans = (x, y) => x >= W.x0 - 1e-9 && x <= W.x1 + 1e-9 && y >= W.y0 - 1e-9 && y <= W.y1 + 1e-9;
    const tt = (v) => (typeof v === "function" ? v(p) : v);
    this.ti.set(tt(f.titre), tt(f.sous)); setFx(this.xl, f.xl || ""); setFx(this.yl, f.yl || "");
    show(this.ax, W.sans ? 0 : 1);
    // graduations
    const tick = (pool, v, a, s, vert) => {
      let e = pool.get(v);
      if (!e) {
        e = vert
          ? { l: E("line", { y1: 0, y2: 0, class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, etiq(v, s), "t-tick s-dim", "end") }
          : { l: E("line", { y1: PL.y1, y2: PL.y1 + 6, class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, etiq(v, s), "t-tick s-dim", "middle") };
        e.s = s; pool.set(v, e);
      }
      if (vert) { const yy = fi(Y(v)); e.l.setAttribute("x1", PL.x0 - 6); e.l.setAttribute("x2", PL.x0); e.l.setAttribute("y1", yy); e.l.setAttribute("y2", yy); e.t.setAttribute("x", PL.x0 - 12); e.t.setAttribute("y", fi(Y(v) + 5)); }
      else { const xx = fi(X(v)); e.l.setAttribute("x1", xx); e.l.setAttribute("x2", xx); e.t.setAttribute("x", xx); e.t.setAttribute("y", PL.y1 + 28); }
      if (Math.abs(e.s - s) > 1e-12) { e.s = s; setFx(e.t, etiq(v, s)); }
      show(e.l, a); show(e.t, a);
    };
    [[this.gx, graduations(W.x0, W.x1, W.tmx), false], [this.gy, graduations(W.y0, W.y1, W.tmy), true]].forEach(([pool, list, vert]) => {
      const vus = new Set();
      if (!W.sans) list.forEach(({ v, a, s }) => { vus.add(v); tick(pool, v, a, s, vert); });
      pool.forEach((e, k) => { if (!vus.has(k)) { show(e.l, 0); show(e.t, 0); } });
      if (pool.size > 90) pool.forEach((e, k) => { if (!vus.has(k)) { e.l.remove(); e.t.remove(); pool.delete(k); } });
    });
    this.z0x.setAttribute("x1", PL.x0); this.z0x.setAttribute("x2", PL.x1); this.z0x.setAttribute("y1", fi(Y(0))); this.z0x.setAttribute("y2", fi(Y(0))); show(this.z0x, !W.sans && W.y0 < 0 && W.y1 > 0 ? 1 : 0);
    this.z0y.setAttribute("y1", PL.y0); this.z0y.setAttribute("y2", PL.y1); this.z0y.setAttribute("x1", fi(X(0))); this.z0y.setAttribute("x2", fi(X(0))); show(this.z0y, !W.sans && W.x0 < 0 && W.x1 > 0 ? 1 : 0);
    // les régions : un remplissage, puis des hachures
    this.rg.forEach((e, i) => {
      const r = (D.regs || [])[i], v = r ? V(r.vis) : 0;
      if (!r || !(v > 0)) { show(e.f, 0); show(e.h, 0); return; }
      const d = this.region(r, W, X, Y);
      e.f.setAttribute("d", d); e.h.setAttribute("d", d);
      e.f.setAttribute("class", `reg ${r.cls}`);
      show(e.f, v); show(e.h, r.hach ? v * 0.55 : 0);
    });
    // les polygones (triangles, rectangles, la copie étirée)
    this.pg.forEach((el, i) => {
      const q = (D.polys || [])[i], v = q ? V(q.vis) : 0;
      if (!q || !(v > 0)) { show(el, 0); return; }
      el.setAttribute("d", q.sub.map((s) => "M" + s.map(([x, y]) => `${X(x).toFixed(1)} ${Y(y).toFixed(1)}`).join("L") + "Z").join(""));
      el.setAttribute("class", q.cls); el.setAttribute("stroke-width", q.w); el.setAttribute("stroke-dasharray", q.dash || "none");
      show(el, v);
    });
    // les courbes
    this.cv.forEach((el, i) => {
      const c = (D.courbes || [])[i];
      if (!c) { show(el, 0); return; }
      el.setAttribute("d", this.chemin(c, W, X, Y));
      el.setAttribute("class", `${c.cls} nofill`); el.setAttribute("stroke-width", c.w);
      el.setAttribute("stroke-dasharray", "1000 1000"); el.setAttribute("pathLength", 1000);
      const v = V(c.vis); el.style.strokeDashoffset = 1000 * (1 - v); show(el, v > 0 ? 1 : 0);
    });
    // les traits : verticales, tangentes, cotes
    this.ln.forEach((el, i) => {
      const l = (D.lines || [])[i], v = l ? V(l.vis) : 0;
      if (!l || !(v > 0)) { show(el, 0); return; }
      let a;
      if (l.at) a = l.at(X, Y);
      else if (l.pt) { const [x0, y0] = l.pt; a = [X(x0 - l.half), Y(y0 - l.m * l.half), X(x0 + l.half), Y(y0 + l.m * l.half)]; }
      else if (l.h != null) a = [PL.x0, Y(l.h), PL.x1, Y(l.h)];
      else a = [PL.x0, PL.y0, PL.x1, PL.y1];
      el.setAttribute("x1", fi(a[0])); el.setAttribute("y1", fi(a[1])); el.setAttribute("x2", fi(a[2])); el.setAttribute("y2", fi(a[3]));
      el.setAttribute("class", l.cls); el.setAttribute("stroke-width", l.w); el.setAttribute("stroke-dasharray", l.dash || "none");
      show(el, v);
    });
    // les points, leurs pointillés et leurs étiquettes
    const pts = D.pts || [];
    this.dots.forEach((q, i) => {
      const pt = pts[i], t = this.tP[i], v = pt ? V(pt.vis) : 0;
      if (!pt || !(v > 0) || !dedans(pt.x, pt.y)) { show(q.gg, 0); show(t, 0); return; }
      const cx = X(pt.x), cy = Y(pt.y);
      q.d.setAttribute("cx", fi(cx)); q.d.setAttribute("cy", fi(cy));
      q.d.setAttribute("class", "s-a");
      const dr = pt.drop || "";
      q.h.setAttribute("x1", PL.x0); q.h.setAttribute("x2", fi(cx)); q.h.setAttribute("y1", fi(cy)); q.h.setAttribute("y2", fi(cy)); show(q.h, dr.includes("y") ? 1 : 0);
      q.v.setAttribute("x1", fi(cx)); q.v.setAttribute("x2", fi(cx)); q.v.setAttribute("y1", fi(cy)); q.v.setAttribute("y2", PL.y1); show(q.v, dr.includes("x") ? 1 : 0);
      show(q.gg, v);
      setFx(t, pt.lab || ""); t.setAttribute("text-anchor", pt.anc || "start"); t.setAttribute("x", fi(cx + (pt.dx || 0))); t.setAttribute("y", fi(cy + (pt.dy || 0)));
      show(t, pt.lab ? v : 0);
    });
    // les étiquettes libres
    const tx = D.tx || [];
    this.tX.forEach((t, i) => {
      const e = tx[i], v = e ? V(e.vis) : 0;
      if (!e || !e.txt || !(v > 0)) { show(t, 0); return; }
      setFx(t, e.txt); t.setAttribute("class", e.cls || "t-lab2 s-ink pr-halo");
      t.setAttribute("text-anchor", e.anc || "start");
      let x, y;
      if (e.at) { x = X(e.at[0]) + (e.dx || 0); y = Y(e.at[1]) + (e.dy || 0); }
      else if (e.lect) { x = W.x0 < 0 && W.x1 > 0 ? X(0) + 22 : PL.x0 + 22; y = PL.y0 + 34 + (e.row || 0) * 34; }
      else if (e.br) { x = PL.x1 - 22; y = PL.y1 - 22 - (e.row || 0) * 34; t.setAttribute("text-anchor", "end"); }
      else { x = e.px[0]; y = e.px[1]; }
      t.setAttribute("x", fi(x)); t.setAttribute("y", fi(y));
      show(t, v);
    });
  },
});
}
