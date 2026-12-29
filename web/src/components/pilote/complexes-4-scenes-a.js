/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Nombres complexes : compléments SM », première moitié : `savoir` (le test sur la formule de Moivre, puis trois
 * rappels : Moivre, les formules d'Euler, le demi-tour) et `onde`, pour la seule étape `developper` : un repère gradué en
 * π/2, la courbe de cos 3x et la courbe de 4cos³x − 3cos x posée par-dessus. Copies adaptées de complexes-3-scenes-a.js
 * (`savoir`, `onde`), la liste des courbes changée et réduite à ce dont la leçon a besoin. Aucune couleur écrite en dur : les
 * classes de pilote.css. Les courbes et les graduations sont CALCULÉES par complexes-4-outils.js.
 *
 * L'état est une fonction pure de ses paramètres : aller, retour, pause et saut donnent la même image.
 *   · `savoir` : q (le test), qr (sa réponse), r1, r2, r3 (les trois rappels) ;
 *   · `onde` : f et fs (clés de la liste FN : la courbe de base et celle posée par-dessus), cb et sup (leurs tracés), ti, sub.
 * Garde (M9) : `developper` ne trace pas 4cos³x − 3cos x avant le `reveal`.
 */
import { SAV, EK, AS, FN, SPIR } from "./complexes-4-outils";

export function scenesA(ctx, O) {
const { E, show, scene, clamp, defs } = ctx;
const { fx, setFx, titre } = O;

/* ---------- 1. ce qu'il faut savoir ---------- */
scene("savoir", {
  p: { q: 0, qr: 0, r1: 0, r2: 0, r3: 0 },
  build(g) {
    this.ti = titre(g, "Ce qu’il faut savoir", "Moivre");
    this.qg = E("g", {}, g);
    fx(this.qg, 500, 330, `(${EK(SAV.k, "svg")})^{${SAV.n}} =`, "t-big2 s-ink", "end");
    this.qm = fx(this.qg, 520, 330, "?", "t-big2 s-ink");
    this.qa = fx(this.qg, 520, 330, EK(SAV.ok, "svg"), "t-big2 s-a");
    const L = [["(*r e*^{*iθ*})^{*n*} = *r*^{*n*}*e*^{*inθ*}", "la formule de Moivre"],
      ["*e*^{*ia*} + *e*^{−*ia*} = 2cos *a*", "les formules d’Euler, de la leçon précédente"],
      ["−*e*^{*iα*} = *e*^{*i*(*α* + π)}", "le demi-tour autour de O"]];
    this.rs = L.map(([a, b], i) => { const rg = E("g", {}, g), y = 250 + i * 130; fx(rg, 500, y, a, "t-big2 s-ink", "middle"); fx(rg, 500, y + 44, b, "t-lab s-dim", "middle"); return rg; });
  },
  render() {
    const p = this.p;
    show(this.ti.S, p.q); show(this.ti.T, 1); show(this.qg, p.q); show(this.qm, 1 - p.qr); show(this.qa, p.qr);
    [p.r1, p.r2, p.r3].forEach((v, i) => show(this.rs[i], v));
  },
});

/* ---------- la courbe de cos 3x : l'identité du développement ---------- */
const PL = { x0: 110, x1: 930, y0: 222, y1: 568 };
const XR = [-Math.PI, 2 * Math.PI], YR = [-1.2, 1.2], N = 360;
const X = (x) => PL.x0 + ((x - XR[0]) / (XR[1] - XR[0])) * (PL.x1 - PL.x0);
const Y = (y) => PL.y1 - ((y - YR[0]) / (YR[1] - YR[0])) * (PL.y1 - PL.y0);
const fix = (v) => v.toFixed(1);
const trace = (fn, f) => { const m = Math.round(N * clamp(f, 0, 1)); let d = ""; for (let i = 0; i <= m; i++) { const x = XR[0] + ((XR[1] - XR[0]) * i) / N; d += (i ? "L" : "M") + fix(X(x)) + " " + fix(Y(fn(x))); } return f > 0.002 ? d : ""; };
E("rect", { x: PL.x0, y: PL.y0 - 4, width: PL.x1 - PL.x0, height: PL.y1 - PL.y0 + 8 }, E("clipPath", { id: "c4-clip-onde" }, defs));
const sans = (s) => String(s).replace(/[*_^{}]/g, "");

scene("onde", {
  p: { f: "", fs: "", cb: 0, sup: 0, ti: "", sub: "" },
  build(g) {
    this.ti = titre(g, "", "");
    E("line", { x1: PL.x0, x2: PL.x1, y1: Y(0), y2: Y(0), class: "k-dim", "stroke-width": 1.8 }, g);
    E("line", { x1: X(0), x2: X(0), y1: PL.y0, y2: PL.y1, class: "k-dim", "stroke-width": 1.8 }, g);
    [-1, 1].forEach((v) => { E("line", { x1: PL.x0, x2: PL.x1, y1: Y(v), y2: Y(v), class: "k-dim", "stroke-width": 1.2, "stroke-dasharray": "3 8" }, g); fx(g, PL.x0 - 10, Y(v) + 6, v < 0 ? "−1" : "1", "t-tick s-dim", "end"); });
    for (let k = -2; k <= 4; k++) {
      if (k === 0) continue;
      E("line", { x1: X((k * Math.PI) / 2), x2: X((k * Math.PI) / 2), y1: Y(0) - 6, y2: Y(0) + 6, class: "k-dim", "stroke-width": 1.8 }, g);
    }
    fx(g, PL.x1, Y(0) - 12, "*x*", "t-lab s-dim", "end");
    this.lgl = [0, 1].map(() => E("line", { y1: 196, y2: 196, class: "k-ink", "stroke-linecap": "round" }, g));
    this.leg = [0, 1].map(() => fx(g, 0, 204, "", "t-lab2 s-ink", "start"));
    const cg = E("g", { "clip-path": "url(#c4-clip-onde)" }, g);
    this.cv = [0, 1].map(() => E("path", { class: "k-ink nofill", "stroke-width": 3.4, "stroke-linejoin": "round", "stroke-linecap": "round" }, cg));
    // les graduations en π/2 sont posées après les courbes : la courbe traverse l'axe là où elles sont, leur halo les garde lisibles
    for (let k = -2; k <= 4; k++) if (k !== 0) fx(g, X((k * Math.PI) / 2), Y(0) + 32, AS(6 * k), "t-tick s-dim c4-halo c4-halo-onde", "middle");
  },
  render() {
    const p = this.p;
    this.ti.set(p.ti, p.sub);
    const sl = [[p.f, p.cb], [p.fs, p.sup]];
    let x = 124;
    sl.forEach(([k, f], i) => {
      const fn = FN[k], c = this.cv[i], on = fn && f > 0.5;
      if (!fn || !(f > 0.002)) c.setAttribute("d", ""); else c.setAttribute("d", trace(fn.f, f));
      c.setAttribute("class", `${i === 1 ? "k-a" : "k-ink"} nofill`); c.setAttribute("stroke-width", i === 1 ? 4.6 : 3.6);
      const t = this.leg[i], ln = this.lgl[i];
      setFx(t, on ? fn.nom : ""); t.setAttribute("class", `t-lab2 ${i === 1 ? "s-a" : "s-ink"}`);
      ln.setAttribute("class", c.getAttribute("class").replace(" nofill", "")); ln.setAttribute("stroke-width", c.getAttribute("stroke-width"));
      ln.setAttribute("x1", fix(x)); ln.setAttribute("x2", fix(x + 40)); show(ln, on ? 1 : 0);
      t.setAttribute("x", fix(x + 52)); show(t, on ? 1 : 0);
      if (on) x += 52 + sans(fn.nom).length * 14.5 + 50;
    });
  },
});
}
