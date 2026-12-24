/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Une Terre à −18 °C », première partie :
 *   · `serre` : la figure-clé, réglable. Le Soleil, l'air, le sol ; `a` : la part des infrarouges du sol que l'air absorbe.
 *     Flèche pleine : la lumière (`lum`) ; flèche ondulée : ce que le sol émet (`ir`), ce que l'air en renvoie (`ret`). `noms` les nomme, à la réponse.
 *     Jeu `terres` : deux Terres et leurs températures. `marais` : le sol du rappel. Copiée du barrage de « Muscle », avec un curseur ;
 *   · `tubes` : quatre tubes de gaz entre une plaque chaude et un détecteur (`v` : ce qui passe) ; copiée des ballons de « Respiration et fermentation » ;
 *   · `decroit` : ce qui reste d'une quantité radioactive (`tr` : le tracé), et trois fûts (jeu `futs`, `n`) ; copiée de la loi de « Radioactivité ».
 * Un seul rouge dans `serre` : les infrarouges absorbés et renvoyés.
 */
import { temperature, degres, reste, CESIUM, FUTS, GARDE, TERRE, clamp, lerp, fr } from "./climat-outils.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesA(ctx, O) {
  const { E, scene } = ctx;
  const { fx, setFx, titre, show, fleche, onde, graine } = O;

  /* ============================== serre ============================== */
  const SOL = 590, AIR = [230, 320];
  scene("serre", {
    p: { jeu: "serre", a: 0.5, soleil: 0, lum: 1, chaud: 0, ir: 1, ret: 0, noms: 0, temp: 0, marais: 0, r: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g);
      const S = (this.S = E("g", {}, g)), D = (this.D = E("g", {}, g));
      // l'air : une bande, et des gaz de plus en plus nombreux
      E("rect", { x: 40, y: AIR[0], width: 920, height: AIR[1] - AIR[0], class: "cl-air" }, S);
      const R = graine(29); this.gaz = Array.from({ length: 64 }, (_, i) => E("circle", { cx: f1(56 + ((i * 89) % 880) + R() * 14), cy: f1(AIR[0] + 14 + R() * (AIR[1] - AIR[0] - 28)), r: 6.5, class: "s-ink" }, S));
      fx(S, 60, AIR[0] - 16, "l’air", "cl-p s-dim");
      E("rect", { x: 40, y: SOL, width: 920, height: 90, class: "cell" }, S);
      this.sc = E("rect", { x: 40, y: SOL, width: 920, height: 90, class: "cl-bande" }, S);
      E("line", { x1: 40, y1: SOL, x2: 960, y2: SOL, class: "k-ink", "stroke-width": 5 }, S);
      this.nsol = fx(S, 60, SOL + 56, "le sol", "cl-n s-ink");
      // le Soleil et sa lumière
      const L = (this.astre = E("g", {}, S)); E("circle", { cx: 250, cy: 140, r: 34, class: "s-bg k-ink", "stroke-width": 6 }, L);
      for (let k = 0; k < 8; k++) { const t = (k * Math.PI) / 4; E("line", { x1: f1(250 + 44 * Math.cos(t)), y1: f1(140 + 44 * Math.sin(t)), x2: f1(250 + 62 * Math.cos(t)), y2: f1(140 + 62 * Math.sin(t)), class: "k-ink", "stroke-width": 6, "stroke-linecap": "round" }, L); }
      this.lum = E("g", {}, S); fleche(this.lum, 262, 212, 318, SOL - 8, "ink", 13);
      // ce que le sol émet : une partie traverse, une partie est arrêtée puis renvoyée
      this.ir = E("g", {}, S); onde(this.ir, 520, SOL - 8, 520, AIR[1] + 6, "ink", 9);
      this.sort = E("g", {}, S); onde(this.sort, 520, AIR[0] - 6, 520, 112, "ink", 7);
      this.ret = E("g", {}, S); onde(this.ret, 700, AIR[1] + 6, 700, SOL - 8, "a", 9);
      this.noms = E("g", {}, S);
      ["lumière", "du Soleil"].forEach((t, i) => fx(this.noms, 270, 440 + i * 38, t, "cl-n s-ink", "end"));
      ["infrarouges", "du sol"].forEach((t, i) => fx(this.noms, 492, 440 + i * 38, t, "cl-n s-ink", "end"));
      this.nomR = E("g", {}, S); ["absorbés,", "puis renvoyés", "en partie"].forEach((t, i) => fx(this.nomR, 728, 430 + i * 38, t, "cl-n s-a"));
      // la température au sol
      this.th = E("g", {}, S); E("rect", { x: 728, y: 108, width: 232, height: 92, rx: 10, class: "s-bg k-ink", "stroke-width": 5 }, this.th); this.tv = fx(this.th, 844, 169, "", "cl-g s-ink", "middle");
      fx(this.th, 712, 140, "température", "cl-p s-dim", "end"); fx(this.th, 712, 176, "au sol", "cl-p s-dim", "end");
      // un marais : l'eau, des roseaux
      const M = (this.M = E("g", {}, S)); E("path", { d: `M120 ${SOL} Q420 ${SOL + 74} 860 ${SOL} Z`, class: "cl-eau" }, M);
      [170, 200, 236, 760, 796, 822].forEach((x, i) => E("path", { d: `M${x} ${SOL + 6} L${x + 4} ${SOL - 62 - (i % 3) * 12} M${x + 2} ${SOL - 20} q-16 -16 -20 -40`, class: "k-ink nofill", "stroke-width": 5, "stroke-linecap": "round" }, M));
      [575, 612, 650].forEach((x, i) => { [0, 1, 2].forEach((j) => E("circle", { cx: x + (j % 2) * 12, cy: SOL - 24 - j * 40 - i * 8, r: 8 - j, class: "s-bg k-ink", "stroke-width": 3.5 }, M)); });
      this.mt = E("g", {}, M); fx(this.mt, 612, SOL - 150, "méthane", "cl-n s-ink", "middle");
      // deux Terres
      [[270, degres(TERRE.nue), "avec la seule", "lumière du Soleil"], [730, degres(TERRE.vue), "la nôtre,", "mesurée"]].forEach(([x, t, u, v], i) => {
        if (i) this.anneau = E("circle", { cx: x, cy: 320, r: 176, class: "nofill k-a", "stroke-width": 16 }, D);
        E("circle", { cx: x, cy: 320, r: 150, class: "cl-eau k-ink", "stroke-width": 6 }, D);
        E("path", { d: `M${x - 96} 262 q34 -48 84 -40 q32 24 -8 52 q-22 48 -58 24 Z M${x + 8} 352 q52 -32 88 2 q-14 56 -58 62 q-34 -22 -30 -64 Z`, class: "s-bg k-ink", "stroke-width": 4, "stroke-linejoin": "round" }, D);
        fx(D, x, 560, t, "cl-g s-ink", "middle"); fx(D, x, 610, u, "cl-p s-dim", "middle"); fx(D, x, 648, v, "cl-p s-dim", "middle");
      });
      this.nomAir = E("g", {}, D); fx(this.nomAir, 500, 146, "des gaz de l’air", "cl-n s-a", "middle");
    },
    render() {
      const p = this.p, a = clamp(p.a, 0, 1), ir = clamp(p.ir, 0, 1), ret = clamp(p.ret, 0, 1);
      this.T.set(p.ti, p.su);
      const s = p.jeu === "terres" ? 0 : 1; show(this.S, s); show(this.D, 1 - s);
      this.gaz.forEach((c, i) => show(c, clamp(a * 64 - i, 0, 1) * 0.85));
      show(this.astre, Math.max(p.soleil, p.lum)); show(this.lum, p.lum); show(this.sc, p.chaud); show(this.ir, ir);
      // ce qui sort vers l'espace diminue quand l'air absorbe davantage
      show(this.sort, ir * ret * clamp(1.15 - a, 0.15, 1)); show(this.ret, ret * clamp(0.15 + a, 0, 1) * (a > 0.01 ? 1 : 0));
      show(this.noms, p.noms); show(this.nomR, Math.min(p.noms, ret) * (a > 0.01 ? 1 : 0));
      show(this.th, p.temp); setFx(this.tv, degres(temperature(a)));
      show(this.M, p.marais); show(this.mt, p.marais);
      show(this.anneau, p.r); show(this.nomAir, p.r);
    },
  });

  /* ============================== tubes ============================== */
  // ce qui arrive au détecteur : des barres sans échelle, le sens seulement
  const GAZ = [["diazote", 0.97], ["dioxygène", 0.97], ["CO₂", 0.62], ["vapeur d’eau", 0.4]];
  scene("tubes", {
    p: { v: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g);
      fx(g, 90, 140, "plaque", "cl-p s-dim", "middle"); fx(g, 90, 174, "chaude", "cl-p s-dim", "middle"); fx(g, 862, 174, "détecteur", "cl-p s-dim", "middle");
      const R = graine(7);
      this.l = GAZ.map(([n, k], i) => {
        const y = 196 + i * 122, gg = E("g", {}, g);
        E("rect", { x: 66, y, width: 48, height: 92, class: "s-ink" }, gg);
        E("rect", { x: 150, y: y + 6, width: 560, height: 80, rx: 14, class: "s-bg k-ink", "stroke-width": 5 }, gg);
        Array.from({ length: 11 }, () => E("circle", { cx: f1(180 + R() * 500), cy: f1(y + 20 + R() * 24), r: 5, class: "s-dim" }, gg)); fx(gg, 152, y - 6, n, "cl-n s-ink");
        const on = E("g", {}, gg), M = k > 0.9 ? 1 : 5; // un gaz qui absorbe : l'onde faiblit le long du tube
        for (let m = 0; m < M; m++) { const w = lerp(1, k * 0.75, M > 1 ? m / (M - 1) : 0), o = onde(on, 120 + (586 * m) / M, y + 66, 120 + (586 * (m + 1)) / M, y + 66, "ink", 2 + 4 * w, 8, 34); if (m < M - 1) o.lastChild.remove(); show(o, w); }
        E("rect", { x: 750, y: y + 14, width: 224, height: 64, class: "s-bg k-ink", "stroke-width": 5 }, gg);
        const q = fx(gg, 862, y + 60, "?", "cl-g s-dim", "middle"), b = E("rect", { x: 753, y: y + 17, height: 58, class: k > 0.9 ? "cl-plein" : "s-a" }, gg);
        return { on, q, b, k };
      });
      this.leg = E("g", {}, g); fx(this.leg, 500, 710, "barre : la chaleur qui arrive (sans échelle)", "cl-p s-dim", "middle");
    },
    render() {
      const p = this.p, v = clamp(p.v, 0, 1); this.T.set(p.ti, p.su);
      this.l.forEach((x) => { show(x.on, v); show(x.q, 1 - v * 3); show(x.b, v * 3); x.b.setAttribute("width", f1(Math.max(0.1, 218 * x.k * v))); });
      show(this.leg, v * 2 - 1);
    },
  });

  /* ============================== decroit ============================== */
  const X = (t) => 130 + (800 * t) / 120, Y = (n) => 600 - (420 * n) / 80;
  scene("decroit", {
    p: { jeu: "cesium", tr: 0, n: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g);
      const C = (this.C = E("g", {}, g)), F = (this.F = E("g", {}, g));
      [0, 20, 40, 60, 80].forEach((v) => { E("line", { x1: X(0), y1: Y(v), x2: X(120), y2: Y(v), class: v ? "k-line" : "k-ink", "stroke-width": v ? 2 : 4 }, C); fx(C, X(0) - 14, Y(v) + 10, String(v), "cl-p s-ink", "end"); });
      E("line", { x1: X(0), y1: Y(0), x2: X(0), y2: Y(84), class: "k-ink", "stroke-width": 4 }, C);
      [0, 30, 60, 90].forEach((t) => { E("line", { x1: X(t), y1: Y(0), x2: X(t), y2: Y(0) + 10, class: "k-ink", "stroke-width": 4 }, C); fx(C, X(t), Y(0) + 44, String(t), "cl-p s-ink", "middle"); });
      fx(C, X(120), Y(0) + 44, "ans", "cl-p s-ink", "end"); fx(C, 40, 140, "noyaux de césium 137 (milliers)", "cl-p s-ink");
      E("circle", { cx: X(0), cy: Y(80), r: 12, class: "s-ink" }, C);
      this.cv = E("polyline", { class: "k-ink nofill", "stroke-width": 7, "stroke-linejoin": "round", "stroke-linecap": "round" }, C);
      this.pts = [[30, "40"], [60, "20"]].map(([t, s]) => { const gg = E("g", {}, C), y = Y(80 * reste(t, CESIUM)); E("line", { x1: X(t), y1: Y(0), x2: X(t), y2: y, class: "k-dim", "stroke-width": 3, "stroke-dasharray": "8 8" }, gg); E("circle", { cx: X(t), cy: y, r: 12, class: "s-a" }, gg); fx(gg, X(t) + 20, y - 14, s, "cl-g s-a"); return { t, gg }; });
      // trois fûts : ce qui reste après le temps de garde
      fx(F, 500, 676, "en rouge : les noyaux encore radioactifs", "cl-p s-dim", "middle");
      this.f = FUTS.map(([n, T, d], i) => {
        const x = 185 + i * 315, gg = E("g", {}, F), r = reste(GARDE, T);
        const niv = E("rect", { x: x - 90, width: 180, class: "s-a" }, gg);
        E("rect", { x: x - 90, y: 180, width: 180, height: 300, rx: 10, class: "nofill k-ink", "stroke-width": 6 }, gg);
        [180, 480].forEach((y) => E("line", { x1: x - 104, y1: y, x2: x + 104, y2: y, class: "k-ink", "stroke-width": 10, "stroke-linecap": "round" }, gg));
        const q = fx(gg, x, 346, "?", "cl-g s-dim", "middle");
        fx(gg, x, 546, n, "cl-n s-ink", "middle"); fx(gg, x, 588, "demi-vie :", "cl-p s-dim", "middle"); fx(gg, x, 626, d, "cl-p s-ink", "middle");
        const l = r < 1e-6 ? "≈ 0" : r < 0.01 ? `≈ 1/${fr(Math.round(1 / r / 100) * 100)}` : `≈ ${fr(Math.round(r * 100))} %`, res = fx(gg, x, 156, l, "cl-g s-a", "middle");
        return { niv, q, r, res };
      });
    },
    render() {
      const p = this.p, tr = clamp(p.tr, 0, 1), fin = 120 * tr; this.T.set(p.ti, p.su);
      show(this.C, p.jeu === "cesium" ? 1 : 0); show(this.F, p.jeu === "futs" ? 1 : 0);
      const P = []; for (let i = 0; i <= 60; i++) { const t = (fin * i) / 60; P.push(`${f1(X(t))},${f1(Y(80 * reste(t, CESIUM)))}`); }
      this.cv.setAttribute("points", P.join(" ")); show(this.cv, tr > 0.004 ? 1 : 0);
      this.pts.forEach((q) => show(q.gg, clamp((fin - q.t) / 5, 0, 1)));
      this.f.forEach((f, i) => { const k = clamp(p.n - i, 0, 1), h = 296 * lerp(1, f.r, k); show(f.q, 1 - k * 3); show(f.niv, k * 4); show(f.res, k * 3 - 2); f.niv.setAttribute("y", f1(478 - h)); f.niv.setAttribute("height", f1(Math.max(0.1, h))); });
    },
  });
}
