/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le circuit RLC série : le régime sinusoïdal forcé », quatrième partie : `couple`, le circuit et les
 * courbes u(t) du GBF et i(t) du circuit, sur le même axe des temps (copie adaptée de `couple` de la leçon sur les
 * oscillations libres : en haut le circuit, dessous deux courbes). Un seul jeu, `force`.
 *
 * u(t) est celle du GBF (encre), i(t) celle du circuit (rouge, comme partout). Aucune des deux n'est graduée en
 * volts ni en ampères : l'amplitude de i est ramenée à celle du régime permanent, pour que la figure ne donne
 * aucune lecture d'intensité (les lectures sont dans les étapes qui les posent). L'axe des temps est gradué en ms.
 *
 * Paramètres :
 *   N       la fréquence du GBF, en Hz ; Rt : R + r (Ω) ; tmax : la fin de l'axe des temps, en ms
 *   reg     'perm' : régime permanent ; 'trans' : le circuit au repos que le GBF met en marche à t = 0
 *   uo      0 → 1 : la courbe u(t) (opacité) ; ii : 0 → 1, la courbe i(t) se trace de gauche à droite
 *   per     0 → 1 : la double flèche de la période T entre deux maxima voisins de i, avec sa valeur
 *   dec     0 → 1 : les repères de deux maxima voisins (celui de i, puis celui de u) et la double flèche τ
 *   trm     0 → 1 : le repère « régime transitoire » sur les 40 premières ms
 *   Nt      le texte de la fréquence (une chaîne) ; lectT : une lecture (une chaîne) ; lect : 0 → 1, son opacité
 *   tit, sub   le titre et le sous-titre de l'étape
 * Couleurs : des classes seulement. Le rouge n'est donné qu'à i.
 */
import { U_EFF, RT, L_H, C_F, Ieff, uPerm, iPerm, iTrans, tMaxU, tMaxI, phiS, fr } from "./rlc-force-outils";

export function scenesD(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab, courbe } = O;

/* ---------- la géométrie : tout est calculé ici ---------- */
const X0 = 150, X1 = 920;
const UT = 345, UB = 485, UC = (UT + UB) / 2, UA = 58;        // le graphique de u : haut, bas, centre, demi-hauteur
const IT = 535, IB = 650, IC = (IT + IB) / 2, IA = 50;        // le graphique de i
const XL = 140, XR = 560, TOP = 150, YB = 305, GY = (TOP + YB) / 2, GR = 30;   // la boucle, en haut à gauche
const CA = 300, CB = 320, CH = 46;
const RX0 = 390, RX1 = 470, RH = 30;
const BY0 = 180, BT = 5, BP = 20, BY1 = BY0 + BT * BP;
const XRO = 640;                                              // les lectures

