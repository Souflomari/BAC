/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Lois et groupes », première partie : `matelas` (une figure qui se transforme, d'après `plan` des leçons sur les
 * complexes), `tables` (une ou deux tables 4 × 4, d'après `grille` et `trois` du dénombrement), `cadran` (un cercle et un point
 * qui tourne, d'après `plan`) et `axes` (deux droites graduées, d'après `axe`). Aucune couleur écrite en dur.
 *
 * L'image est une fonction pure des paramètres.
 *   · `matelas` : suite (les gestes, « CP »), u (de 0 à la longueur de la suite : où l'on en est), mini (les quatre positions,
 *     celles déjà vues en trait plein), lg et lo (une ligne sous la figure) ;
 *   · `tables` : a, b (« M », « H », « I »), bo (la seconde table), vide (cases sans valeur), sel (la case demandée), dg (la
 *     diagonale), cl (les cases égales prennent la même teinte), lg, lo ;
 *   · `cadran` : h (l'heure, un réel : l'aiguille passe par toutes les positions), lg, lo ;
 *   · `axes` : pt (les points, noms X), ht (l'axe du haut et les flèches), lg, l1, lh, l2 (les deux égalités).
 * Garde (M9) : rien de ce qui répond n'est montré avant la réponse : `bo`, `dg`, `cl`, `ht`, `lo` valent 0 dans `set`.
 */
import { agir, GESTES, TABLE_M, TABLE_H, TABLE_I, NOMS_I } from "./structures-groupes-outils";

export function scenesA(ctx, O) {
const { E, show, scene, clamp } = ctx;
const { titre, tx, setFx } = O;
const u01 = (v) => clamp(v, 0, 1), f1 = (v) => v.toFixed(1);

/* ---------- le matelas ---------- */
/** un matelas dessiné autour de (0, 0) : la bande est au bout marqué, le disque (plein ou vide) dit la face */
function dessin(g, w, h, e) {
  const G = E("g", {}, g);
  const r = E("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 12, class: "cell", "stroke-width": e }, G);
  const b = E("rect", { x: -w / 2 + w * 0.05, y: -h / 2 + h * 0.1, width: w * 0.06, height: h * 0.8, class: "s-ink" }, G);
  const d = E("circle", { cx: 0, cy: 0, r: h * 0.17, class: "k-ink", "stroke-width": e * 1.4 }, G);
  return { G, r, face: (f) => { d.setAttribute("class", f ? "k-ink nofill" : "k-ink s-ink"); } };
}
scene("matelas", {
  p: { suite: "", u: 0, mini: 0, lg: "", lo: 0, ti: "", su: "" },
  build(g) {
    this.ti = titre(g, "", "");
    E("line", { x1: 236, x2: 236, y1: 158, y2: 432, class: "k-ink", "stroke-width": 9, "stroke-linecap": "round" }, g);
    tx(g, 214, 304, "tête du lit", 28.4, "s-dim", "middle").setAttribute("transform", "rotate(-90 206 298)");
    this.m = dessin(g, 480, 230, 3);
    this.L = tx(g, 500, 492, "", 34, "s-ink sg-f", "middle");
    this.mg = E("g", {}, g);
    tx(this.mg, 500, 540, "les positions vues avec ce geste", 28.4, "s-dim", "middle");
    this.pos = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([f, t], i) => {
      const G = E("g", { transform: `translate(${185 + i * 210} 620)` }, this.mg), k = dessin(G, 170, 84, 2);
      k.face(f); if (t) k.G.setAttribute("transform", "rotate(180)");
      const c = E("rect", { x: -85, y: -42, width: 170, height: 84, rx: 7, class: "k-dim nofill", "stroke-width": 2, "stroke-dasharray": "6 8" }, G);
      return { k, c, cle: `${f},${t}` };
    });
  },
  /** la position après les n premiers gestes */
  apres(n) { return [...this.p.suite].slice(0, n).reduce((s, x) => agir(s, x), [0, 0]); },
  render() {
    const p = this.p, n = p.suite.length, u = clamp(p.u, 0, n), i = Math.min(Math.floor(u + 1e-6), n), v = i < n ? u - i : 0, gs = p.suite[i] || "N";
    this.ti.set(p.ti, p.su);
    const [f, t] = this.apres(i), a = Math.PI * u01(v), k = Math.cos(a), moitie = v > 0.5;
    const tour = gs === "P" ? 180 * v : 0, sx = gs === "T" ? k : 1, sy = gs === "C" ? Math.max(0.02, Math.abs(k)) : 1;
    const sxx = Math.abs(sx) < 0.02 ? 0.02 : sx;
    // en tournant à plat, le matelas (480 × 230) se dresse : on le réduit pour qu’il reste entre le titre et la rangée du bas
    const r = (tour * Math.PI) / 180, z = Math.min(1, 330 / (480 * Math.abs(Math.sin(r)) + 230 * Math.abs(Math.cos(r))));
    this.m.G.setAttribute("transform", `translate(500 295) rotate(${f1((t ? 180 : 0) + tour)}) scale(${(sxx * z).toFixed(3)} ${(sy * z).toFixed(3)})`);
    this.m.face(moitie && (gs === "C" || gs === "T") ? 1 - f : f);
    setFx(this.L, p.lg); show(this.L, p.lo);
    show(this.mg, p.mini);
    const vus = new Set(); for (let j = 0; j <= i; j++) vus.add(this.apres(j).join());
    this.pos.forEach((q) => { const on = vus.has(q.cle); show(q.k.G, on ? 1 : 0); show(q.c, on ? 0 : 1); });
  },
});

/* ---------- les tables ---------- */
const HEURES = ["0 h", "1 h", "2 h", "3 h"];
const TT = {
  M: { nom: "le matelas", tete: GESTES, v: TABLE_M },
  H: { nom: "l’horloge", tete: HEURES, v: TABLE_H.map((l) => l.map((x) => `${x} h`)) },
  I: { nom: "les nombres, avec ×", tete: NOMS_I, v: TABLE_I },
};
const ital = (s) => s.replace("i", "*i*");
const TEINTES = [0, 0.09, 0.19, 0.31];
scene("tables", {
  p: { a: "M", b: "", bo: 0, vide: "", sel: "", dg: 0, cl: 0, lg: "", lo: 1, ti: "", su: "" },
  build(g) {
    this.ti = titre(g, "", "");
    this.T = [0, 1].map(() => {
      const G = E("g", {}, g), nom = tx(G, 0, 0, "", 28.4, "s-dim", "middle");
      const hc = [0, 1, 2, 3].map(() => tx(G, 0, 0, "", 32, "s-ink sg-f", "middle")), hr = [0, 1, 2, 3].map(() => tx(G, 0, 0, "", 32, "s-ink sg-f", "middle"));
      const C = Array.from({ length: 16 }, () => ({ r: E("rect", { rx: 6, class: "cell", "stroke-width": 2 }, G), o: E("rect", { rx: 6, class: "s-ink" }, G), t: tx(G, 0, 0, "", 32, "s-ink", "middle") }));
      return { G, nom, hc, hr, C };
    });
    this.L = tx(g, 500, 680, "", 32, "s-ink sg-f", "middle");
  },
  render() {
    const p = this.p, deux = !!p.b, w = deux ? 86 : 98, h = deux ? 84 : 92;
    this.ti.set(p.ti, p.su);
    [p.a, p.b].forEach((k, z) => {
      const B = this.T[z], D = TT[k]; show(B.G, D ? (z ? p.bo : 1) : 0); if (!D) return;
      const x0 = deux ? 14 + z * 500 : 255, y0 = deux ? 164 : 126;
      const cx = (c) => x0 + (c + 1.5) * w, cy = (r) => y0 + (r + 1.5) * h;
      B.nom.setAttribute("x", x0 + 3 * w); B.nom.setAttribute("y", y0 + 4); setFx(B.nom, deux ? D.nom : "");
      D.tete.forEach((t, i) => { B.hc[i].setAttribute("x", cx(i)); B.hc[i].setAttribute("y", y0 + h * 0.72); setFx(B.hc[i], ital(t)); B.hr[i].setAttribute("x", x0 + w / 2); B.hr[i].setAttribute("y", cy(i) + 11); setFx(B.hr[i], ital(t)); });
      B.C.forEach((c, i) => {
        const r = Math.floor(i / 4), q = i % 4, id = `${r}${q}`, val = D.v[r][q], vide = !z && p.vide.split(",").includes(id), sel = !z && p.sel === id;
        [c.r, c.o].forEach((x) => { x.setAttribute("x", cx(q) - w / 2 + 4); x.setAttribute("y", cy(r) - h / 2 + 4); x.setAttribute("width", w - 8); x.setAttribute("height", h - 8); });
        c.o.style.opacity = (TEINTES[D.tete.indexOf(val)] * p.cl).toFixed(3);
        c.r.setAttribute("class", `cell${sel || (!z && r === q && p.dg > 0.02) ? " hl-a" : ""}`); c.r.style.strokeWidth = sel ? "5px" : "";
        c.t.setAttribute("x", cx(q)); c.t.setAttribute("y", cy(r) + 11); setFx(c.t, sel ? "?" : vide ? "" : ital(val));
      });
    });
    setFx(this.L, p.lg); show(this.L, p.lo); this.L.setAttribute("y", deux ? 660 : 640);
  },
});

/* ---------- le cadran à quatre heures ---------- */
scene("cadran", {
  p: { h: 3, lg: "", lo: 0, ti: "", su: "" },
  build(g) {
    this.ti = titre(g, "", "");
    const X = 500, Y = 360, R = 190;
    E("circle", { cx: X, cy: Y, r: R, class: "k-ink nofill", "stroke-width": 3 }, g);
    HEURES.forEach((t, i) => {
      const a = (i * Math.PI) / 2, s = Math.sin(a), c = -Math.cos(a);
      E("line", { x1: X + s * (R - 16), y1: Y + c * (R - 16), x2: X + s * (R + 8), y2: Y + c * (R + 8), class: "k-ink", "stroke-width": 4 }, g);
      tx(g, X + s * (R + 52), Y + c * (R + 36) + 11, t, 34, "s-ink sg-f", "middle");
    });
    this.a = E("line", { x1: X, y1: Y, x2: X, y2: Y - 140, class: "k-a", "stroke-width": 8, "stroke-linecap": "round" }, g);
    E("circle", { cx: X, cy: Y, r: 9, class: "s-ink" }, g);
    this.L = tx(g, 500, 672, "", 34, "s-ink sg-f", "middle");
  },
  render() { const p = this.p; this.ti.set(p.ti, p.su); this.a.setAttribute("transform", `rotate(${f1(p.h * 90)} 500 360)`); setFx(this.L, p.lg); show(this.L, p.lo); },
});

/* ---------- deux droites : la même position, deux noms ---------- */
const YB = 480, YH = 250;                    // en bas, le même point s'appelle X + 3
const ECH = [{ U: 66, X0: 190 }, { U: 190, X0: 540 }];         // ec : deux échelles (l'abscisse X = 0 est en X0)
const FR = { "-0.5": "−1/2", 2.5: "5/2" }, nom = (v) => FR[v] || String(v).replace("-", "−");
scene("axes", {
  p: { pt: "2,4,8", ec: 0, ht: 0, lg: "", l1: 1, lh: "", l2: 0, ti: "", su: "" },
  build(g) {
    this.ti = titre(g, "", "");
    this.z = [];
    const droite = (G, y, trou, t) => {
      E("line", { x1: 60, x2: 940, y1: y, y2: y, class: "k-ink", "stroke-width": 3 }, G);
      this.z.push(E("circle", { cx: 0, cy: y, r: 10, class: "s-bg k-ink", "stroke-width": 3 }, G), tx(G, 0, y + (t ? 50 : -26), trou, 30, "s-dim", "middle"));
    };
    this.h = E("g", {}, g);
    droite(this.h, YH, "0", 0); tx(this.h, 940, YH + 44, "ℝ~, avec ×", 28.4, "s-dim", "end");
    droite(g, YB, "3", 1); tx(g, 940, YB - 24, "ℝ − {3}, avec *", 28.4, "s-dim", "end");
    this.fl = E("line", { x1: 0, x2: 0, y1: YH + 12, y2: YB - 12, class: "k-dim", "stroke-width": 2, "stroke-dasharray": "5 8" }, this.h);
    this.P = [0, 1, 2].map(() => ({
      l: E("line", { class: "k-a", "stroke-width": 3 }, this.h), b: E("circle", { cy: YB, r: 11, class: "s-ink" }, g), h: E("circle", { cy: YH, r: 11, class: "s-ink" }, this.h),
      tb: tx(g, 0, YB + 50, "", 34, "s-ink sg-f", "middle"), th: tx(this.h, 0, YH - 26, "", 34, "s-ink sg-f", "middle") }));
    this.L = tx(g, 500, 610, "", 34, "s-ink sg-f", "middle"); this.H = tx(g, 500, 156, "", 34, "s-ink sg-f", "middle");
  },
  render() {
    const p = this.p, V = p.pt ? p.pt.split(",").map(Number) : [], { U, X0 } = ECH[p.ec > 0.5 ? 1 : 0], px = (x) => X0 + x * U;
    this.z.forEach((e) => e.setAttribute(e.tagName === "circle" ? "cx" : "x", X0)); this.fl.setAttribute("x1", X0); this.fl.setAttribute("x2", X0);
    this.ti.set(p.ti, p.su); show(this.h, u01(p.ht));
    this.P.forEach((q, i) => {
      const on = i < V.length, x = on ? px(V[i]) : 0;
      [q.b, q.h].forEach((c) => { c.setAttribute("cx", f1(x)); show(c, on ? 1 : 0); });
      q.l.setAttribute("x1", f1(x)); q.l.setAttribute("x2", f1(x)); q.l.setAttribute("y1", YB - 12); q.l.setAttribute("y2", f1(YB - 12 - (YB - YH - 24) * u01(p.ht))); show(q.l, on ? 1 : 0);
      q.tb.setAttribute("x", f1(x)); q.th.setAttribute("x", f1(x)); setFx(q.tb, on ? nom(V[i] + 3) : ""); setFx(q.th, on ? nom(V[i]) : "");
    });
    setFx(this.L, p.lg); show(this.L, p.l1); setFx(this.H, p.lh); show(this.H, p.l2);
  },
});
}
