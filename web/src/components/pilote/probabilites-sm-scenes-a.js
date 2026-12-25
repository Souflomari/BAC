/* eslint-disable */
// @ts-nocheck
/**
 * Scène `courbe` de « Compléments pour les SM » : la figure-clé. Copie ADAPTÉE de `courbe` (tvi-scenes-a.js : segments, points pleins,
 * cercles vides, graduations) et des colonnes de `loi` (variable-aleatoire-scenes-a.js), sur le même axe.
 *
 *   L     la loi (probabilites-sm-outils.js) ; vue : « deux » (colonnes et escalier), « loi » (colonnes seules), « esc » (escalier seul)
 *   x     le curseur : les colonnes déjà dépassées se remplissent ; cur, 0 à 1 : il se voit
 *   t     l'escalier est tracé jusqu'à t
 *   pts   0 à 1 : les points pleins et les cercles vides ; nu, 0 à 1 : deux points sans remplissage au saut numéro j
 *   lq    les paliers dont la hauteur est écrite (0 : avant la première valeur) ; lab, 0 à 1 : elle se voit
 *   mj    la marche mesurée, mt son texte, mo de 0 à 1 ; demi, 0 à 1 : la ligne à 1/2
 * Avant une réponse, t et x ne dépassent pas ce que l'étape a montré ; pts vaut 0 avant `cote`, et aucune hauteur n'y est écrite.
 */
import { ecr, LOIS, paliers, red } from "./probabilites-sm-outils";

const X0 = 120, X1 = 930;
const DECIMALE = ["Li", "W"], SOUS = ["T10", "B10"]; // hauteurs en décimales ; hauteurs écrites sous leur palier
/** la hauteur d'un palier, comme on l'écrit */
export const haut = (k, f) => (f[0] === f[1] ? "1" : f[0] === 0 ? "0" : DECIMALE.includes(k) ? String(f[0] / f[1]).replace(".", ",") : ecr(k === "T10" || k === "R" ? red(f) : f));

