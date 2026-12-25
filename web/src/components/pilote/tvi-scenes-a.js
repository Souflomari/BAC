/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le théorème des valeurs intermédiaires », première partie : le rappel (`savoir`, copie
 * adaptée de celle de la leçon « Les limites ») et la figure-clé `courbe`, un repère, une liste fermée
 * de figures et, pour chacune, ce qu'elle dessine : des courbes (trois emplacements), des points avec
 * pointillés, un cercle vide, des droites, une bande verticale (un intervalle d'abscisses), un segment
 * épais sur l'axe des ordonnées (l'image d'un intervalle), des signes et des étiquettes.
 *
 * `courbe` est une copie adaptée de `lim` (limites-scenes-a.js) : mêmes graduations en fondu, mêmes
 * courbes à trois emplacements, mêmes points. Adaptés : la bande verticale, le segment d'image, le
 * croisement de deux courbes (abscisse calculée par dichotomie dans les outils), la fenêtre qui se
 * resserre autour d'une bande (dichotomie). Aucune couleur écrite en dur : les classes de pilote.css
 * seulement. Tous les nombres viennent de tvi-outils.js.
 */
import * as T from "./tvi-outils";

const { fr, ent, FEN, NICE } = T;

export function scenesA(ctx, O) {
const { E, clamp, show, scene, defs } = ctx;
const { fx, setFx, titre } = O;

/* ---------- 1. ce qu'il faut savoir : un test sur la continuité en un point ---------- */
scene("savoir", {
  p: { q: 0, qr: 0, r1: 0, r2: 0, r3: 0 },
  build(g) {
    this.ti = titre(g, "Ce qu’il faut savoir", "la continuité en un point");
    this.ti.S.setAttribute("y", 108);
    this.qg = E("g", {}, g);
    fx(this.qg, 500, 300, `*f*(*x*) = ${T.SAV.tex.g} si *x* < ${T.SAV.a}`, "t-big2 s-ink", "middle");
    fx(this.qg, 500, 344, `*f*(*x*) = ${T.SAV.tex.d} si *x* ≥ ${T.SAV.a}`, "t-big2 s-ink", "middle");
    fx(this.qg, 500, 416, `continue au point ${T.SAV.a} :`, "t-big2 s-ink", "end");
    this.qm = fx(this.qg, 520, 416, "?", "t-big2 s-ink");
    this.qa = fx(this.qg, 520, 416, "oui", "t-big2 s-a");
    const L = [["continue en *a* : lim_{*x*→*a*} *f*(*x*) = *f*(*a*)", "la limite et la valeur coïncident"],
      ["en un point de jonction : les deux limites latérales et *f*(*a*)", "trois nombres à comparer"],
      ["polynômes, quotients de polynômes, √ : continus là où ils sont définis", "admis"]];
    this.rs = L.map(([a, b], i) => { const rg = E("g", {}, g), y = 380 + i * 92; fx(rg, 500, y, a, "t-lab2 s-ink", "middle"); fx(rg, 500, y + 34, b, "t-lab s-dim", "middle"); return rg; });
  },
  render() {
    const p = this.p;
    show(this.qg, p.q); show(this.qm, 1 - p.qr); show(this.qa, p.qr);
    this.qg.setAttribute("transform", `translate(0 ${(-p.r1 * 130).toFixed(1)})`);
    [p.r1, p.r2, p.r3].forEach((v, i) => show(this.rs[i], v));
  },
});

/* ---------- la figure-clé : un repère et une liste fermée de figures ---------- */
const PL = { x0: 190, x1: 930, y0: 150, y1: 570 };           // le cadre du repère, en unités de la toile
E("rect", { x: PL.x0, y: PL.y0, width: PL.x1 - PL.x0, height: PL.y1 - PL.y0 }, E("clipPath", { id: "tvi-clip" }, defs));

// les graduations : un pas parmi 1, 2, 5 × 10^k, qui paraît en fondu quand il a de la place (3 à 9 graduations)
const PAS = []; for (let e = -6; e <= 3; e++) NICE.forEach((m) => PAS.push(+(m * 10 ** e).toPrecision(6)));
function graduations(lo, hi, tmax = 8.5) {
  const span = hi - lo, out = new Map();
  let fin = 0;                                                  // la plus forte visibilité des pas plus fins : un pas plus grossier s'efface devant lui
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
const P = (x, y, vis, o = {}) => ({ x, y, vis, ...o });
const TX = (txt, vis, o = {}) => ({ txt, vis, ...o });
const LN = (spec, vis, o = {}) => ({ ...spec, vis, ...o });
const AB = (p) => [P(T.A.x, T.A.y, "p1", { lab: "A(0 ; −2)".replace("0 ; −2", `${ent(T.A.x)} ; ${ent(T.A.y)}`), dx: 16, dy: 34, drop: "x" }), P(T.B.x, T.B.y, "p2", { lab: `B(${ent(T.B.x)} ; ${ent(T.B.y)})`, dx: -14, dy: -16, anc: "end", drop: "x" })];
const fnoms = { x: "*x*", y: "*y*" };
/** les croisements des deux trajets du sentier à l'état p */
const croisSentier = (p) => T.croisements((t) => T.mDt(t, p.dt), (t) => T.n1(t, p.r));
const cranProche = (r) => T.CRANS_R.reduce((m, v, i) => (Math.abs(v - r) < Math.abs(T.CRANS_R[m] - r) ? i : m), 0);

const LIST = {
  sentier: { titre: "Le sentier", sous: "Deux jours, un sentier", xl: "*t* (h)", yl: "distance (km)",
    draw(p) {
      const cr = croisSentier(p);
      return {
        courbes: [C((t) => T.mDt(t, p.dt), "c1", { dom: [T.SENT.t0, T.SENT.t1] }), C((t) => T.n1(t, p.r), "c2", { dom: [T.SENT.t0, T.SENT.t1], cls: "k-a" })],
        // l'heure d'un croisement unique se lit au pied du pointillé, hors des courbes ; le demi-tour se marque à son creux
        pts: [...cr.map((c) => P(c.t, c.y, "cx", { drop: "xy", lab: cr.length === 1 ? T.heure(c.t) : "", lv: "lect", dx: 10, ly: -16 })),
          P(T.DEMI_TOUR.redescend, T.mDt(T.DEMI_TOUR.redescend, p.dt), "lab", { hole: "dim" }),
          P(T.DEMI_TOUR.repart, T.mDt(T.DEMI_TOUR.repart, p.dt), "lab", { hole: "dim", lab: "demi-tour", dx: 0, dy: 46, anc: "middle" })],
        // chaque nom se pose dans l'espace qui sépare les deux courbes, à l'écart du croisement
        tx: [TX("premier jour", "c1", { at: [16.8 - 3.9 * clamp(p.dt || 0, 0, 1), (T.mDt(16, 0) + T.n1(16, p.r)) / 2 + (1 - (T.mDt(16, 0) + T.n1(16, p.r)) / 2) * clamp(p.dt || 0, 0, 1)], dx: 0, dy: 0, anc: "end" }),
          TX("second jour", "c2", { at: [9.2, (T.mDt(9.8, 0) + T.n1(9.8, p.r)) / 2], dx: 0, dy: 0, anc: "start", cls: "t-lab2 s-a tv-halo" }),
          TX(`second jour : ${T.R_TXT[cranProche(p.r)]}`, "cur", { px: [560, PL.y1 + 56], anc: "middle", cls: "t-lab2 s-a tv-halo" })],
      };
    } },
  dif: { titre: "Retour au sentier", sous: "la différence des deux distances", xl: "*t* (h)", yl: "*d* (km)",
    draw(p) {
      const c = T.CROIS_PARI;
      return {
        courbes: [C(T.D_PAS.fn, "c1", { dom: [T.SENT.t0, T.SENT.t1] }), C(T.m1, "c2", { dom: [T.SENT.t0, T.SENT.t1], cls: "k-dim", w: 2.5 }), C((t) => T.n1(t, T.R_PARI), "c3", { dom: [T.SENT.t0, T.SENT.t1], cls: "k-dim", w: 2.5 })],
        pts: [P(T.SENT.t0, T.D_PAS.a, "p1", { lab: `*d*(${ent(T.SENT.t0)}) = ${ent(T.D_PAS.a)}`, dx: 8, dy: -38, drop: "x" }),
          P(T.SENT.t1, T.D_PAS.b, "p2", { lab: `*d*(${ent(T.SENT.t1)}) = ${ent(T.D_PAS.b)}`, dx: -16, dy: -14, anc: "end", drop: "x" }),
          P(c.t, 0, "z", { lab: T.heure(c.t), dx: 14, dy: 34, drop: "x" }),
          P(c.t, c.y, "cx", { lab: `à ${fr(c.y, 1)}${T.NB}km du village`, dx: -56, dy: 5, anc: "end", drop: "x" })],
        tx: [TX("1er jour", "c2", { at: [8.4, 3.2], dx: 0, dy: 0, anc: "start", cls: "t-lab s-dim tv-halo" }),
          TX("2nd jour", "c3", { at: [17, 0], dx: -10, dy: 28, anc: "end", cls: "t-lab s-dim tv-halo" })],
      };
    } },
  saut: { titre: "Une fonction sur [0 ; 4]", sous: `*f*(0) = ${ent(T.A.y)} ; *f*(4) = ${ent(T.B.y)}`, xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fSautG, "c1", { dom: [T.A.x, T.SAUT.x0] }), C(T.fSautD, "c2", { dom: [T.SAUT.x0, T.B.x] }), C(T.fLisse, "c3", { dom: [T.A.x, T.B.x] })],
        pts: [...AB(), P(T.SAUT.x0, T.SAUT.gauche, "p3", { hole: true }), P(T.SAUT.x0, T.SAUT.droite, "p4")],
        tx: [TX(`le trait se lève en ${ent(T.SAUT.x0)}`, "lab", { at: [T.SAUT.x0, (T.SAUT.gauche + T.SAUT.droite) / 2], dx: 18, dy: 6 }),
          TX("d’un seul trait", "lect", { at: [0.6, 2.6], dx: 0, dy: 0 })],
      };
    } },
  boite: { titre: "Trois fonctions", sous: `sur [${ent(T.BOITE.a)} ; ${ent(T.BOITE.b)}]`, xl: "*x*", yl: "*y*",
    draw() {
      return { courbes: [C(T.fV, "c1", { dom: [T.BOITE.a, T.BOITE.b] })], band: { a: T.BOITE.a, b: T.BOITE.b, vis: "bd" }, tx: [TX("v", "c1", { at: [T.BOITE.a, T.fV(T.BOITE.a)], dx: 18, dy: -12 })] };
    } },
  lisse: { titre: "D’un seul trait", sous: "*f* continue sur [0 ; 4]", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fLisse, "c1", { dom: [T.A.x, T.B.x] })],
        lines: [LN({ h: T.K_ENTRE }, "l1", { dash: "9 7", cls: "k-ink" })],
        pts: [...AB(), P(T.C_ENTRE, T.K_ENTRE, "p3", { drop: "xy", lab: "*c*", dx: 14, dy: 34 })],
        tx: [TX(`*y* = ${ent(T.K_ENTRE)}`, "l1", { px: [PL.x1 - 14, 0], anc: "end", ay: T.K_ENTRE, dy: -14 })],
      };
    } },
  cub: { titre: "1817 : Bolzano", sous: (p) => (p.rv2 > 0.5 ? "le titre, complété" : "un titre à compléter"), xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fCub, "c1", { dom: [T.A.x, T.B.x] })],
        lines: [LN({ h: T.K_TVI }, "l1", { dash: "9 7" })],
        pts: [...AB(), ...T.CUB.r.map((r, i) => P(r, 0, "p3", { drop: "x" }))],
        tx: [TX("*f*(*a*)", "lect", { at: [T.A.x, T.A.y], dx: -14, dy: 6, anc: "end" }), TX("*f*(*b*)", "lect", { at: [T.B.x, T.B.y], dx: 16, dy: 6 }), TX("*k*", "l1", { px: [PL.x1 - 14, 0], anc: "end", ay: T.K_TVI, dy: -14 }),
          TX("wenigstens eine reelle Wurzel", "rv1", { px: [440, PL.y0 + 36], anc: "middle", cls: "t-lab2 s-ink tv-halo" }),
          TX("au moins une racine réelle", "rv2", { px: [440, PL.y0 + 72], anc: "middle", cls: "t-lab2 s-a tv-halo" }),
          TX("3 solutions", "lab", { at: [(T.CUB.r[0] + T.CUB.r[1]) / 2 + 0.55, 1.6], anc: "middle" })],
      };
    } },
  mono: { titre: "Strictement croissante", sous: "*f* continue sur [0 ; 4]", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fCub, "c1", { dom: [T.A.x, T.B.x], cls: "k-dim", w: 2.5 }), C(T.fLisse, "c2", { dom: [T.A.x, T.B.x] })],
        pts: [...AB(), P(T.Z_MONO, 0, "p3", { drop: "x" })],
        tx: [],
      };
    } },
  tab: { titre: "Un tableau de variations", sous: `*f* continue sur [${ent(T.TAB.a)} ; ${ent(T.TAB.b)}]`, xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fTab, "c1", { dom: [T.TAB.a, T.TAB.b] })],
        lines: [LN({ h: T.TAB.k }, "l1", { dash: "9 7" })],
        pts: [P(T.TAB.a, T.TAB.ya, "p1", { lab: `(${ent(T.TAB.a)} ; ${ent(T.TAB.ya)})`, dx: 16, dy: -12, drop: "x" }), P(T.TAB.b, T.TAB.yb, "p2", { lab: `(${ent(T.TAB.b)} ; ${ent(T.TAB.yb)})`, dx: -24, dy: 6, anc: "end", drop: "x" }), P(T.C_TAB, T.TAB.k, "p3", { drop: "xy" })],
        tx: [TX(`*y* = ${ent(T.TAB.k)}`, "l1", { px: [PL.x1 - 14, 0], anc: "end", ay: T.TAB.k, dy: -14 })],
      };
    } },
  dec: { titre: "Strictement décroissante", sous: `*f* continue sur [${ent(T.DEC.a)} ; ${ent(T.DEC.b)}]`, xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fDec, "c1", { dom: [T.DEC.a, T.DEC.b] })],
        pts: [P(T.DEC.a, T.DEC.ya, "p1", { lab: `(${ent(T.DEC.a)} ; ${ent(T.DEC.ya)})`, dx: 16, dy: -12, drop: "x" }), P(T.DEC.b, T.DEC.yb, "p2", { lab: `(${ent(T.DEC.b)} ; ${ent(T.DEC.yb)})`, dx: 16, dy: -14, drop: "x" })],
        seg: { y0: T.DEC.yb, y1: T.DEC.ya, vis: "sg" },
        tx: [],
      };
    } },
  parab: { titre: "*q*(*x*) = *x*^{2}", sous: `sur [${ent(T.PARAB.a)} ; ${ent(T.PARAB.b)}]`, xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fParab, "c1", { dom: [T.PARAB.a, T.PARAB.b] })],
        band: { a: T.PARAB.a, b: T.PARAB.b, vis: "bd" },
        pts: [P(T.PARAB.a, T.PARAB.ya, "p1", { lab: `(${ent(T.PARAB.a)} ; ${ent(T.PARAB.ya)})`, dx: -14, dy: 8, anc: "end" }), P(T.PARAB.b, T.PARAB.yb, "p2", { lab: `(${ent(T.PARAB.b)} ; ${ent(T.PARAB.yb)})`, dx: 16, dy: -12 }), P(0, T.fParab(0), "p3", { lab: "", drop: "x" })],
        seg: { y0: T.PARAB.min, y1: T.PARAB.max, vis: "sg" },
        tx: [],
      };
    } },
  ouv: { titre: "Un intervalle ouvert", sous: "*f*(*x*) = 2 − 1/*x* sur ]0 ; +∞[", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fOuv, "c1", { dom: [0, Infinity] })],
        lines: [LN({ h: T.OUV.l }, "l1", { dash: "9 7" }), LN({ h: 0 }, "l2", { dash: "9 7" })],
        pts: [P(Z_OUV_X(), 0, "p2", { drop: "x", lab: `(${fr(T.Z_OUV, 1)} ; 0)`, dx: 16, dy: 34 })],
        seg: { y0: -Infinity, y1: T.OUV.l, open1: true, vis: "sg" },
        tx: [TX(`*y* = ${ent(T.OUV.l)}`, "l1", { px: [PL.x1 - 14, 0], anc: "end", ay: T.OUV.l, dy: -14 }), TX("*y* = 0", "l2", { px: [PL.x1 - 14, 0], anc: "end", ay: 0, dy: 30 })],
      };
    } },
  fx: { titre: "*f*(*x*) = *x*", sous: `*f* continue sur [${ent(T.FX.a)} ; ${ent(T.FX.b)}]`, xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fFx, "c1", { dom: [T.FX.a, T.FX.b] })],
        lines: [LN({ a: 1, b: 0 }, "l1", { cls: "k-a", w: 2.5 })],
        pts: [P(T.FX.a, T.FX.fa, "p1", { lab: `(${ent(T.FX.a)} ; ${fr(T.FX.fa, 1)})`, dx: 16, dy: -12, drop: "x" }), P(T.FX.b, T.FX.fb, "p2", { lab: `(${ent(T.FX.b)} ; ${fr(T.FX.fb, 1)})`, dx: 16, dy: -8, anc: "start", drop: "x" }), P(T.ALPHA_FX, T.ALPHA_FX, "p3", { drop: "xy", lab: "(α ; α)", dx: 16, dy: 34 })],
        tx: [TX("*y* = *x*", "l1", { at: [1.02, 1.0], dx: 10, dy: 24, anc: "start" })],
      };
    } },
  sgn: { titre: "Le signe", sous: "*s* continue sur ℝ", xl: "*x*", yl: "*y*",
    draw() {
      const a = T.ALPHA_SGN;
      return {
        courbes: [C(T.fSgn, "c1")],
        pts: [P(a, 0, "p1", { lab: "α", dx: 10, dy: 34, drop: "x" })],
        tx: [TX("+", "sgn", { at: [a - 1.3, 0], dy: -24, anc: "middle", cls: "t-big2 s-a tv-halo" }), TX("−", "sgn", { at: [a + 1.3, 0], dy: 44, anc: "middle", cls: "t-big2 s-a tv-halo" })],
      };
    } },
  g3: { titre: "Encadrer α", sous: "*g*(*x*) = *x*^{3} + *x* − 1", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fG3, "c1")],
        band: { a: T.G3.lo, b: T.G3.hi, vis: "bd" },
        pts: [P(T.G3.a, T.G3.ga, "p1", { lab: `*g*(${ent(T.G3.a)}) = ${ent(T.G3.ga)}`, dx: 16, dy: 34 }),
          P(T.G3.lo, T.G3.glo, "p2", { lab: `*g*(${fr(T.G3.lo, 1)}) = ${fr(T.G3.glo, 3)}`, dx: 16, dy: 70, anc: "start" }),
          P(T.G3.hi, T.G3.ghi, "p3", { lab: `*g*(${fr(T.G3.hi, 1)}) = ${fr(T.G3.ghi, 3)}`, dx: 14, dy: 30 }),
          P(T.G3.b, T.G3.gb, "p4", { lab: `*g*(${ent(T.G3.b)}) = ${ent(T.G3.gb)}`, dx: -16, dy: 8, anc: "end" }),
          P(T.ALPHA_G3, 0, "p5", { lab: "α", dx: 0, dy: 40, anc: "middle" })],
        tx: [],
      };
    } },
  p3: { titre: "Couper en deux", sous: "*p*(*x*) = *x*^{3} + 2*x* − 2 sur [0 ; 1]", xl: "*x*", yl: "*y*",
    draw(p) {
      const i = clamp(Math.round(p.n), 0, T.N_DICHO), D = T.DICHO[i], i0 = Math.floor(clamp(p.n, 0, T.N_DICHO)), i1 = Math.min(T.N_DICHO, i0 + 1), t = clamp(p.n, 0, T.N_DICHO) - i0;
      const a = T.DICHO[i0].a + (T.DICHO[i1].a - T.DICHO[i0].a) * t, b = T.DICHO[i0].b + (T.DICHO[i1].b - T.DICHO[i0].b) * t;
      const lect = [`[${fr(D.a, 4)} ; ${fr(D.b, 4)}]`, `largeur 1/2^{${i}} ${i <= 4 ? "=" : "≈"} ${fr(T.dichoLarg(i), 4)}`, D.m == null ? "" : `*m* = ${fr(D.m, 4)} : *p*(*m*) ${D.pm < 0 ? "< 0" : "> 0"}`];
      return {
        courbes: [C(T.fP3, "c1")],
        band: { a, b, vis: "bd" },
        pts: [P(T.P3.a, T.P3.pa, "p1", { lab: `*p*(${ent(T.P3.a)}) = ${ent(T.P3.pa)}`, dx: 16, dy: -12 }), P(T.P3.b, T.P3.pb, "p2", { lab: `*p*(${ent(T.P3.b)}) = ${ent(T.P3.pb)}`, dx: -16, dy: 34, anc: "end" }),
          P(T.DICHO[1].m, T.DICHO[1].pm, "p3", { lab: `*p*(${fr(T.DICHO[1].m, 1)}) = ${fr(T.DICHO[1].pm, 3)}`, dx: 14, dy: 34 }),
          ...(D.m != null ? [P(D.m, D.pm, "pm", { lab: "", drop: "x" })] : [])],
        tx: lect.map((s, k) => TX(s, "cur", { px: [PL.x0 + 18, PL.y0 + 32 + k * 30], k })),
      };
    } },
  rappel: { titre: "Les hypothèses", sous: `*f* continue sur [${ent(T.RAPPEL.a)} ; ${ent(T.RAPPEL.b)}]`, xl: "*x*", yl: "*y*",
    draw() {
      // deux valeurs, aucune courbe : la figure ne dit pas ce que fait *f* entre les deux
      return {
        courbes: [],
        pts: [P(T.RAPPEL.a, T.RAPPEL.fa, "p1", { lab: `(${ent(T.RAPPEL.a)} ; ${ent(T.RAPPEL.fa)})`, dx: 16, dy: -12, drop: "x" }), P(T.RAPPEL.b, T.RAPPEL.fb, "p2", { lab: `(${ent(T.RAPPEL.b)} ; ${ent(T.RAPPEL.fb)})`, dx: -16, dy: 34, anc: "end", drop: "x" })],
        tx: [],
      };
    } },
  bac21e: { titre: "Bac 2021, session normale", sous: "Exercice 1, question 2", xl: "*x*", yl: "*y*",
    draw() { return { courbes: [C(T.fH, "c1", { dom: [-1, 0] })], pts: [P(T.Z_H, 0, "p1", { drop: "x" })], tx: [] }; } },
  bac24: { titre: "Bac 2024, session normale", sous: "Problème, partie II, question 3-c", xl: "*x*", yl: "*y*",
    draw() { return { courbes: [C(T.fB24, "c1", { dom: [-1, 0] })], pts: [P(T.Z_B24, 0, "p1", { drop: "x" })], tx: [] }; } },
  sm24: { titre: "Bac 2024, filière SM", sous: "Session normale, exercice 1, question 7", xl: "*x*", yl: "*y*",
    draw() {
      return {
        courbes: [C(T.fSM24, "c1", { dom: [1, 2] })],
        lines: [LN({ a: 1, b: -1 }, "l1", { cls: "k-a", w: 2.5 })],
        pts: [P(T.Z_SM24, T.fSM24(T.Z_SM24), "p1", { drop: "x", lab: "*a*", lv: "p1", dx: 0, dy: -18, anc: "middle" })],
        tx: [TX("*y* = *f*(*x*)", "l1", { at: [1.75, T.fSM24(1.75)], dx: 0, dy: 62, anc: "start" }), TX("*y* = *x* − 1", "l1", { at: [1.85, 0.85], dx: -14, dy: -8, anc: "end" })],
      };
    } },
};
function Z_OUV_X() { return T.Z_OUV; }
LIST.ouv2 = { ...LIST.ouv, titre: "Une équation", sous: "*f*(*x*) = 0 sur ]0 ; +∞[" };
// la fenêtre de chaque figure doit exister (outils) : la liste ne se contredit pas
Object.keys(LIST).forEach((k) => { if (!FEN[k === "ouv2" ? "ouv" : k]) throw new Error("courbe : pas de fenêtre pour " + k); });

