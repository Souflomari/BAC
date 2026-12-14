/* eslint-disable */
// @ts-nocheck
/**
 * Scène `plan` de « Nombres complexes, troisième partie » : le plan complexe orthonormé, avec ce que la leçon y dessine :
 * le cercle de rayon 1 et la somme de deux points (le parallélogramme), une droite d'équation donnée tracée de bord à
 * bord (la médiatrice), des points posés un à un, des cercles, et la vue du bac. Copie adaptée de la scène `plan` de
 * complexes-2-scenes-b.js (mêmes axes, mêmes graduations, point étiqueté, listes fermées), réduite à ce dont la leçon a
 * besoin, avec le cercle tracé et le segment de complexes-scenes-b.js. Aucune couleur écrite en dur : les classes de
 * pilote.css seulement ; toutes les positions et toutes les étiquettes sont CALCULÉES par complexes-3-outils.js.
 *
 * L'état est une fonction pure de ses paramètres : aller, retour, pause et saut donnent la même image.
 *   · discrets : vue, pts, segs, lines, circ (clés de listes fermées), sub (le sous-titre) ;
 *   · numériques : axeI, lab, pv (les groupes visibles : un point, un segment, une droite ou un cercle de groupe g
 *     paraît quand pv ≥ g, et se trace ou s'allume en fondu entre g − 1 et g).
 * Garde (M9) : `euler-somme` n'a ni parallélogramme ni point √2 avant son `reveal` ; `euler-diff` n'a ni −e^{−iπ/4} ni
 * i√2 ; `mediatrice` n'a ni point M ni droite ; `mediatrice-calc` n'a ni A, ni B, ni droite ; `cercle-module` dessine
 * son cercle à la révélation ; `bac-2` ne trace les points qu'à la révélation.
 */
import { C, cnum, VUES, PTS, SEGS, LINES, CIRCS, RAYS } from "./complexes-3-outils";

export const PLOT = { x0: 70, x1: 930, y0: 104, y1: 648 };
const NTX = 28, NTY = 16;