const line = (parent, x1, y1, x2, y2, cls = "k-ink", w = 3.5, extra = {}) => E("line", { x1, y1, x2, y2, class: cls, "stroke-width": w, "stroke-linecap": "round", ...extra }, parent);
const poly = (parent, pts, cls = "k-ink", w = 3.5) => E("path", { d: pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" "), class: cls + " nofill", "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" }, parent);
function helice(parent, cx, y0, turns, pitch, rx, ry, wf = 4, wb = 2.2) {
  const n = Math.round(turns * 28), pts = [];
  for (let k = 0; k <= n; k++) { const th = Math.PI / 2 + (2 * Math.PI * turns * k) / n; pts.push([cx + rx * Math.cos(th), y0 + pitch * turns * k / n + ry * (Math.sin(th) - 1), Math.sin(th)]); }
  let df = "", db = "";
  for (let k = 1; k <= n; k++) {
    const a = pts[k - 1], b = pts[k], seg = `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
    if (a[2] + b[2] >= 0) df += seg; else db += seg;
  }
  E("path", { d: db, class: "k-dim nofill", "stroke-width": wb, "stroke-linecap": "round" }, parent);
  E("path", { d: df, class: "k-ink nofill", "stroke-width": wf, "stroke-linecap": "round" }, parent);
}
const setL = (l, x1, y1, x2, y2) => { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); };
const setX = (t, x) => t.setAttribute("x", x.toFixed(1));
const setY = (t, y) => t.setAttribute("y", y.toFixed(1));
const TICKS = [0, 10, 20, 30, 40, 50, 60];
/** une cote : un trait et deux repères aux extrémités */
function cote(parent, cls = "k-ink") {
  const g = E("g", {}, parent), l = line(g, 0, 0, 0, 0, cls, 3.5), k1 = line(g, 0, 0, 0, 0, cls, 3.5), k2 = line(g, 0, 0, 0, 0, cls, 3.5);
  return { g, set(x1, x2, y) { setL(l, x1, y, x2, y); setL(k1, x1, y - 9, x1, y + 9); setL(k2, x2, y - 9, x2, y + 9); } };
}

scene("couple", {
  p: { N: 50, Rt: RT, tmax: 60, reg: "perm", uo: 1, ii: 0, per: 0, dec: 0, trm: 0, Nt: "", lectT: "", lect: 0, tit: "", sub: "" },
  build(g) {
    this.ti = titre(g, "", "");

    /* ----- le circuit ----- */
    const L = E("g", {}, g);
    poly(L, [[XL, TOP], [XL, GY - GR]]);
    poly(L, [[XL, GY + GR], [XL, YB]]);
    poly(L, [[XL, TOP], [CA, TOP]]);
    E("circle", { cx: XL, cy: GY, r: GR, class: "s-bg k-ink", "stroke-width": 3.5 }, L);
    const sin = []; for (let k = 0; k <= 24; k++) sin.push([XL - 16 + (32 * k) / 24, GY - 8 * Math.sin((2 * Math.PI * k) / 24)]);
    poly(L, sin, "k-ink", 3);
    lab(L, XL - GR - 10, GY + 8, "GBF", "rl-l s-ink", "end", 26);
    line(L, CA, TOP - CH / 2, CA, TOP + CH / 2, "k-ink", 4.5);
    line(L, CB, TOP - CH / 2, CB, TOP + CH / 2, "k-ink", 4.5);
    lab(L, (CA + CB) / 2, TOP + 56, "*C*", "rl-l s-ink", "middle", 26);
    poly(L, [[CB, TOP], [XR, TOP], [XR, BY0]]);
    poly(L, [[XR, BY0 + BT * BP], [XR, YB]]);
    helice(L, XR, BY0, BT, BP, 26, 7);
    lab(L, XR - 40, (BY0 + BY1) / 2 + 9, "(*L*, *r*)", "rl-l s-ink", "end", 26);
    poly(L, [[XL, YB], [RX0, YB]]);
    E("rect", { x: RX0 - 40, y: YB - RH / 2, width: RX1 - RX0 + 40, height: RH, class: "s-bg k-ink", "stroke-width": 3.5 }, L);
    lab(L, (RX0 - 40 + RX1) / 2, YB - 26, "*R*", "rl-l s-ink", "middle", 26);
    poly(L, [[RX1, YB], [XR, YB]]);
    this.rN = lab(g, XRO, 170, "", "rl-l s-ink", "start", 26);
    this.rL = lab(g, XRO, 212, "", "rl-l s-a", "start", 26);

    /* ----- les deux courbes, sur le même axe des temps ----- */
    const Gc = E("g", {}, g);
    this.ax = E("g", {}, Gc);
    this.uLab = lab(Gc, X1, UT - 16, "*u*(*t*), le GBF", "rl-l rl-halo s-c", "end", 26);
    this.iLab = lab(Gc, X1, IT - 24, "*i*(*t*), le circuit", "rl-l rl-halo s-c", "end", 26);
    this.uCv = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, Gc);
    this.iCv = E("path", { class: "k-a nofill", "stroke-width": 4.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, Gc);
    // la double flèche de la période, entre deux maxima voisins de i
    this.pG = E("g", {}, Gc);
    this.pL = cote(this.pG);
    this.pV = [0, 1].map(() => line(this.pG, 0, 0, 0, 0, "k-dim", 2.5, { "stroke-dasharray": "5 7" }));
    this.pT = lab(this.pG, 0, 0, "", "rl-l rl-halo s-ink", "middle", 26);
    // les repères de deux maxima voisins, et le décalage horaire τ
    this.dG = E("g", {}, Gc);
    this.dVi = line(this.dG, 0, 0, 0, 0, "k-a", 3, { "stroke-dasharray": "6 6" });
    this.dVu = line(this.dG, 0, 0, 0, 0, "k-ink", 3, { "stroke-dasharray": "6 6" });
    this.dA = E("g", {}, this.dG);
    this.dL = cote(this.dA);
    this.dT = lab(this.dA, 0, 0, "*τ*", "rl-g rl-halo s-ink", "start", 32);
    // le régime transitoire
    this.tG = E("g", {}, Gc);
    this.tL = line(this.tG, 0, 0, 0, 0, "k-dim", 3, { "stroke-dasharray": "5 7" });
    this.tD = cote(this.tG);
    this.tT = lab(this.tG, 0, 0, "régime transitoire", "rl-l rl-halo s-ink", "middle", 26);
  },

  render() {
    const p = this.p, N = p.N, Rt = p.Rt, tmax = p.tmax;
    const X = (ms) => X0 + ((X1 - X0) * ms) / tmax;
    const Um = U_EFF * Math.SQRT2, Im = Ieff(N, Rt) * Math.SQRT2;
    const Yu = (v) => UC - (UA * v) / Um, Yi = (v) => IC - (IA * v) / Im;
    this.ti.set(p.tit || "Le GBF et le circuit", p.sub);

    /* l'axe des temps, gradué en ms, et les deux axes sans graduation */
    const key = ["a", tmax].join();
    if (this._k !== key) {
      this._k = key;
      const ax = this.ax; ax.textContent = "";
      E("line", { x1: X0, y1: IB, x2: X1 + 10, y2: IB, class: "k-dim", "stroke-width": 2 }, ax);
      E("line", { x1: X0, y1: UT - 12, x2: X0, y2: UB, class: "k-dim", "stroke-width": 2 }, ax);
      E("line", { x1: X0, y1: UC, x2: X1, y2: UC, class: "k-dim", "stroke-width": 2, "stroke-dasharray": "3 8" }, ax);
      E("line", { x1: X0, y1: IT - 12, x2: X0, y2: IB, class: "k-dim", "stroke-width": 2 }, ax);
      E("line", { x1: X0, y1: IC, x2: X1, y2: IC, class: "k-dim", "stroke-width": 2, "stroke-dasharray": "3 8" }, ax);
      TICKS.filter((v) => v <= tmax + 1e-9).forEach((v) => { E("line", { x1: X(v), x2: X(v), y1: IB, y2: IB + 7, class: "k-dim", "stroke-width": 2 }, ax); lab(ax, X(v), IB + 30, fr(v, 0), "t-sous s-c", "middle", 22); });
      lab(ax, X1 + 10, IB + 60, "*t* (ms)", "rl-l s-c", "end", 22);
    }
    const trans = p.reg === "trans", iF = (ms) => (trans ? iTrans(ms * 1e-3, N, Rt) : iPerm(ms * 1e-3, N, Rt));
    this.uCv.setAttribute("d", courbe((ms) => uPerm(ms * 1e-3, N), 0, tmax, X, Yu, 400)); show(this.uCv, p.uo);
    this.uCv.style.display = p.uo > 0.01 ? "" : "none";
    this.iCv.setAttribute("d", courbe(iF, 0, tmax, X, Yi, 400)); this.iCv.style.strokeDashoffset = 1000 * (1 - clamp(p.ii, 0, 1));
    show(this.iCv, p.ii > 0.001 ? 1 : 0);
    show(this.uLab, p.uo); show(this.iLab, clamp(p.ii * 4, 0, 1));
    const t0 = 1e3;

    /* la période T, entre deux maxima voisins de i */
    const kT = Math.max(1, Math.round(tmax * 1e-3 * N * 0.4));
    const a1 = tMaxI(kT, N, Rt) * t0, a2 = tMaxI(kT + 1, N, Rt) * t0, yP = IT - 4;
    this.pL.set(X(a1), X(a2), yP); setX(this.pT, (X(a1) + X(a2)) / 2); setY(this.pT, yP - 14); setFx(this.pT, `*T* = ${fr(t0 / N, 0)} ms`);
    this.pV.forEach((v, j) => { const x = X(j ? a2 : a1); setL(v, x, yP, x, Yi(Im)); });
    show(this.pG, p.per * clamp(p.ii * 4, 0, 1));

    /* deux maxima voisins : celui de i, celui de u, et leur écart */
    const kD = Math.max(1, Math.round(tmax * 1e-3 * N * 0.5)), ti = tMaxI(kD, N, Rt) * t0, tu = tMaxU(kD, N) * t0;
    const ecart = Math.abs(tu - ti) > 0.02;
    setL(this.dVi, X(ti), UT - 6, X(ti), IB); setL(this.dVu, X(tu), UT - 6, X(tu), IB);
    const yD = (UB + IT) / 2 + 2;
    this.dL.set(X(Math.min(ti, tu)), X(Math.max(ti, tu)), yD);
    setX(this.dT, X(Math.max(ti, tu)) + 14); setY(this.dT, yD + 10);
    show(this.dVu, ecart ? p.dec : 0); show(this.dA, ecart ? p.dec : 0);
    show(this.dVi, p.dec * clamp(p.ii * 4, 0, 1));
    show(this.dG, 1);

    /* le régime transitoire : les 40 premières ms */
    setL(this.tL, X(40), IT - 12, X(40), IB); this.tD.set(X(0), X(40), IT - 6);
    setX(this.tT, X(20)); setY(this.tT, IT - 22);
    show(this.tG, p.trm);

    /* les lectures */
    setFx(this.rN, p.Nt || ""); show(this.rN, p.Nt ? 1 : 0);
    setFx(this.rL, p.lectT || ""); show(this.rL, p.lect);
  },
});
}
