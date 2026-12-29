/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Nombres complexes, troisième partie », première moitié : `savoir` (le test sur le conjugué, puis trois
 * rappels : le produit des exponentielles, Moivre, le binôme) et `onde`, la figure-clé : un repère gradué en π/2, des
 * courbes tirées d'une liste fermée (cos, cos², cos³, cos⁴, sin², leurs linéarisations, les deux morceaux de cos³), une
 * courbe posée par-dessus (`sup`), une droite en pointillés (`asy`), les lectures de période et de bornes (`lect`) et le
 * curseur de puissance (`n`). Copie adaptée de la scène `lim` de limites-scenes-a.js (repère, liste fermée de courbes,
 * courbe tracée par `cb`), réduite à ce dont la leçon a besoin. Aucune couleur écrite en dur : les classes de pilote.css.
 * Toutes les périodes, bornes, graduations et étiquettes sont CALCULÉES par complexes-3-outils.js.
 *
 * L'état est une fonction pure de ses paramètres : aller, retour, pause et saut donnent la même image.
 *   · discrets : f, f2, f3, fs (clés de la liste), dim ('A', 'B' : courbes en trait discret), lk (la courbe dont on lit la
 *     période et les bornes), ti et sub (titre et sous-titre) ;
 *   · numériques : n (0 ou 1 à 4 : cosⁿx pilote la courbe A), cb (tracé de A), cb2 (tracé de B et C), sup (tracé de la courbe
 *     posée par-dessus), asy (la droite y = ½), lect (les lectures).
 * Garde (M9) : `onde-pari` ne trace pas cos²x avant le `reveal` ; `carre` n'a ni lecture ni courbe linéarisée avant le
 * sien ; `sin-carre` n'a ni sin²x ni la courbe linéarisée ; `retour-cube` n'a ni ¼cos 3x ni ¾cos x avant le sien.
 */
import { SAV, AS, EK, FN, PER, POW, ASY, linStr } from "./complexes-3-outils";