export function scenesA(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => v.toFixed(1), u01 = (v) => clamp(v, 0, 1), NV = 8;

  scene("courbe", {
    p: { L: "X", vue: "deux", x: -9, cur: 0, t: -9, fr: 1, pts: 0, nu: 0, j: 1, lq: [], lab: 1, mj: 0, mt: "", mo: 0, demi: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      const tr = (cls, w, p, d) => E("line", { class: cls, "stroke-width": w, ...(d ? { "stroke-dasharray": d } : {}) }, p);
      // les colonnes
      this.B = E("g", {}, g); this.bx = tr("k-ink", 4, this.B);
      this.b = Array.from({ length: NV }, () => ({ r: E("rect", { rx: 5, class: "cell ps-cadre" }, this.B), t: fx(this.B, 0, 0, "", "s-ink ps-f", "middle", 34), v: fx(this.B, 0, 0, "", "s-ink ps-f", "middle", 36) }));
      // l'escalier
      this.S = E("g", {}, g); this.sx = tr("k-ink", 3, this.S); this.sy = tr("k-ink", 3, this.S);
      this.un = tr("k-dim", 2, this.S, "3 8"); this.y0 = fx(this.S, X0 - 26, 0, "0", "s-dim ps-f", "end", 34); this.y1 = fx(this.S, X0 - 26, 0, "1", "s-dim ps-f", "end", 34);
      this.de = tr("k-ink", 3, this.S, "14 8"); this.det = fx(this.S, X0 - 14, 0, "1/2", "s-ink ps-f", "end", 34);
      this.v = Array.from({ length: NV }, () => fx(this.S, 0, 0, "", "s-ink ps-f", "middle", 36));
      this.c = tr("k-ink", 3, this.S, "7 6"); this.cp = E("path", { d: "M0 0 L15 -24 H-15 Z", class: "s-ink" }, this.S);
      this.r = Array.from({ length: NV }, () => tr("k-dim", 3, this.S, "5 6"));
      this.h = Array.from({ length: NV + 1 }, () => ({ l: tr("k-a", 8, this.S), t: fx(this.S, 0, 0, "", "s-ink ps-f", "middle", 34) }));
      this.o = Array.from({ length: NV }, () => ({ v: E("circle", { r: 10, class: "s-bg k-a", "stroke-width": 5 }, this.S), p: E("circle", { r: 12, class: "s-a" }, this.S) }));
      this.n = [0, 1].map(() => E("circle", { r: 14, class: "s-bg k-ink", "stroke-width": 5 }, this.S));
      this.cd = E("circle", { r: 13, class: "s-ink" }, this.S); // où l'on en est
      this.m = tr("k-ink", 6, this.S); this.mt = fx(this.S, 0, 0, "", "s-ink ps-f", "start", 36);
    },
    render() {
      const p = this.p, L = LOIS[p.L], nv = L.x.length, a = L.x[0] - 1, b = L.x[nv - 1] + 1, U = (X1 - X0) / (b - a), X = (v) => X0 + (v - a) * U;
      const deux = p.vue === "deux", bar = p.vue !== "esc", esc = p.vue !== "loi", B0 = deux ? 282 : 560, BH = deux ? 108 : 350, Y0 = deux ? 584 : 566, YH = deux ? 196 : 380, Y = (h) => Y0 - h * YH;
      this.T.set(p.ti, p.su); show(this.B, bar ? 1 : 0); show(this.S, esc ? 1 : 0);
      const pos = (l, x1, y1, x2, y2) => { l.setAttribute("x1", f1(x1)); l.setAttribute("y1", f1(y1)); l.setAttribute("x2", f1(x2)); l.setAttribute("y2", f1(y2)); };
      const mets = (t, x, y) => { t.setAttribute("x", f1(x)); t.setAttribute("y", f1(y)); };
      pos(this.bx, X0, B0, X1, B0);
      const mx = Math.max(...L.n), w = Math.min(86, U * 0.6), nom = (v) => (v < 0 ? `−${-v}` : String(v));
      this.b.forEach((e, i) => {
        const on = i < nv; show(e.r, on ? 1 : 0); show(e.v, on ? 1 : 0); show(e.t, on ? u01(p.fr) : 0); if (!on) return;
        const h = Math.max(4, (BH * L.n[i]) / mx), x = X(L.x[i]);
        e.r.setAttribute("x", f1(x - w / 2)); e.r.setAttribute("y", f1(B0 - h)); e.r.setAttribute("width", f1(w)); e.r.setAttribute("height", f1(h));
        e.r.setAttribute("class", `cell ps-cadre${p.x >= L.x[i] - 1e-6 ? " hl-a" : ""}`);
        setFx(e.t, ecr([L.n[i], L.d])); mets(e.t, x, B0 - h - 12); setFx(e.v, nom(L.x[i])); mets(e.v, x, B0 + 40);
      });
      if (!esc) return;
      const mj = Math.round(p.mj), j = Math.min(Math.round(p.j), nv - 1); // un indice ne se mélange pas d’une étape à l’autre
      const H = paliers(L).map(([n, d]) => n / d), F = paliers(L), t = Math.min(p.t, b), trace = t > a;
      pos(this.sx, X0, Y0, X1, Y0); pos(this.sy, X0, Y0, X0, Y(1) - 14); pos(this.un, X0, Y(1), X1, Y(1)); mets(this.y0, X0 - 26, Y0 + 12); mets(this.y1, X0 - 26, Y(1) + 12);
      pos(this.de, X0, Y(0.5), X1, Y(0.5)); mets(this.det, X0 - 14, Y(0.5) + 12); show(this.de, u01(p.demi)); show(this.det, u01(p.demi));
      this.v.forEach((e, i) => { show(e, i < nv ? 1 : 0); if (i < nv) { setFx(e, nom(L.x[i])); mets(e, X(L.x[i]), Y0 + 42); } });
      this.h.forEach((e, i) => {
        const g0 = i ? L.x[i - 1] : a, d0 = i < nv ? L.x[i] : b, on = i <= nv && trace && t > g0 + 1e-6, fin = Math.min(t, d0); show(e.l, on ? 1 : 0);
        if (on) pos(e.l, X(g0), Y(H[i]), X(fin), Y(H[i]));
        // jamais en avance sur le tracé
        const lu = i <= nv && p.lq.includes(i) && t >= (g0 + d0) / 2;
        show(e.t, lu ? u01(p.lab) : 0);
        if (lu) { setFx(e.t, haut(p.L, F[i])); mets(e.t, (X(g0) + X(d0)) / 2, Y(H[i]) + (SOUS.includes(p.L) ? 42 : -16)); }
      });
      this.r.forEach((e, i) => { const on = i < nv && t >= L.x[i] - 1e-6; show(e, on ? 1 : 0); if (on) pos(e, X(L.x[i]), Y(H[i]), X(L.x[i]), Y(H[i + 1])); });
      this.o.forEach((e, i) => {
        const on = i < nv; show(e.v, on && t >= L.x[i] - 0.03 ? u01(p.pts) : 0); show(e.p, on && t >= L.x[i] - 1e-6 ? u01(p.pts) : 0); if (!on) return;
        e.v.setAttribute("cx", f1(X(L.x[i]))); e.v.setAttribute("cy", f1(Y(H[i]))); e.p.setAttribute("cx", f1(X(L.x[i]))); e.p.setAttribute("cy", f1(Y(H[i + 1])));
      });
      this.n.forEach((e, k) => { show(e, u01(p.nu)); e.setAttribute("cx", f1(X(L.x[j]))); e.setAttribute("cy", f1(Y(H[j + k]))); });
      const xm = X(L.x[mj] ?? a) + 26; pos(this.m, xm, Y(H[mj]), xm, Y(H[mj + 1] ?? 0)); show(this.m, u01(p.mo));
      setFx(this.mt, p.mt); mets(this.mt, xm + 16, (Y(H[mj]) + Y(H[mj + 1] ?? 0)) / 2 + 13); show(this.mt, u01(p.mo));
      const cx = X(clamp(p.x, a, b)), hy = deux ? 372 : Y(1) - 20; pos(this.c, cx, hy, cx, Y0); show(this.c, u01(p.cur)); show(this.cp, u01(p.cur)); this.cp.setAttribute("transform", `translate(${f1(cx)} ${hy})`);
      let q = 0; L.x.forEach((v, i) => { if (p.x >= v - 1e-6) q = H[i + 1]; }); show(this.cd, u01(p.cur) * (1 - u01(p.nu * 9))); this.cd.setAttribute("cx", f1(cx)); this.cd.setAttribute("cy", f1(Y(q)));
    },
  });
}
