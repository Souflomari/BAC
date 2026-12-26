/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Sommes de Riemann et suites d'intégrales » : la figure `aire` (un repère, une liste fermée de jeux, chacun
 * avec sa fenêtre dans integrales-sm-2-outils.js) et `rien`, un jeu sans repère qui écrit des lignes.
 *
 * `aire` est reprise de integrales-sm-scenes-a.js : même cadre, mêmes régions, mêmes constructeurs ; seuls les jeux
 * changent, aucun type de scène nouveau. Une valeur n'est visible que si l'étape l'allume (règle M9).
 */
import * as T from "./integrales-sm-2-outils";

const { fr, ent, FEN, NICE, fracTxt } = T;

/** l'état complet d'une figure `aire` : tout est redit à chaque étape, rien n'est hérité */
export const P_AIRE = { pas: 0, f: "bar", k: "som", t: "", s: "",
    c1: 0, c2: 0, c3: 0, r1: 0, r2: 0, g1: 0, g2: 0, g3: 0, g4: 0, g5: 0, p1: 0,
    x1: 0, x2: 0, x3: 0, x4: 0, n: 4, col: 0, yb: 2.2 };

export function scenesA(ctx, O) {
const { E, clamp, show, scene, defs } = ctx;
const { fx, setFx, titre } = O;

/* ---------- la figure-clé : un repère et une liste fermée de jeux ---------- */
const PL = { x0: 170, x1: 950, y0: 150, y1: 575 };           // le cadre du repère, en unités de la toile
E("rect", { x: PL.x0, y: PL.y0, width: PL.x1 - PL.x0, height: PL.y1 - PL.y0 }, E("clipPath", { id: "rs-clip" }, defs));
const pat = E("pattern", { id: "rs-hach", width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, defs);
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
/** une lecture se pose en haut à gauche du cadre, à droite de l'axe des ordonnées quand il traverse la fenêtre ({ lect: true, row }) */
const HAL = "t-lab2 s-ink rs-halo", ACC = "t-lab2 s-a rs-halo", GROS = "t-big2 s-ink rs-halo";   // GROS : posé sur une région teintée, donc à l’encre (le rouge s’y perd en sombre)
/** un nombre au dixième, sans zéro final : 2 ; 1,5 */
const n1 = (v) => fr(v, 1).replace(/,0$/, "");
/** le nom d'une borne, sous l'axe des abscisses */
const borne = (x, txt, vis, o = {}) => TX(txt, vis, { at: [x, 0], dy: 32, anc: "middle", cls: HAL, ...o });

/* les lignes écrites sans repère */
const RIEN = {
  som: ["*k* vaut 1, puis 2, puis 3, puis 4", "1 + 4 + 9 + 16 = 30"],
  gen: ["0 ≤ *a*_{*n*} − 3 ≤ 5/*n*", "pour tout *n* ≥ 1"],
  ecn: ["*f* est croissante sur [0 ; 1]", "*f*(0) = 2 et *f*(1) = 5", "*n* = 100"],
  ind: ["devant la somme : 1/(*n* + 1)", "au lieu de 1/*n*"],
  pas: ["(3*k*/*n*)²,  pour *k* de 1 à *n*", "devant la somme : 1/*n*"],
  rap: ["1/(*n* + 1) + 1/(*n* + 2) + … + 1/(*n* + *n*)"],
  aut: ["*k*/(*n*² + *k*²),  pour *k* de 1 à *n*"],
  geste: ["on compare *w*_{*n*} et *u*_{*n*}", "*u*_{*n*} tend vers π/4"],
  copie: ["3-b : 0 ≤ e^{*x*} − 1 − *x* ≤ (e/2) *x*²", "pour tout *x* de [0,1]"],
  beta: ["*F*^{−1} est continue sur [0 ; β]", "devant la somme : 1/*n*"],
  s23: ["2-a : *S*_{*n*} est entre deux sommes", "la même fonction *f* dans les deux"],
};

/** un rectangle posé sur l'axe, de a à b, entre les hauteurs u et v */
const rec = (a, b, v, u = 0) => [[a, u], [b, u], [b, v], [a, v]];
const suite = (n, fn) => Array.from({ length: Math.max(0, n) }, (_, i) => fn(i));
const PLEIN = { cls: "f-b k-ink", w: 1.8 }, VIDE = { cls: "k-ink nofill", w: 2.2 }, ROUGE = { cls: "k-a nofill", w: 2.6 };
/** un disque vu de côté : une ellipse de rayon √y, à la hauteur y */
const disque = (y) => suite(48, (i) => { const u = (i * Math.PI) / 24; return [Math.sqrt(y) * Math.cos(u), y + 0.2 * Math.sin(u)]; });

const LIST = {
  /* l'énigme : n termes, de plus en plus nombreux, de plus en plus petits */
  bar: { titre: "Une somme qui s’allonge", sous: "la hauteur d’une barre est un terme de la somme", xl: "*k*", yl: "",
    draw(p) {
      const n = Math.round(p.n);
      return { polys: [PG(suite(n, (i) => rec(i + 0.6, i + 1.4, T.terme(n, i + 1))), "g1", PLEIN)], tx: [TX(`*n* = ${n}`, "x1", { px: [930, 190], anc: "end" })] };
    } },
  /* la figure-clé : x², n bandes, l'escalier de droite, celui de gauche, leurs écarts qui glissent dans la dernière colonne */
  esc: { titre: (p) => p.t || "Deux escaliers", sous: (p) => p.s || "la région sous *x*², de 0 à 1", xl: "", yl: "",
    draw(p) {
      const n = Math.max(1, Math.round(p.n)), f = T.fC;
      return {
        courbes: [C(f, "c1", { dom: [0, 1.05] })],
        regs: [R(f, null, 0, 1, "r1")],
        polys: [
          PG(suite(n, (i) => { const d = p.col * ((n - 1 - i) / n); return rec(i / n + d, (i + 1) / n + d, f((i + 1) / n), f(i / n)); }), "g3", PLEIN),
          PG(suite(n - 1, (i) => [[(i + 1) / n, 0], [(i + 1) / n, f((i + 1) / n)]]), "g1", { cls: "k-dim nofill", w: 1.8, dash: "6 5" }),
          PG(suite(n, (i) => rec(i / n, (i + 1) / n, f((i + 1) / n))), "g2", VIDE),
          PG(suite(n, (i) => rec(i / n, (i + 1) / n, f(i / n))), "g4", ROUGE),
          PG([rec(2 / 4, 3 / 4, f(3 / 4))], "g5", PLEIN),
        ],
        tx: [borne(0, "0", "x1"), borne(1 / 4, "1/4", "x1"), borne(2 / 4, "2/4", "x1"), borne(3 / 4, "3/4", "x1"), borne(1, "1", "x1"),
          TX(`*n* = ${n}`, "x2", { px: [200, 190] }), TX("hauteur *f*(1) − *f*(0)", "x3", { at: [1, 0.62], dx: -PL.x1 / n * 0.8 - 14, anc: "end" })],
      };
    } },
  rect: { titre: "Un terme, un rectangle", sous: "*n* = 4 et *k* = 3", xl: "", yl: "",
    draw() {
      return {
        polys: [PG([rec(0.42, 0.62, 0.88, 0.12)], "g1", PLEIN)],
        tx: [TX("aire 4/25", "x1", { at: [0.52, 0.5], dy: 8, anc: "middle", cls: GROS }), TX("largeur 1/4", "x2", { at: [0.52, 0.12], dy: 40, anc: "middle" }), TX("hauteur ?", "x3", { at: [0.42, 0.5], dx: -20, dy: 8, anc: "end" }), TX("hauteur 0,64", "x4", { at: [0.42, 0.5], dx: -20, dy: 8, anc: "end", cls: ACC })],
      };
    } },
  /* 1/(1 + x²) : les rectangles, ou les mêmes hauteurs sans largeur */
  inv2: { titre: (p) => p.t || "La somme devient une aire", sous: (p) => p.s || "la courbe de 1/(1 + *x*²), de 0 à 1", xl: "", yl: "",
    draw(p) {
      const n = Math.max(1, Math.round(p.n));
      return {
        courbes: [C(T.fU, "c1", { dom: [0, 1.08] })],
        regs: [R(T.fU, null, 0, 1, "r1")],
        polys: [PG(suite(n, (i) => rec(i / n, (i + 1) / n, T.fU((i + 1) / n))), "g1", VIDE), PG(suite(n, (i) => [[(i + 1) / n, 0], [(i + 1) / n, T.fU((i + 1) / n)]]), "g2", ROUGE)],
        tx: [TX(`*n* = ${n}`, "x1", { at: [0.03, 0.12] , cls: HAL }), TX("aire π/4 ≈ 0,79", "x2", { at: [0.5, 0.4], anc: "middle", cls: GROS })],
      };
    } },
  rac: { titre: "Un autre segment", sous: "la courbe de √*x*", xl: "*x*", yl: "",
    draw(p) {
      const n = Math.max(1, Math.round(p.n));
      return {
        courbes: [C(T.fR, "c1", { dom: [0, 4.2] })],
        regs: [R(T.fR, null, 1, 3, "r1")],
        polys: [PG(suite(n, (i) => rec(1 + (2 * i) / n, 1 + (2 * (i + 1)) / n, T.fR(1 + (2 * (i + 1)) / n))), "g1", VIDE)],
        tx: [TX("pas 2/*n*", "x1", { at: [2, 0.6], anc: "middle", cls: GROS })],
      };
    } },
  /* x^n/(1 + x) : n grandit, la courbe s'écrase */
  pui: { titre: "Une suite d’intégrales", sous: "la courbe de *x*^{*n*}/(1 + *x*), de 0 à 1", xl: "", yl: "",
    draw(p) {
      return {
        courbes: [C(T.fP(p.n), "c1", { dom: [0, 1] }), C(T.fP(p.n + 1), "c2", { cls: "k-a", dom: [0, 1] })],
        regs: [R(T.fP(p.n), null, 0, 1, "r1")],
        pts: [P(1, 0.5, "p1", { lab: "1/2", dx: -12, dy: -16, anc: "end" })],
        tx: [TX(`*n* = ${Math.round(p.n)}`, "x1", { px: [200, 190] }), TX("rang *n*", "x2", { at: [0.7, T.fP(p.n)(0.7)], dx: -16, dy: -10, anc: "end" }), TX("rang *n* + 1", "x3", { at: [0.8, T.fP(p.n + 1)(0.8)], dx: 12, dy: 30, cls: ACC })],
      };
    } },
  maj: { titre: "Majorer sous le signe ∫", sous: "la courbe de *x*^{*n*}/(1 + *x*), de 0 à 1", xl: "", yl: "",
    draw(p) {
      const g = (x) => Math.pow(Math.max(0, x), p.n);
      return {
        courbes: [C(T.fP(p.n), "c1", { dom: [0, 1] }), C(g, "c2", { cls: "k-a", dom: [0, 1] })],
        regs: [R(T.fP(p.n), null, 0, 1, "r1"), R(g, T.fP(p.n), 0, 1, "r2", { cls: "f-b", hach: false })],
        tx: [TX("*x*^{*n*}", "x1", { at: [0.8, g(0.8)], dx: -18, dy: -8, anc: "end", cls: ACC })],
      };
    } },
  /* une bande de k à k + 1, sous une courbe décroissante ; aucune graduation */
  tran: { titre: "Une tranche de largeur 1", sous: "*f* est positive et décroissante", xl: "", yl: "",
    draw() {
      return {
        courbes: [C(T.fD, "c1", { dom: [0, 3.3] })],
        regs: [R(T.fD, null, 1, 2, "r1")],
        polys: [PG([rec(1, 2, T.fD(1))], "g1", VIDE), PG([rec(1, 2, T.fD(2))], "g2", ROUGE)],
        tx: [borne(1, "*k*", "x1"), borne(2, "*k* + 1", "x1"), TX("*f*(*k*)", "x2", { at: [1, T.fD(1)], dx: -14, dy: 6, anc: "end" }), TX("*f*(*k* + 1)", "x3", { at: [2, T.fD(2)], dx: 14, dy: -34, cls: ACC })],
      };
    } },
  simp: { titre: "Des écarts qui s’empilent", sous: "une fonction décroissante, de 0 à 3", xl: "", yl: "",
    draw(p) {
      return {
        courbes: [C(T.fD, "c1", { dom: [0, 3.5] })],
        polys: [PG(suite(3, (k) => rec(k * (1 - p.col), k * (1 - p.col) + 1, T.fD(k), T.fD(k + 1))), "g1", PLEIN)],
        pts: suite(4, (k) => P(k, T.fD(k), "p1", { lab: n1(T.fD(k)), dx: 14, dy: -12 })),
        tx: [TX("hauteur *f*(0) − *f*(3)", "x1", { at: [1, 4.4], dx: 22, cls: ACC })],
      };
    } },
  app: { titre: "Encadrer, puis intégrer", sous: "la région va de 0 à 0,2", xl: "*t*", yl: "",
    draw() {
      return {
        courbes: [C((t) => 1 / (1 + t), "c1", { dom: [0, 0.95] }), C((t) => 1 - t, "c2", { cls: "k-a", dom: [0, 0.95] }), C((t) => 1 - t + t * t, "c3", { cls: "k-dim", dom: [0, 0.95] })],
        regs: [R((t) => 1 / (1 + t), null, 0, 0.2, "r1")],
        tx: [TX("1/(1 + *t*)", "x1", { at: [0.72, 1 / 1.72], dy: 34, anc: "middle" }), TX("1 − *t*", "x2", { at: [0.66, 0.34], dx: -14, dy: 14, anc: "end", cls: ACC }), TX("1 − *t* + *t*²", "x3", { at: [0.72, 1 - 0.72 + 0.72 ** 2], dy: -18, anc: "middle" })],
      };
    } },
  /* la région entre y = x² et l'axe des ordonnées, qui tourne autour de cet axe */
  vol: { titre: "Tourner autour de l’axe vertical", sous: "la courbe *y* = *x*², pour *x* de 0 à 2", xl: "*x*", yl: "",
    draw(p) {
      const y = p.yb, r = Math.sqrt(y);
      return {
        courbes: [C(T.fC, "c1", { dom: [0, 2] }), C(T.fC, "c2", { dom: [-2, 0] })],
        regs: [R(() => 4, T.fC, 0, 2, "r1"), R(() => 4, T.fC, -2, 0, "r2")],
        polys: [PG([rec(0, r, y + 0.07, y - 0.07)], "g1", { cls: "f-b k-a", w: 2.5 }), PG([disque(4), disque(3), disque(1.2), disque(0.4)], "g2", { cls: "k-dim nofill", w: 1.8 }), PG([disque(y)], "g3", { cls: "f-b k-a", w: 2.5 })],
        tx: [TX("*y*", "x1", { at: [0, y], dx: -16, dy: 8, anc: "end" }), TX("rayon √*y*", "x2", { at: [r, y], dx: 44, dy: 8, cls: ACC })],
      };
    } },
  phi: { titre: "Bac 2024, rattrapage", sous: "la courbe de φ, de 0 à 1", xl: "", yl: "",
    draw() {
      const a = 0.42, b = 0.72;
      return {
        courbes: [C(T.fPhi, "c1", { dom: [0, 1] })],
        regs: [R(T.fPhi, null, a, b, "r1")],
        polys: [PG([rec(a, b, T.fPhi(b))], "g1", ROUGE)],
        tx: [borne(0, "0", "x1"), borne(1, "1", "x1"), borne(a, "(*k* − 1)/*n*", "x1"), borne(b, "*k*/*n*", "x1"), TX("φ(*k*/*n*)", "x2", { at: [b, T.fPhi(b)], dx: 14, dy: 34, cls: ACC })],
      };
    } },
  /* 2022 N, partie E : les Δ_k, au-dessus de la courbe */
  b22: { titre: "Bac 2022, session normale", sous: "la courbe de *f* ; en rouge, les Δ_{*k*}", xl: "", yl: "",
    draw(p) {
      const f = T.f22, s = 1 - p.col;
      return {
        courbes: [C(f, "c1", { dom: [0, 3.5] })],
        regs: suite(3, (k) => R(() => f(k), f, k, k + 1, k ? "r1" : "r2", { hach: false })),
        polys: [PG(suite(3, (k) => rec(k * s, k * s + 1, f(k), f(k + 1))), "g1", VIDE)],
        pts: [P(0, 0.5, "p1", { lab: "1/2", dx: 16, dy: -12 })],
        tx: [TX("Δ_{0}", "x1", { at: [0.72, 0.45], cls: HAL }), TX("tout tient dans une colonne", "x2", { at: [1, 0.42], dx: 22, cls: ACC })],
      };
    } },
  b25: { titre: "Bac 2025, session normale", sous: "la courbe de *f*, de 0 à 1", xl: "", yl: "",
    draw() { return { courbes: [C(T.f25, "c1", { dom: [0, 1] })] }; } },
  rien: { titre: (p) => p.t || "", sous: (p) => p.s || "", xl: "", yl: "",
    draw(p) {
      const l = RIEN[p.k] || RIEN.som, y0 = 360 - ((l.length - 1) * 76) / 2;
      return { tx: l.map((s, i) => TX(s, "x" + (i + 1), { px: [500, y0 + i * 76], anc: "middle", cls: "t-big2 s-ink" })) };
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
    this.cg = E("g", { "clip-path": "url(#rs-clip)" }, g);
    this.z0x = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.5 }, this.cg);
    this.z0y = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.5 }, this.cg);
    this.rg = [0, 1, 2, 3, 4].map(() => ({ f: E("path", { class: "reg f-a" }, this.cg), h: E("path", { fill: "url(#rs-hach)", stroke: "none" }, this.cg) }));
    this.pg = [0, 1, 2, 3, 4, 5].map(() => E("path", { class: "k-ink nofill", "stroke-linejoin": "round" }, this.cg));
    this.cv = [0, 1, 2, 3, 4, 5].map(() => E("path", { class: "k-ink nofill", "stroke-width": 3, pathLength: 1000, "stroke-dasharray": "1000 1000", "stroke-linejoin": "round" }, this.cg));
    this.ln = Array.from({ length: 24 }, () => E("line", { class: "k-ink" }, this.cg));
    this.dots = [0, 1, 2, 3, 4].map(() => {
      const gg = E("g", {}, this.cg);
      const h = E("line", { class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 1.6 }, gg), v = E("line", { class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 1.6 }, gg);
      const d = E("circle", { r: 8, class: "s-a" }, gg);
      return { gg, h, v, d };
    });
    this.tP = [0, 1, 2, 3, 4].map(() => fx(g, 0, 0, "", "t-lab2 s-ink rs-halo", "start"));
    this.tX = Array.from({ length: 12 }, () => fx(g, 0, 0, "", "t-lab2 s-ink rs-halo", "start"));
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
    const p = this.p, f = LIST[p.f] || LIST.bar;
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
      else { const xx = fi(X(v)); e.l.setAttribute("x1", xx); e.l.setAttribute("x2", xx); e.t.setAttribute("x", xx); e.t.setAttribute("y", PL.y1 + 8); e.t.setAttribute("dy", "0.74em"); }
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
      const v = V(c.vis); el.style.strokeDashoffset = c.plein ? 0 : 1000 * (1 - v); show(el, c.plein ? clamp(v * 6, 0, 1) : v > 0 ? 1 : 0);   // plein : c’est la borne qui trace, le point reste au bout de la courbe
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
      setFx(t, e.txt); t.setAttribute("class", e.cls || "t-lab2 s-ink rs-halo");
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