export function scenesA(ctx, O) {
const { E, show, scene, clamp, defs } = ctx;
const { fx, setFx, titre } = O;

/* ---------- 1. ce qu'il faut savoir ---------- */
scene("savoir", {
  p: { q: 0, qr: 0, r1: 0, r2: 0, r3: 0 },
  build(g) {
    this.ti = titre(g, "Ce qu’il faut savoir", "le conjugué");
    this.qg = E("g", {}, g);
    fx(this.qg, 470, 330, `le conjugué de ${EK(SAV.k, "svg")} :`, "t-big2 s-ink", "end");
    this.qm = fx(this.qg, 494, 330, "?", "t-big2 s-ink");
    this.qa = fx(this.qg, 494, 330, EK(SAV.ok, "svg"), "t-big2 s-a");
    const L = [["*e*^{*ia*} × *e*^{*ib*} = *e*^{*i*(*a* + *b*)}", "le produit : les exposants s’ajoutent"],
      ["(*e*^{*ix*})^{*n*} = *e*^{*inx*}", "la formule de Moivre, pour tout entier *n*"],
      ["(*a* + *b*)^{2} = *a*^{2} + 2*ab* + *b*^{2}", "(*a* + *b*)^{3} = *a*^{3} + 3*a*^{2}*b* + 3*ab*^{2} + *b*^{3}"]];
    this.rs = L.map(([a, b], i) => { const rg = E("g", {}, g), y = 250 + i * 130; fx(rg, 500, y, a, "t-big2 s-ink", "middle"); fx(rg, 500, y + 40, b, i === 2 ? "t-lab2 s-ink" : "t-lab s-dim", "middle"); return rg; });
  },
  render() {
    const p = this.p;
    show(this.ti.S, p.q); show(this.qg, p.q); show(this.qm, 1 - p.qr); show(this.qa, p.qr);
    [p.r1, p.r2, p.r3].forEach((v, i) => show(this.rs[i], v));
  },
});

/* ---------- la figure-clé : une onde ---------- */
const PL = { x0: 110, x1: 930, y0: 222, y1: 568 };
const XR = [-Math.PI, 2 * Math.PI], YR = [-1.2, 1.2], N = 360;
const X = (x) => PL.x0 + ((x - XR[0]) / (XR[1] - XR[0])) * (PL.x1 - PL.x0);
const Y = (y) => PL.y1 - ((y - YR[0]) / (YR[1] - YR[0])) * (PL.y1 - PL.y0);
const fix = (v) => v.toFixed(1);
const trace = (fn, f) => { const m = Math.round(N * clamp(f, 0, 1)); let d = ""; for (let i = 0; i <= m; i++) { const x = XR[0] + ((XR[1] - XR[0]) * i) / N; d += (i ? "L" : "M") + fix(X(x)) + " " + fix(Y(fn(x))); } return f > 0.002 ? d : ""; };
E("rect", { x: PL.x0, y: PL.y0 - 4, width: PL.x1 - PL.x0, height: PL.y1 - PL.y0 + 8 }, E("clipPath", { id: "c3-clip-onde" }, defs));
const sans = (s) => String(s).replace(/[*_^{}]/g, "");

scene("onde", {
  p: { f: "", f2: "", f3: "", fs: "", dim: "", lk: "", n: 0, cb: 0, cb2: 0, sup: 0, asy: 0, lect: 0, ti: "", sub: "" },
  build(g) {
    this.ti = titre(g, "", "");
    this.l1 = fx(g, 930, 146, "", "t-lab2 s-ink", "end");
    this.l2 = fx(g, 930, 180, "", "t-lab2 s-ink", "end");
    // le repère : les axes, les graduations en π/2, les repères y = ±1
    E("line", { x1: PL.x0, x2: PL.x1, y1: Y(0), y2: Y(0), class: "k-dim", "stroke-width": 1.8 }, g);
    E("line", { x1: X(0), x2: X(0), y1: PL.y0, y2: PL.y1, class: "k-dim", "stroke-width": 1.8 }, g);
    [-1, 1].forEach((v) => { E("line", { x1: PL.x0, x2: PL.x1, y1: Y(v), y2: Y(v), class: "k-dim", "stroke-width": 1.2, "stroke-dasharray": "3 8" }, g); fx(g, PL.x0 - 10, Y(v) + 6, v < 0 ? "−1" : "1", "t-tick s-dim", "end"); });
    for (let k = -2; k <= 4; k++) {
      if (k === 0) continue;
      E("line", { x1: X((k * Math.PI) / 2), x2: X((k * Math.PI) / 2), y1: Y(0) - 6, y2: Y(0) + 6, class: "k-dim", "stroke-width": 1.8 }, g);
      fx(g, X((k * Math.PI) / 2), Y(0) + 32, AS(6 * k), "t-tick s-dim", "middle");
    }
    fx(g, PL.x1, Y(0) - 12, "*x*", "t-lab s-dim", "end");
    this.lgl = [0, 1, 2, 3].map(() => E("line", { y1: 196, y2: 196, class: "k-ink", "stroke-linecap": "round" }, g));   // l'échantillon de trait, devant le nom
    this.leg = [0, 1, 2, 3].map(() => fx(g, 0, 204, "", "t-lab2 s-ink", "start"));
    const cg = E("g", { "clip-path": "url(#c3-clip-onde)" }, g);
    this.asyL = E("line", { x1: PL.x0, x2: PL.x1, y1: Y(ASY.v), y2: Y(ASY.v), class: "k-ink", "stroke-width": 2.4, "stroke-dasharray": "9 8" }, cg);
    // au creux de la courbe (x = π/2) : elle y reste sous la droite sur plus de la moitié de la période, l'étiquette n'est jamais traversée
    this.asyT = fx(g, X(Math.PI / 2), Y(ASY.v) - 12, ASY.txt, "t-lab s-ink c3-halo", "middle");
    this.cv = ["A", "B", "C", "S"].map(() => E("path", { class: "k-ink nofill", "stroke-width": 3.4, "stroke-linejoin": "round", "stroke-linecap": "round" }, cg));
  },
  render() {
    const p = this.p, kA = p.n > 0 ? POW[Math.round(p.n) - 1] : p.f;
    this.ti.set(p.ti, p.sub);
    // à n = 1 la courbe A est cos x, la même que la référence B : on ne trace ni ne nomme la référence deux fois
    const doublon = p.n === 1 && p.f2 === kA;
    const sl = [[kA, p.cb, p.dim.includes("A")], [p.f2, doublon ? 0 : p.cb2, p.dim.includes("B")], [p.f3, p.cb2, true], [p.fs, p.sup, false]];
    sl.forEach(([k, f, dim], i) => {
      const fn = FN[k], c = this.cv[i];
      if (!fn || !(f > 0.002)) { c.setAttribute("d", ""); return; }
      c.setAttribute("d", trace(fn.f, f));
      const d = dim || fn.dim;
      c.setAttribute("class", `${i === 3 ? "k-a" : d ? "k-dim" : "k-ink"} nofill`);
      c.setAttribute("stroke-width", i === 3 ? 4.6 : d ? 2.6 : 3.6);
      if (d) c.setAttribute("stroke-dasharray", i === 2 ? "10 7" : ""); else c.setAttribute("stroke-dasharray", "");
    });
    // la légende : le nom de chaque courbe tracée, à la suite
    let x = 112;
    sl.forEach(([k, f, dim], i) => {
      const fn = FN[k], on = fn && f > 0.5, t = this.leg[i];
      setFx(t, on ? fn.nom : ""); t.setAttribute("class", `t-lab2 ${i === 3 ? "s-a" : dim || (fn && fn.dim) ? "s-dim" : "s-ink"}`);
      const ln = this.lgl[i], cv = this.cv[i];
      ln.setAttribute("class", cv.getAttribute("class").replace(" nofill", "")); ln.setAttribute("stroke-width", cv.getAttribute("stroke-width")); ln.setAttribute("stroke-dasharray", cv.getAttribute("stroke-dasharray") || "");
      ln.setAttribute("x1", fix(x)); ln.setAttribute("x2", fix(x + 30)); show(ln, on ? 1 : 0);
      t.setAttribute("x", fix(x + 40)); show(t, on ? 1 : 0);
      if (on) x += 40 + sans(fn.nom).length * 14.5 + 34;
    });
    // les lectures
    const lk = p.n > 0 ? kA : p.lk, L = PER[lk];
    setFx(this.l1, L ? L.tLect : ""); setFx(this.l2, L ? L.tVal : ""); show(this.l1, p.lect); show(this.l2, p.lect);
    show(this.asyL, p.asy); show(this.asyT, p.asy);
  },
});
}
