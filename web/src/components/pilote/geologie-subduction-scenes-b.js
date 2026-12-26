/* eslint-disable */
// @ts-nocheck
/**
 * « Ce qui fond sous les volcans » : `profondeur` (patron : `courbe` de « Une Terre à −18 °C »), la température en haut, la pression ou la profondeur vers le bas,
 *   un jeu à la fois : `pt` (domaines, un point, la descente), `solidus`, `bac17f`, `bac26` ; `mineraux` (patron : `table`), un tableau ou les quatre lames ; `end`, le bilan.
 */
import { clamp, lerp, f1, fr, DOMAINES, SOLIDUS, LOIN, loin, interp, trajet, pression, TABLES, LAMES, BAC17, BAC26 } from "./geologie-subduction-outils.js";

export function scenesGraphes(ctx, O, { FIN = [] }) {
  const { E, scene } = ctx, { repere, fx, setFx, titre, show, coupe, bloc, trait } = O;

  /** un repère, la température en haut ; rend les deux échelles */
  function repereP(g, { x0 = 120, x1 = 900, y0 = 180, y1 = 670, tx, tv, gy, uy, dy = 0, droite, ud, ux = "température (°C)" }) {
    const X = (v) => x0 + ((x1 - x0) * (v - tx[0])) / (tx[1] - tx[0]), Y = (v) => y0 + ((y1 - y0) * (v - gy[0])) / (gy[1] - gy[0]);
    E("line", { x1: x0, y1: y0, x2: x1, y2: y0, class: "k-ink", "stroke-width": 4 }, g); E("line", { x1: x0, y1: y0, x2: x0, y2: y1, class: "k-ink", "stroke-width": 4 }, g);
    tv.forEach((v) => { E("line", { x1: X(v), y1: y0, x2: X(v), y2: y1, class: "k-line", "stroke-width": 2 }, g); fx(g, X(v), y0 - 14, String(v), "ge-p s-ink", "middle"); });
    gy[2].forEach((v) => { E("line", { x1: x0, y1: Y(v), x2: x1, y2: Y(v), class: "k-line", "stroke-width": 2 }, g); fx(g, x0 - 12, Y(v) + 11, fr(v, dy), "ge-p s-ink", "end"); });
    fx(g, x1, y0 - 60, ux, "ge-p s-ink", "end"); fx(g, 8, y0 - 60, uy, "ge-p s-ink");
    if (droite) { E("line", { x1, y1: y0, x2: x1, y2: y1, class: "k-ink", "stroke-width": 4 }, g); droite.forEach(([v, y]) => { E("line", { x1, y1: Y(y), x2: x1 + 10, y2: Y(y), class: "k-ink", "stroke-width": 4 }, g); fx(g, x1 + 16, Y(y) + 11, String(v), "ge-p s-ink"); }); if (ud) fx(g, 992, y1 + 34, ud, "ge-p s-ink", "end"); }
    return { X, Y };
  }
  const poly = (P, { X, Y }, z = true) => `M${P.map(([a, b]) => `${f1(X(a))} ${f1(Y(b))}`).join(" L")}${z ? " Z" : ""}`;
  /** une courbe [km, °C] échantillonnée */
  const courbeKm = (L, R, a, b, n = 60) => `M${Array.from({ length: n + 1 }, (_, i) => { const km = lerp(a, b, i / n); return `${f1(R.X(interp(L, km)))} ${f1(R.Y(km))}`; }).join(" L")}`;
  /** la même, adoucie */
  const douce = (L, R) => { const P = L.map(([k, t]) => [R.X(t), R.Y(k)]); if (P.length < 3) return `M${P.map((q) => q.map(f1).join(" ")).join(" L")}`; let d = `M${P[0].map(f1).join(" ")}`; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)]; d += ` C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; } return d; };

  scene("profondeur", {
    p: { jeu: "pt", dom: 0, nom: 0, T: 300, P: 1, pt: 1, g: 0, s: 0, ro: 0, bas: 0, h: 0, sec: 1, geo: 0, z: 0, leg: 0, rr: 0, n: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const G = (k) => (this.G[k] = E("g", {}, g));
      { // température, pression, profondeur : les domaines des minéraux
        const c = G("pt"), R = (this.R = repereP(c, { tx: [0, 800], tv: [0, 200, 400, 600, 800], gy: [0, 2.2, [0, 0.5, 1, 1.5, 2]], dy: 1, uy: "pression (GPa)", droite: [20, 40, 60].map((k) => [k, pression(k)]), ud: "profondeur (km)" }));
        this.dom = E("g", {}, c); this.noms = E("g", {}, c); this.fac = E("g", {}, c);
        DOMAINES.forEach((d) => { E("path", { d: poly(d.pts, R), class: "ge-dom k-ink", "stroke-width": 4, "stroke-linejoin": "round" }, this.dom); const [x, y] = [R.X(d.lab[0]), R.Y(d.lab[1])], M = d.k === "vert" ? ["plagioclase", "+ chlorite + actinote"] : [d.mine[0], `+ ${d.mine[1]}`]; M.forEach((t, i) => fx(this.noms, x, y + (i ? 32 : -4), t, "ge-p s-ink", "middle"));
          if (d.k === "vert") fx(this.fac, R.X(270), R.Y(0.2), d.facies, "ge-n s-ink", "middle"); else { const [a, b, x2, y2] = d.k === "bleu" ? [125, 1.72, 180, 0.82] : [655, 0.85, 505, 1.2]; repere(this.fac, R.X(a), R.Y(b), R.X(x2), R.Y(y2), d.facies); } });
        // les mêmes noms, à droite du dessin, quand trois roches occupent les domaines
        this.nd = E("g", {}, c); [[["plagioclase,", "chlorite,", "actinote"], 0.25, 300, 0.12], [["plagioclase,", "glaucophane"], 0.82, 400, 0.72], [["grenat,", "jadéite"], 1.72, 500, 1.45]].forEach(([M, P, tx, ty]) => { const x = R.X(568), y = R.Y(P); trait(this.nd, `M${f1(x - 8)} ${f1(y)} L${f1(R.X(tx))} ${f1(R.Y(ty))}`, "k-ink", 3); E("circle", { cx: R.X(tx), cy: R.Y(ty), r: 6, class: "s-ink" }, this.nd); M.forEach((t, i) => fx(this.nd, x, y + 11 + (i - (M.length - 1) / 2) * 36, t, "ge-p s-ink", "start")); });
        this.bas = trait(c, `M${R.X(0)} ${R.Y(0.49)} H${R.X(338)}`, "k-a", 7);
        this.gd = E("g", {}, c); this.gh = trait(this.gd, "", "k-a", 5, "10 10"); this.gv = trait(this.gd, "", "k-a", 5, "10 10");
        this.ro = E("g", {}, c); this.tr = trait(this.ro, "", "ge-halo", 14); this.tr2 = trait(this.ro, "", "k-ink", 7); this.lo = E("circle", { r: 15, class: "s-bg k-ink", "stroke-width": 5 }, this.ro); this.pq = E("circle", { r: 17, class: "s-a k-ink", "stroke-width": 4 }, this.ro); this.pl = fx(this.ro, 0, 0, "à l’écart", "ge-n s-ink", "start");
        this.rr = [[200, 0.3, "R₁"], [310, 0.9, "R₂"], [464, 1.8, "R₃"]].map(([a, b, t]) => { const gg = E("g", {}, c); E("circle", { cx: R.X(a), cy: R.Y(b), r: 15, class: "s-a k-ink", "stroke-width": 4 }, gg); fx(gg, R.X(a) + 24, R.Y(b) + 14, t, "ge-g s-ink"); return gg; });
        this.pt = E("circle", { r: 16, class: "s-a k-ink", "stroke-width": 4 }, c);
      }
      { // la péridotite : sans eau, avec eau, puis la température sous les volcans
        const c = G("solidus"), R = (this.S = repereP(c, { x1: 925, tx: [0, 2000], tv: [0, 500, 1000, 1500, 2000], gy: [0, 220, [0, 50, 100, 150, 200]], uy: "profondeur (km)" }));
        this.z = E("path", { class: "ge-zone" }, c); const P = []; for (let k = 86; k <= 159; k++) P.push([loin(k), k]); for (let k = 159; k >= 86; k--) P.push([interp(SOLIDUS.eau, k), k]); this.z.setAttribute("d", poly(P, R));
        this.sec = trait(c, douce(SOLIDUS.sec, R), "k-ink", 7); this.eau = trait(c, "", "k-ink", 7, "20 12"); this.geo = trait(c, courbeKm(LOIN, R, 0, 215), "k-a", 7);
        this.ls = fx(c, R.X(1665), R.Y(112), "sans eau", "ge-n s-ink"); this.le = fx(c, 0, 0, "avec de l’eau", "ge-n s-ink"); this.lg = E("g", {}, c); bloc(this.lg, R.X(330), R.Y(84), "dans le manteau", 10, "ge-n s-ink");
        this.sol = fx(c, R.X(300), R.Y(172), "tout est solide", "ge-p s-dim", "middle"); this.liq = fx(c, R.X(1985), R.Y(28), "du liquide apparaît", "ge-p s-dim", "end");
        this.p2 = E("circle", { r: 17, cx: R.X(1000), cy: R.Y(100), class: "s-a k-ink", "stroke-width": 4 }, c);
      }
      { // 2017 normale, document 2 : deux figures
        const c = G("bac17f"); this.D17 = {};
        ["a", "b"].forEach((k, j) => { const Q = BAC17[k], x0 = j ? 590 : 84, R = repereP(c, { x0, x1: x0 + 395, y0: 232, y1: 624, tx: [j ? 296 : 0, j ? 1430 : 2060], tv: Q.tx, gy: [0, j ? 165 : 246, Q.ty], uy: "", ux: "" });
          fx(c, x0 + 200, 112, `figure (${k})`, "ge-n s-ink", "middle"); fx(c, x0 + 200, 150, `la ${k === "a" ? "péridotite" : "roche : basalte"}`.replace("la roche : ", "le "), "ge-p s-ink", "middle");
          trait(c, douce(Q.eau, R), "k-ink", 5); trait(c, douce(Q.sec, R), "k-ink", 5); const n = j ? ["3", "4"] : ["1", "2"]; [[Q.eau, n[0], -6], [Q.sec, n[1], 6]].forEach(([L, t]) => { const [km, T] = L[L.length - 1]; E("circle", { cx: R.X(T), cy: R.Y(km) + 10, r: 22, class: "s-bg k-ink", "stroke-width": 4 }, c); fx(c, R.X(T), R.Y(km) + 21, t, "ge-n s-ink", "middle"); });
          Q.D.forEach(([t, P, [a, b]]) => { const h = E("path", { d: poly(P, R), class: "ge-dom2 k-ink", "stroke-width": 4, "stroke-dasharray": "9 6" }, c); this.D17[t] = E("path", { d: poly(P, R), class: "nofill k-a", "stroke-width": 7 }, c); fx(c, R.X(a), R.Y(b) + 11, t, "ge-n s-ink", "middle"); });
          fx(c, R.X(j ? 420 : 350), R.Y(j ? 40 : 60), "S", "ge-n s-ink", "middle"); fx(c, R.X(j ? 1230 : 1600), R.Y(j ? 20 : 30), "S+L", "ge-n s-ink", "middle"); });
        fx(c, 6, 664, "en haut : °C ; à gauche : km", "ge-p s-ink"); fx(c, 994, 664, "S : solide ; L : liquide", "ge-p s-ink", "end"); fx(c, 500, 702, "un cercle : une courbe ; des tirets : un domaine", "ge-p s-ink", "middle");
      }
      { // 2026 normale, document 3
        const c = G("bac26"), R = repereP(c, { x0: 130, x1: 900, tx: [0, 1050], tv: [0, 200, 400, 600, 800, 1000], gy: [0, 2100, [0, 500, 1000, 1500, 2000]], uy: "pression (MPa)" });
        BAC26.bornes.forEach((P) => trait(c, poly(P.map(([a, b]) => [a, Math.min(b, 2090)]), R, false), "k-dim", 4, "9 8")); BAC26.noms.forEach(([t, a, b]) => fx(c, R.X(a), R.Y(b) + 11, t, "ge-p s-dim", "middle"));
        trait(c, douce(BAC26.voie.map(([a, b]) => [b, a]), R), "ge-halo", 14); trait(c, douce(BAC26.voie.map(([a, b]) => [b, a]), R), "k-ink", 7); 
        BAC26.R.forEach(([t, a, b], i) => { E("circle", { cx: R.X(a), cy: R.Y(b), r: 14, class: "s-ink" }, c); const [dx, dy, an] = [[44, 50, "end"], [22, 46, "start"], [-24, 12, "end"], [26, 12, "start"]][i]; fx(c, R.X(a) + dx, R.Y(b) + dy, t, "ge-g s-ink", an); });
      }
    },
    render() {
      const p = this.p, R = this.R, S = this.S; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0);
      show(this.dom, p.dom); show(this.noms, p.dom * (1 - p.ro) * (1 - clamp(p.rr, 0, 1))); this.rr.forEach((x, i) => show(x, clamp(p.rr - i, 0, 1))); show(this.nd, clamp(p.rr, 0, 1)); show(this.fac, p.nom); show(this.bas, p.bas);
      const x = R.X(p.T), y = R.Y(p.P); show(this.pt, p.pt); this.pt.setAttribute("cx", f1(x)); this.pt.setAttribute("cy", f1(y)); show(this.gd, p.g); this.gh.setAttribute("d", `M${R.X(0)} ${f1(y)} H${f1(x)}`); this.gv.setAttribute("d", `M${f1(x)} ${R.Y(0)} V${f1(y)}`);
      show(this.ro, p.ro); { const L = []; for (let i = 0; i <= 40; i++) { const q = trajet((p.s * i) / 40); L.push(`${f1(R.X(q.T))} ${f1(R.Y(q.P))}`); } this.tr.setAttribute("d", `M${L.join(" L")}`); this.tr2.setAttribute("d", `M${L.join(" L")}`); const q = trajet(p.s), xl = R.X(loin(q.km)), yy = R.Y(q.P); this.pq.setAttribute("cx", f1(R.X(q.T))); this.pq.setAttribute("cy", f1(yy)); this.lo.setAttribute("cx", f1(xl)); this.lo.setAttribute("cy", f1(yy)); this.pl.setAttribute("x", f1(Math.min(xl - 10, 760))); this.pl.setAttribute("y", f1(yy + 56)); }
      show(this.sec, p.sec); show(this.ls, p.sec); show(this.eau, p.h > 0.01 ? 1 : 0); show(this.le, clamp(p.h * 2 - 1, 0, 1)); { const L = SOLIDUS.eau.map(([k, t]) => [k, lerp(interp(SOLIDUS.sec, k), t, p.h)]); this.eau.setAttribute("d", douce(L, S)); this.le.setAttribute("x", f1(S.X(945))); this.le.setAttribute("y", f1(S.Y(30))); this.le.setAttribute("text-anchor", "end"); }
      show(this.geo, p.geo); show(this.lg, p.geo); show(this.z, p.z); show(this.p2, p.pt); show(this.sol, p.leg); show(this.liq, p.leg);
      for (const k in this.D17) show(this.D17[k], String(Math.round(p.n)) === k ? 1 : 0);
    },
  });

  /* ============================== mineraux ============================== */
  const NC = 4, NR = 6, NL = 3;
  scene("mineraux", {
    p: { T: "roches", hr: [], hl: 0 },
    build(g) {
      this.Tt = titre(g); this.tab = E("g", {}, g); this.lam = E("g", {}, g);
      this.L = Array.from({ length: NR + 1 }, () => { const gg = E("g", {}, this.tab); return { gg, r: E("rect", { x: 30, width: 940, class: "cell" }, gg), h: E("rect", { x: 30, width: 940, class: "ge-hl" }, gg), cs: Array.from({ length: NC }, () => Array.from({ length: NL }, () => fx(gg, 0, 0, "", "ge-p s-ink", "middle"))) }; });
      // les quatre lames : un disque partagé entre ses minéraux
      LAMES.forEach(([n, M], i) => { const cx = i % 2 ? 750 : 300, cy = i > 1 ? 554 : 246, r = 146; E("circle", { cx, cy, r, class: "s-bg k-ink", "stroke-width": 6 }, this.lam); fx(this.lam, cx - 158, cy - 112, n, "ge-g s-ink", "end").setAttribute("x", String(cx - (n === "Gabbro" ? 124 : 136)));
        const m = M.length; for (let j = 1; j < m; j++) { const y = cy - r + (2 * r * j) / m, w = Math.sqrt(r * r - (y - cy) * (y - cy)); trait(this.lam, `M${f1(cx - w)} ${f1(y)} l${f1(w * 0.5)} ${j % 2 ? 14 : -12} l${f1(w * 0.55)} ${j % 2 ? -22 : 20} l${f1(w * 0.95)} ${j % 2 ? 8 : -8}`, "k-ink", 5); }
        M.forEach((t, j) => fx(this.lam, cx, cy - r + (2 * r * (j + 0.5)) / m + 11 + (m > 2 ? (1 - j) * 12 : 0), t, "ge-p s-ink", "middle")); });
    },
    render() {
      const p = this.p, lames = p.T === "lames"; show(this.lam, lames ? 1 : 0); show(this.tab, lames ? 0 : 1);
      if (lames) return void this.Tt.set("Quatre lames minces, redessinées", "");
      const T = TABLES[p.T]; if (!T) return; this.Tt.set(T.ti, T.su);
      const nc = T.cols.length, n = T.rows.length + 1, H = Math.min(nc < 4 ? 140 : 112, 590 / n), y0 = 108 + Math.max(0, (590 - H * n) / 2 - 30), long = Math.max(...T.rows.map((r) => r[0].length)), wl = clamp(long * 16.5 + 36, 90, 330), P = p.T === "index" ? [0.24, 0.32, 0.44] : p.T === "eau" ? [0.62, 0.38] : Array(nc - 1).fill(1 / (nc - 1));
      this.L.forEach((R, i) => {
        const r = i === 0 ? T.cols : T.rows[i - 1]; show(R.gg, r ? 1 : 0); if (!r) return; const y = y0 + i * H;
        [R.r, R.h].forEach((x) => { x.setAttribute("y", f1(y)); x.setAttribute("height", f1(H)); }); show(R.h, i && p.hr.includes(i - 1) ? p.hl : 0); R.r.style.fill = i ? "" : "var(--st-rule)";
        R.cs.forEach((c, j) => { const w = j ? (940 - wl) * P[j - 1] : wl, a = j ? 30 + wl + (940 - wl) * P.slice(0, j - 1).reduce((u, v) => u + v, 0) : 30, M = r[j] == null ? [] : coupe(r[j], Math.max(7, Math.floor((w - 18) / (i ? 17.5 : 16.2)))), gauche = j === 0;
          c.forEach((t, m) => { setFx(t, M[m] || ""); if (M[m] == null) return; t.setAttribute("text-anchor", gauche ? "start" : "middle"); t.setAttribute("x", f1(gauche ? 48 : a + w / 2)); t.setAttribute("y", f1(y + H / 2 + 11 + (m - (M.length - 1) / 2) * 34)); t.style.fontWeight = !i || (j && nc > 3) ? "700" : "400"; }); });
      });
    },
  });

  scene("end", {
    p: { n: 0 },
    build(g) { this.tt = fx(g, 80, 90, "Ce que tu as compris", "ge-ti s-ink", "start"); this.items = FIN.map(([a, b], i) => { const gg = E("g", {}, g), y = 190 + i * 128; fx(gg, 80, y, String(i + 1), "ge-g s-ink"); fx(gg, 140, y - 4, a, "ge-n s-ink"); fx(gg, 140, y + 36, b, i === FIN.length - 1 ? "ge-p s-a" : "ge-p s-dim"); return gg; }); },
    render() { show(this.tt, this.p.n * 2); this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); show(g, o); g.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
