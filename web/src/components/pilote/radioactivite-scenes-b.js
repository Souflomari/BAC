/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « décroissance radioactive » (V4) : les mesures de Rutherford (1900) et le détour par la fonction
 * exponentielle.
 */
import { RUTH, fr, ent } from "./radioactivite-outils";

export function scenesB(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { fx, setFx, titre, courbe, axes } = O;

/* ---------- les mesures de Rutherford (1900) ---------- */
scene("ruther", {
  p: { pts: 0, rest: 0, stairs: 0 },
  build(g) {
    const X = (t) => 110 + (780 * t) / 360, Y = (v) => 590 - 440 * v;
    this.ti = titre(g, "Le gaz du thorium, mesuré par Rutherford", "Philosophical Magazine, janvier 1900, tableau III");
    axes(E("g", {}, g), X, Y, 360, 1, 60, 0.25, (v) => (v ? `${v / 60} min` : "0"), (v) => String(v).replace(".", ","), "*t*", "rayonnement mesuré (1 au départ)");
    this.st = [1, 2, 3, 4].map((n) => {
      const sg = E("g", {}, g), t = 60 * n, v = 1 / 2 ** n;
      E("line", { x1: X(0), x2: X(t), y1: Y(v), y2: Y(v), class: "k-a", "stroke-dasharray": "5 6", "stroke-width": 1.8 }, sg);
      E("line", { x1: X(t), x2: X(t), y1: Y(v), y2: Y(0), class: "k-a", "stroke-dasharray": "5 6", "stroke-width": 1.8 }, sg);
      return sg;
    });
    this.pts = RUTH.map(([t, v]) => E("circle", { cx: X(t), cy: Y(v), r: 7, class: "s-ink" }, g));
    this.a62 = fx(g, X(RUTH[2][0]) + 14, Y(RUTH[2][1]) - 12, `${fr(RUTH[2][1], 2)} à ${RUTH[2][0]} s`, "rd-fort s-ink");
    this.a118 = fx(g, X(RUTH[3][0]) + 14, Y(RUTH[3][1]) - 12, `${fr(RUTH[3][1], 2)} à ${RUTH[3][0]} s : presque 1/4`, "rd-fort s-a");
  },
  render() {
    const p = this.p;
    // avant le pari : seulement les mesures jusqu'à la première demi-vie ; le reste (dont 118 s) vient avec la réponse
    const k = 3, m = RUTH.length - k;
    this.pts.forEach((c, j) => show(c, j < k ? clamp(p.pts * k - j, 0, 1) : clamp(p.rest * m - (j - k), 0, 1))); show(this.a62, clamp(p.pts * 2 - 1, 0, 1));
    this.st.forEach((s, i) => show(s, clamp(p.stairs * 4 - i, 0, 1))); show(this.a118, clamp(p.stairs * 2 - 1, 0, 1));
  },
});

/* ---------- le détour : la fonction exponentielle, et ln ---------- */
scene("expo", {
  p: { ex: 0, emx: 0, tg: 0, ln2: 0 },
  build(g) {
    const X = (x) => 500 + 150 * x, Y = (y) => 580 - 80 * y; this.X = X; this.Y = Y;
    this.ti = titre(g, "La fonction exponentielle", "");
    E("line", { x1: X(-2.6), x2: X(2.6), y1: Y(0), y2: Y(0), class: "k-dim", "stroke-width": 1.5 }, g);
    E("line", { x1: X(0), x2: X(0), y1: Y(0), y2: Y(5.5), class: "k-dim", "stroke-width": 1.5 }, g);
    [-2, -1, 1, 2].forEach((v) => { E("line", { x1: X(v), x2: X(v), y1: Y(0), y2: Y(0) + 6, class: "k-dim" }, g); fx(g, X(v), Y(0) + 26, String(v).replace("-", "−"), "t-sous", "middle"); });
    [1, 2, 3, 4, 5].forEach((v) => { E("line", { x1: X(0) - 6, x2: X(0), y1: Y(v), y2: Y(v), class: "k-dim" }, g); fx(g, X(0) - 10, Y(v) + 5, String(v), "t-sous", "end"); });
    fx(g, X(2.6) + 12, Y(0) + 5, "*x*", "t-lab s-c");
    const cl = E("g", { "clip-path": "url(#rclip-expo)" }, g);
    this.cEx = E("path", { d: courbe(Math.exp, -2.6, 2.6, X, Y), class: "k-ink nofill", "stroke-width": 3, pathLength: 1000, "stroke-dasharray": "1000 1000" }, cl);
    this.cEm = E("path", { d: courbe((x) => Math.exp(-x), -2.6, 2.6, X, Y), class: "k-a nofill", "stroke-width": 3, pathLength: 1000, "stroke-dasharray": "1000 1000" }, cl);
    this.lEx = fx(g, X(1.62) + 14, Y(Math.exp(1.62)) + 6, "*y* = e^{x}", "rd-fort s-ink");
    this.lEm = fx(g, X(-1.62) - 14, Y(Math.exp(1.62)) + 6, "*y* = e^{−x}", "rd-fort s-ink", "end");
    // e^0 = 1 : l'étiquette à gauche, là où les deux courbes laissent de la place, reliée au point
    this.p01 = E("g", {}, g); E("circle", { cx: X(0), cy: Y(1), r: 6, class: "s-ink" }, this.p01);
    E("line", { x1: X(-1.02), y1: Y(0.62), x2: X(0) - 8, y2: Y(1) + 3, class: "k-dim", "stroke-width": 1.5 }, this.p01);
    fx(this.p01, X(-1.06), Y(0.62) + 6, "e^{0} = 1", "rd-fort s-ink", "end");
    // la tangente en x = 1 : y = e·x, sa pente vaut la hauteur
    this.tg = E("g", {}, g);
    E("line", { x1: X(0.4), y1: Y(Math.E * 0.4), x2: X(1.62), y2: Y(Math.E * 1.62), class: "k-dim", "stroke-width": 2, "stroke-dasharray": "7 6" }, this.tg);
    E("circle", { cx: X(1), cy: Y(Math.E), r: 6, class: "s-ink" }, this.tg);
    fx(this.tg, X(1) + 16, Y(Math.E) + 30, `en 1 : hauteur e ≈ ${fr(Math.E, 2)}, pente e ≈ ${fr(Math.E, 2)}`, "t-lab s-ink");
    // ln 2 : là où e^x vaut 2
    this.lg = E("g", {}, g);
    E("line", { x1: X(-2.6), x2: X(Math.LN2), y1: Y(2), y2: Y(2), class: "k-dim", "stroke-dasharray": "5 6", "stroke-width": 1.8 }, this.lg);
    E("line", { x1: X(Math.LN2), x2: X(Math.LN2), y1: Y(2), y2: Y(0), class: "k-dim", "stroke-dasharray": "5 6", "stroke-width": 1.8 }, this.lg);
    E("circle", { cx: X(Math.LN2), cy: Y(2), r: 6, class: "s-ink" }, this.lg);
    fx(this.lg, X(-2.5), Y(2) - 12, "e^{x} = 2", "rd-fort s-ink");
    fx(this.lg, X(Math.LN2), Y(0) + 56, `*x* = ln 2 ≈ ${fr(Math.LN2, 2)}`, "rd-fort s-ink", "middle");
  },
  render() {
    const p = this.p;
    this.cEx.style.strokeDashoffset = 1000 * (1 - p.ex); show(this.lEx, clamp(p.ex * 2 - 1, 0, 1)); show(this.p01, p.ex);
    this.cEm.style.strokeDashoffset = 1000 * (1 - p.emx); show(this.cEm, p.emx > 0 ? 1 : 0); show(this.lEm, clamp(p.emx * 2 - 1, 0, 1));
    show(this.tg, p.tg); show(this.lg, p.ln2);
    this.ti.set(p.ln2 > 0.5 ? "Le logarithme népérien" : "La fonction exponentielle",
      p.ln2 > 0.5 ? "ln défait l’exponentielle : e^{x} = 2 ⇔ *x* = ln 2" : p.emx > 0.5 ? "e^{−x}, pour *x* ≥ 0 : de 1 vers 0, sans jamais l’atteindre" : "égale à sa propre dérivée, et e^{0} = 1");
  },
});
}