export function scenesB(ctx, O) {
const { E, clamp, show, scene, defs } = ctx;
const { fx, setFx } = O;

E("rect", { x: PLOT.x0, y: PLOT.y0 - 6, width: PLOT.x1 - PLOT.x0, height: PLOT.y1 - PLOT.y0 + 12 }, E("clipPath", { id: "c3-clip-plan" }, defs));
const pasMoins = (s) => String(s).replace("-", "−");
const fix = (v) => v.toFixed(1);

scene("plan", {
  p: { vue: "u", axeI: 1, lab: 1, sub: "", pts: "", pv: 0, segs: "", lines: "", circ: "" },
  repere() {
    const v = VUES[this.p.vue] || VUES.u, { x0, x1, y0, y1 } = v;
    const U = Math.min((PLOT.x1 - PLOT.x0) / (x1 - x0), (PLOT.y1 - PLOT.y0) / (y1 - y0));
    const ox = PLOT.x0 + ((PLOT.x1 - PLOT.x0) - U * (x1 - x0)) / 2, oy = PLOT.y1 - ((PLOT.y1 - PLOT.y0) - U * (y1 - y0)) / 2;
    return { x0, x1, y0, y1, U, X: (x) => ox + U * (x - x0), Y: (y) => oy - U * (y - y0) };
  },
  build(g) {
    this.h2 = fx(g, 60, 58, "", "t-sous");
    this.axX = E("line", { class: "k-dim", "stroke-width": 1.8 }, g);
    this.axY = E("line", { class: "k-dim", "stroke-width": 1.8 }, g);
    // les tracés (cercles, droites, segments) passent SOUS les graduations et les étiquettes, qui portent un halo
    const cg = E("g", { "clip-path": "url(#c3-clip-plan)" }, g);
    this.circs = [0, 1].map(() => E("path", { class: "k-ink nofill", "stroke-width": 3.2, "stroke-linecap": "round" }, cg));
    this.rays = [E("line", { class: "k-ink", "stroke-width": 2.6 }, cg), null];
    this.lns = [0, 1].map(() => ({ l: E("line", { class: "k-a", "stroke-width": 4.4, "stroke-linecap": "round" }, cg), t: null }));
    this.sgs = Array.from({ length: 8 }, () => E("line", { "stroke-width": 3 }, cg));
    this.txs = Array.from({ length: NTX }, () => ({ l: E("line", { class: "k-dim" }, g), t: fx(g, 0, 0, "", "t-tick s-dim c3-halo c3-halo7", "middle") }));
    this.tys = Array.from({ length: NTY }, () => ({ l: E("line", { class: "k-dim" }, g), t: fx(g, 0, 0, "", "t-tick s-dim c3-halo c3-halo7", "end") }));
    this.nomR = fx(g, 0, 0, "axe des réels", "t-lab s-dim c3-halo c3-halo7", "end");
    this.nomI = fx(g, 0, 0, "axe des imaginaires", "t-lab s-dim c3-halo c3-halo7", "middle");
    this.oT = fx(g, 0, 0, "O", "t-lab s-ink c3-halo c3-halo7", "start");
    this.rays[1] = fx(g, 0, 0, "", "t-lab2 s-ink c3-halo", "middle");
    this.lns.forEach((o) => { o.t = fx(g, 0, 0, "", "t-lab2 s-a c3-halo", "start"); });
    this.ps = Array.from({ length: 6 }, () => { const gg = E("g", {}, g); return { g: gg, c: E("circle", { r: 8, class: "s-ink" }, gg), t: fx(gg, 0, 0, "", "t-lab2 s-ink c3-halo", "start") }; });
  },
  render() {
    const p = this.p, R = this.repere(), { X, Y, x0, x1, y0, y1, U } = R;
    const set = (e, o) => { for (const k in o) e.setAttribute(k, typeof o[k] === "number" ? fix(o[k]) : o[k]); };
    const at = (e, x, y) => { e.setAttribute("x", fix(x)); e.setAttribute("y", fix(y)); };
    const f = (g) => clamp(p.pv - g + 1, 0, 1);
    const cx = X(0), cy = Y(0);
    set(this.axX, { x1: X(x0), x2: X(x1), y1: cy, y2: cy });
    set(this.axY, { x1: cx, x2: cx, y1: Y(y0), y2: Y(y1) }); show(this.axY, p.axeI);
    // une graduation sous un point posé sur l'axe s'efface : le nom du point (A(−1)) dit déjà la valeur, et le point ne touche plus le chiffre
    const surAxe = (PTS[p.pts] || []).map((e) => ({ q: cnum(e.z), a: f(e.g) }));
    const masque = (cle, v) => surAxe.reduce((m, o) => (Math.abs(o.q[cle === "x" ? "y" : "x"]) < 1e-9 && Math.abs(o.q[cle] - v) < 1e-9 ? Math.max(m, o.a) : m), 0);
    const pas = x1 - x0 > 12 ? 2 : 1, lo = Math.ceil(x0 / pas - 1e-9) * pas;
    this.txs.forEach((q, i) => { const v = lo + i * pas, ok = v <= x1 + 1e-9; if (ok) { set(q.l, { x1: X(v), x2: X(v), y1: cy - 5, y2: cy + 5 }); if (v) { at(q.t, X(v), cy + 28); setFx(q.t, pasMoins(v)); } } q.l.style.opacity = ok ? 1 : 0; q.t.style.opacity = ok && v ? p.lab * (1 - masque("x", v)) : 0; });
    const pasY = y1 - y0 > 9 ? 2 : 1, jlo = Math.ceil(y0 / pasY - 1e-9) * pasY;
    this.tys.forEach((q, i) => { const v = jlo + i * pasY, ok = v <= y1 + 1e-9 && v !== 0; if (ok) { set(q.l, { x1: cx - 5, x2: cx + 5, y1: Y(v), y2: Y(v) }); at(q.t, cx - 12, Y(v) + 6); setFx(q.t, pasMoins(v)); } q.l.style.opacity = ok ? p.axeI : 0; q.t.style.opacity = ok ? p.axeI * p.lab * (1 - masque("y", v)) : 0; });
    if (p.vue === "cm") { this.nomR.setAttribute("text-anchor", "start"); at(this.nomR, X(x0) + 6, cy - 14); }
    else { this.nomR.setAttribute("text-anchor", "end"); at(this.nomR, X(x1) - 6, cy + 62); }
    show(this.nomR, p.lab);
    at(this.nomI, cx + 14, PLOT.y0 - 6); this.nomI.setAttribute("text-anchor", "start"); show(this.nomI, p.axeI * p.lab);
    this.oT.setAttribute("text-anchor", "end"); at(this.oT, cx - 10, p.vue === "med" ? cy - 10 : cy + 26);
    setFx(this.h2, p.sub || "");

    // les cercles : tracés par leur groupe (le trait se dessine entre g − 1 et g)
    const CI = CIRCS[p.circ] || [];
    this.circs.forEach((el, k) => {
      const c = CI[k]; if (!c) { show(el, 0); return; }
      const q = cnum(c.c), rr = c.r * U, [a0, a1] = c.arc || [0, 2 * Math.PI], len = rr * (a1 - a0), fr = f(c.g);
      let d = ""; const n = 120;
      for (let i = 0; i <= n; i++) { const t = a0 + ((a1 - a0) * i) / n; d += (i ? "L" : "M") + fix(X(q.x + c.r * Math.cos(t))) + " " + fix(Y(q.y + c.r * Math.sin(t))); }
      set(el, { d, "stroke-dasharray": `${fix(len)} ${fix(len)}`, "stroke-dashoffset": fix(len * (1 - fr)) }); show(el, fr > 0 ? 1 : 0);
    });
    // le rayon du cercle-module, avec son étiquette
    const RY = CI.length && RAYS[p.circ];
    if (RY) { const a = cnum(RY.a), b = cnum(RY.b), fr = f(RY.g); set(this.rays[0], { x1: X(a.x), y1: Y(a.y), x2: X(a.x + fr * (b.x - a.x)), y2: Y(a.y) }); at(this.rays[1], 0.5 * X(a.x) + 0.5 * X(b.x), Y(a.y) - 14); setFx(this.rays[1], RY.nom); show(this.rays[0], fr > 0 ? 1 : 0); show(this.rays[1], fr >= 1 ? 1 : 0); }
    else { show(this.rays[0], 0); show(this.rays[1], 0); }
    // les droites, de bord à bord (le clip coupe au cadre)
    const LN = LINES[p.lines] || [];
    this.lns.forEach((o, k) => {
      const d = LN[k]; if (!d) { show(o.l, 0); show(o.t, 0); return; }
      const a = d.l.a[0] / d.l.a[1], b = d.l.b[0] / d.l.b[1], c = d.l.c[0] / d.l.c[1], fr = f(d.g);
      if (Math.abs(b) < 1e-12) { const x = c / a; set(o.l, { x1: X(x), x2: X(x), y1: Y(y0 - 1), y2: Math.max(Y(y1 + 1), PLOT.y0 + 14) }); at(o.t, X(x) + 14, PLOT.y0 + 44); o.t.setAttribute("text-anchor", "start"); }
      else { const ya = (c - a * (x0 - 1)) / b, yb = (c - a * (x1 + 1)) / b; set(o.l, { x1: X(x0 - 1), y1: Y(ya), x2: X(x1 + 1), y2: Y(yb) }); const xe = x1 - 0.3, ye = (c - a * xe) / b; at(o.t, X(xe), Y(ye) - 16); o.t.setAttribute("text-anchor", "end"); }
      setFx(o.t, d.tag); show(o.l, fr); show(o.t, fr >= 1 ? 1 : 0);
    });
    // les segments
    const SG = SEGS[p.segs] || [];
    this.sgs.forEach((el, k) => {
      const s = SG[k]; if (!s) { show(el, 0); return; }
      const a = cnum(s.a), b = cnum(s.b);
      set(el, { x1: X(a.x), y1: Y(a.y), x2: X(b.x), y2: Y(b.y) }); el.setAttribute("class", s.cls || "k-ink"); el.setAttribute("stroke-dasharray", s.dash || ""); show(el, f(s.g));
    });
    // les points
    const PT = PTS[p.pts] || [];
    this.ps.forEach((o, k) => {
      const e = PT[k]; if (!e) { show(o.g, 0); return; }
      const q = cnum(e.z), px = X(q.x), py = Y(q.y);
      set(o.c, { cx: px, cy: py }); setFx(o.t, e.nom || "");
      let pos = e.pos || "r"; if (pos === "r" && px > PLOT.x1 - 190) pos = "l";
      if (pos === "u") { at(o.t, px, py - 22); o.t.setAttribute("text-anchor", "middle"); }
      else if (pos === "d") { at(o.t, px, py + 40); o.t.setAttribute("text-anchor", "middle"); }
      else if (pos === "ds") { at(o.t, px - 31, py + 40); o.t.setAttribute("text-anchor", "start"); }
      else if (pos === "ur") { at(o.t, px + 14, py - 22); o.t.setAttribute("text-anchor", "start"); }
      else if (pos === "dr") { at(o.t, px + 12, py + 40); o.t.setAttribute("text-anchor", "start"); }
      else if (pos === "l") { at(o.t, px - 14, py - 12); o.t.setAttribute("text-anchor", "end"); }
      else { at(o.t, px + 14, py - 12); o.t.setAttribute("text-anchor", "start"); }
      show(o.g, f(e.g));
    });
  },
});
}