scene("courbe", {
  p: { f: "sentier", c1: 0, c2: 0, c3: 0, p1: 0, p2: 0, p3: 0, p4: 0, p5: 0, pm: 0, l1: 0, l2: 0, sg: 0, bd: 0, sgn: 0, rv1: 0, rv2: 0, lab: 0, lect: 0, cx: 0, cur: 0, z: 0, r: 2, dt: 0, n: 0, zn: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    // au téléphone, titre et sous-titre montent à 11 px réels et se touchent à 28 unités d'écart : un peu d'air entre les deux
    this.ti.S.setAttribute("y", 108);
    this.ti2 = fx(g, 500, 138, "", "t-sous", "middle");
    this.ax = E("g", {}, g);
    E("line", { x1: PL.x0, x2: PL.x1, y1: PL.y1, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.axL = E("line", { x1: PL.x0, x2: PL.x0, y1: PL.y0, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.xl = fx(this.ax, PL.x1, PL.y1 + 56, "", "t-lab s-dim", "end");
    this.yl = fx(this.ax, PL.x0 - 4, PL.y0 - 14, "", "t-lab s-dim", "start");
    this.gx = new Map(); this.gy = new Map();
    this.gr = E("g", {}, this.ax);
    this.cg = E("g", { "clip-path": "url(#tvi-clip)" }, g);
    this.z0x = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.5 }, this.cg);
    this.z0y = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.5 }, this.cg);
    this.band = E("rect", { class: "s-a tv-zone", stroke: "none" }, this.cg);
    this.cv = [0, 1, 2].map(() => E("path", { class: "k-ink nofill", "stroke-width": 3, pathLength: 1000, "stroke-dasharray": "1000 1000", "stroke-linejoin": "round" }, this.cg));
    this.ln = [0, 1].map(() => E("line", { class: "k-ink", "stroke-dasharray": "9 7", "stroke-width": 2 }, this.cg));
    this.sgL = E("line", { class: "k-a", "stroke-width": 12, "stroke-linecap": "butt" }, this.cg);
    this.sgE = [0, 1].map(() => E("circle", { r: 9, class: "s-a" }, this.cg));
    this.dots = [0, 1, 2, 3, 4, 5, 6, 7].map(() => {
      const gg = E("g", {}, this.cg);
      const h = E("line", { class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 1.6 }, gg), v = E("line", { class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 1.6 }, gg);
      const d = E("circle", { r: 8, class: "s-a" }, gg);
      return { gg, h, v, d };
    });
    this.tP = [0, 1, 2, 3, 4, 5, 6, 7].map(() => fx(g, 0, 0, "", "t-lab2 s-ink tv-halo", "start"));
    this.tX = [0, 1, 2, 3, 4, 5].map(() => fx(g, 0, 0, "", "t-lab2 s-ink tv-halo", "start"));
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
  render() {
    const p = this.p, f = LIST[p.f] || LIST.sentier, W = FEN[p.f === "ouv2" ? "ouv" : p.f](p.f === "p3" ? { n: p.zn } : p), fi = (v) => v.toFixed(1);
    const X = (x) => PL.x0 + ((PL.x1 - PL.x0) * (x - W.x0)) / (W.x1 - W.x0), Y = (y) => PL.y1 - ((PL.y1 - PL.y0) * (y - W.y0)) / (W.y1 - W.y0);
    const D = f.draw(p), dedans = (x, y) => x >= W.x0 - 1e-9 && x <= W.x1 + 1e-9 && y >= W.y0 - 1e-9 && y <= W.y1 + 1e-9;
    this.ti.set(f.titre, typeof f.sous === "function" ? f.sous(p) : f.sous); setFx(this.ti2, f.sous2 || "");
    setFx(this.xl, f.xl); setFx(this.yl, f.yl); show(this.yl, 1);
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
      list.forEach(({ v, a, s }) => { vus.add(v); tick(pool, v, a, s, vert); });
      pool.forEach((e, k) => { if (!vus.has(k)) { show(e.l, 0); show(e.t, 0); } });
      if (pool.size > 90) pool.forEach((e, k) => { if (!vus.has(k)) { e.l.remove(); e.t.remove(); pool.delete(k); } });
    });
    show(this.axL, 1);
    this.z0x.setAttribute("x1", PL.x0); this.z0x.setAttribute("x2", PL.x1); this.z0x.setAttribute("y1", fi(Y(0))); this.z0x.setAttribute("y2", fi(Y(0))); show(this.z0x, W.y0 < 0 && W.y1 > 0 ? 1 : 0);
    this.z0y.setAttribute("y1", PL.y0); this.z0y.setAttribute("y2", PL.y1); this.z0y.setAttribute("x1", fi(X(0))); this.z0y.setAttribute("x2", fi(X(0))); show(this.z0y, W.x0 < 0 && W.x1 > 0 ? 1 : 0);
    // la bande verticale
    if (D.band) { const x0 = X(D.band.a), x1 = X(D.band.b); this.band.setAttribute("x", fi(Math.min(x0, x1))); this.band.setAttribute("width", fi(Math.max(Math.abs(x1 - x0), 2))); this.band.setAttribute("y", PL.y0); this.band.setAttribute("height", PL.y1 - PL.y0); show(this.band, p[D.band.vis]); } else show(this.band, 0);
    // les courbes
    this.cv.forEach((el, i) => {
      const c = (D.courbes || [])[i];
      if (!c) { show(el, 0); return; }
      el.setAttribute("d", this.chemin(c, W, X, Y));
      el.setAttribute("class", `${c.cls} nofill`); el.setAttribute("stroke-width", c.w);
      el.setAttribute("stroke-dasharray", "1000 1000"); el.setAttribute("pathLength", 1000);
      const v = p[c.vis]; el.style.strokeDashoffset = 1000 * (1 - v); show(el, v > 0 ? 1 : 0);
    });
    // les droites
    this.ln.forEach((el, i) => {
      const l = (D.lines || [])[i];
      if (!l) { show(el, 0); return; }
      let ax, ay, bx, by;
      if (l.h != null) { ax = W.x0; bx = W.x1; ay = by = l.h; } else { ax = W.x0; bx = W.x1; ay = l.a * ax + l.b; by = l.a * bx + l.b; }
      el.setAttribute("x1", fi(X(ax))); el.setAttribute("x2", fi(X(bx))); el.setAttribute("y1", fi(Y(ay))); el.setAttribute("y2", fi(Y(by)));
      el.setAttribute("class", l.cls || "k-ink"); el.setAttribute("stroke-width", l.w || 2); el.setAttribute("stroke-dasharray", l.dash || "none");
      show(el, p[l.vis]);
    });
    // le segment de l'image sur l'axe des ordonnées
    const S = D.seg;
    if (S) {
      const yb = Math.max(W.y0, S.y0 === -Infinity ? W.y0 : S.y0), yh = Math.min(W.y1, S.y1), x = fi(X(0));
      this.sgL.setAttribute("x1", x); this.sgL.setAttribute("x2", x); this.sgL.setAttribute("y1", fi(Y(yh))); this.sgL.setAttribute("y2", fi(Y(yb)));
      show(this.sgL, p[S.vis]);
      [[yb, S.y0 === -Infinity || S.open0], [yh, S.open1]].forEach(([y, ouvert], i) => {
        const e = this.sgE[i]; e.setAttribute("cx", x); e.setAttribute("cy", fi(Y(y)));
        e.setAttribute("class", ouvert ? "s-bg k-a" : "s-a"); e.setAttribute("stroke-width", ouvert ? 4 : 0);
        show(e, S.y0 === -Infinity && i === 0 ? 0 : p[S.vis]);
      });
    } else { show(this.sgL, 0); this.sgE.forEach((e) => show(e, 0)); }
    // les points, leurs pointillés et leurs étiquettes
    const pts = D.pts || [];
    this.dots.forEach((q, i) => {
      const pt = pts[i], t = this.tP[i];
      if (!pt || !dedans(pt.x, pt.y)) { show(q.gg, 0); show(t, 0); return; }
      const cx = X(pt.x), cy = Y(pt.y), v = p[pt.vis];
      q.d.setAttribute("cx", fi(cx)); q.d.setAttribute("cy", fi(cy));
      q.d.setAttribute("class", pt.hole === "dim" ? "s-bg k-dim" : pt.hole ? "s-bg k-a" : "s-a"); q.d.setAttribute("stroke-width", pt.hole ? 4 : 0);
      const dr = pt.drop || "";
      q.h.setAttribute("x1", PL.x0); q.h.setAttribute("x2", fi(cx)); q.h.setAttribute("y1", fi(cy)); q.h.setAttribute("y2", fi(cy)); show(q.h, dr.includes("y") ? 1 : 0);
      q.v.setAttribute("x1", fi(cx)); q.v.setAttribute("x2", fi(cx)); q.v.setAttribute("y1", fi(cy)); q.v.setAttribute("y2", PL.y1); show(q.v, dr.includes("x") ? 1 : 0);
      show(q.gg, v);
      setFx(t, pt.lab || ""); t.setAttribute("text-anchor", pt.anc || "start"); t.setAttribute("x", fi(cx + (pt.dx || 0))); t.setAttribute("y", fi(pt.ly != null ? PL.y1 + pt.ly : cy + (pt.dy || 0)));
      show(t, pt.lab ? p[pt.lv || pt.vis] : 0);
    });
    // les étiquettes libres
    const tx = D.tx || [];
    this.tX.forEach((t, i) => {
      const e = tx[i];
      if (!e) { show(t, 0); return; }
      setFx(t, e.txt); t.setAttribute("class", e.cls || (e.px && !e.at ? "t-lab2 s-ink tv-halo" : "t-lab2 s-ink tv-halo"));
      t.setAttribute("text-anchor", e.anc || "start");
      let x, y;
      if (e.at) { x = X(e.at[0]) + (e.dx || 0); y = Y(e.at[1]) + (e.dy || 0); } else { x = e.px[0]; y = e.ay != null ? Y(e.ay) + (e.dy || 0) : e.px[1]; }
      t.setAttribute("x", fi(x)); t.setAttribute("y", fi(y));
      show(t, e.txt ? p[e.vis] : 0);
    });
  },
});
}
