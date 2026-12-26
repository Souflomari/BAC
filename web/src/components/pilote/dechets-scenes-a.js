/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le gaz du marais », première moitié. Des copies adaptées, aucune scène d'un type nouveau :
 *   · `bacs` (de `ballons`, respiration-fermentation) : le marais vu en coupe (`marais`), puis deux bacs de la même
 *     matière, ouvert et fermé. Un schéma : ni quantité, ni durée, et le sous-titre le dit ;
 *   · `barres` (de `poly`, biometrie, mode bâtons) : les quatre tas du sac (`jeu: "tas"`), les trois pays (`"pays"`) ;
 *   · `table` et `courbe` (de respiration-fermentation) : les documents 1 et 4 de 2018 R, le document 2 de 2022 R.
 * Aucune couleur écrite en dur : des classes seulement. Aucun nombre tapé ici : tout sort de `dechets-outils.js`.
 */
import { COMPOSANTES, PAYS, COURBES, TABLES, J, lire, fr, pc, part, produits, coupe } from "./dechets-outils.js";

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const f1 = (v) => Number(v).toFixed(1);
/** un générateur à graine fixe : les dessins ne bougent pas d'une visite à l'autre */
export function graine(s) { let x = s; return () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; }; }

/** les petits outils de dessin des deux fichiers de scènes */
export function dessin(ctx, O) {
  const { E } = ctx, { fx } = O;
  const show = (el, o) => { el.style.opacity = clamp(o, 0, 1); };
  const ln = (g, k, w, x1, y1, x2, y2, a = {}) => E("line", { class: k, "stroke-width": w, "stroke-linecap": "round", x1: f1(x1), y1: f1(y1), x2: f1(x2), y2: f1(y2), ...a }, g);
  const pt = (g, d, k, w = 3, a = {}) => E("path", { d, class: k, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round", ...a }, g);
  const re = (g, x, y, w, h, k = "cell", a = {}) => E("rect", { x, y, width: w, height: h, class: k, ...a }, g);
  const fl = (g, x1, y1, x2, y2, k = "ink", w = 4, s = 14) => {
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), d = Math.sin(a), gg = E("g", {}, g);
    ln(gg, `k-${k}`, w, x1, y1, x2 - s * 0.7 * c, y2 - s * 0.7 * d);
    E("polygon", { class: `s-${k}`, points: `${f1(x2)},${f1(y2)} ${f1(x2 - s * c + s * 0.55 * d)},${f1(y2 - s * d - s * 0.55 * c)} ${f1(x2 - s * c - s * 0.55 * d)},${f1(y2 - s * d + s * 0.55 * c)}` }, gg);
    return gg;
  };
  /** une étiquette sur une ou plusieurs lignes, centrée en hauteur sur y */
  const etq = (g, x, y, txt, max, cls = "de-l s-ink", anchor = "middle", pas = 32) => coupe(txt, max).map((l, i, L) => fx(g, x, y + (i - (L.length - 1) / 2) * pas, l, cls, anchor, 25));
  /** des épluchures et des restes, dans un rectangle : les mêmes formes partout */
  const epluchures = (g, x, y, w, h, n, s = 3) => { const R = graine(s); for (let i = 0; i < n; i++) { const a = x + 18 + R() * (w - 36), b = y + 14 + R() * (h - 28), r = R() * 180, t = Math.floor(R() * 3);
    E("path", { d: t === 0 ? "M-15 0 Q0 -15 15 0 Q0 -4 -15 0Z" : t === 1 ? "M-13 6 Q-6 -12 4 0 T15 -6" : "M-9 -7 L9 -5 L6 8 L-8 6Z", transform: `translate(${f1(a)} ${f1(b)}) rotate(${f1(r)})`, class: `k-ink ${t === 1 ? "nofill" : "s-bg"}`, "stroke-width": 2.5 }, g); } };
  const flacon = (g, x, y, s = 1) => pt(g, `M${x - 14 * s} ${y} L${x - 14 * s} ${y + 40 * s} L${x - 40 * s} ${y + 66 * s} L${x - 40 * s} ${y + 120 * s} L${x + 40 * s} ${y + 120 * s} L${x + 40 * s} ${y + 66 * s} L${x + 14 * s} ${y + 40 * s} L${x + 14 * s} ${y}`, "k-ink s-bg", 3.5);
  const flamme = (g, x, y, s = 1) => { const gg = E("g", {}, g); pt(gg, `M${x} ${y} Q${x - 26 * s} ${y - 22 * s} ${x} ${y - 66 * s} Q${x + 26 * s} ${y - 22 * s} ${x} ${y}Z`, "k-ink s-bg", 3); pt(gg, `M${x} ${y - 4 * s} Q${x - 11 * s} ${y - 14 * s} ${x} ${y - 32 * s} Q${x + 11 * s} ${y - 14 * s} ${x} ${y - 4 * s}Z`, "s-dim k-ink", 1); return gg; };
  return { show, ln, pt, re, fl, etq, epluchures, flacon, flamme };
}

export function scenesA(ctx, O) {
  const { E, scene } = ctx, { fx, setFx, titre } = O;
  const { show, ln, pt, re, fl, etq, epluchures, flacon, flamme } = dessin(ctx, O);

  /* ============================== bacs ============================== */
  const CX = [270, 730], PR = [produits(true), produits(false)];
  const CASES = [[CX[0], 172, PR[0].gaz], [CX[0], 566, PR[0].reste], [CX[1], 172, PR[1].gaz], [CX[1], 566, PR[1].reste]];
  scene("bacs", {
    p: { marais: 1, b: 0, feu: 0, feuilles: 0, mic: 0, air: 0, o2d: 0, test: 0, mil: 0, pl: 0, cases: 0, tech: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      /* le marais, en coupe */
      const M = (this.M = E("g", {}, g)), R = graine(11);
      re(M, 40, 262, 690, 158, "s-dim", { opacity: 0.16 }); ln(M, "k-dim", 3, 40, 262, 730, 262);
      re(M, 40, 420, 920, 190, "cell"); pt(M, "M730 610 L730 262 Q745 240 800 240 L960 240 L960 610Z", "cell", 2);
      [70, 98, 122, 640, 672, 700].forEach((x, i) => { ln(M, "k-ink", 3, x, 430, x + (i % 2 ? 6 : -5), 168 + (i % 3) * 26); E("ellipse", { cx: x + (i % 2 ? 6 : -5), cy: 160 + (i % 3) * 26, rx: 6, ry: 20, class: "s-ink" }, M); });
      fx(M, 180, 300, "eau", "de-l s-ink", "start", 25); fx(M, 60, 594, "boue", "de-l s-ink", "start", 25);
      // le flacon retourné : le gaz prend la place de l'eau, en haut
      pt(M, "M382 132 L478 132 L478 208 L446 240 L446 292 L414 292 L414 240 L382 208Z", "k-ink s-bg", 3.5);
      this.eauF = re(M, 384, 134, 92, 74, "s-dim", { opacity: 0.3 });
      fx(M, 496, 168, "flacon", "de-l s-ink", "start", 25);
      pt(M, "M300 206 L352 470", "k-ink nofill", 7); fx(M, 292, 196, "bâton", "de-l s-ink", "middle", 25);
      this.bul = Array.from({ length: 9 }, (_, i) => ({ x: 415 + R() * 30, d: i * 0.085, r: 5 + R() * 5, el: E("circle", { class: "k-a s-bg", "stroke-width": 3 }, M) }));
      const Fe = (this.Fe = E("g", {}, M));
      for (let i = 0; i < 12; i++) { const x = 190 + i * 44 + R() * 16, y = 462 + R() * 88; E("path", { d: "M-20 0 Q0 -14 20 0 Q0 14 -20 0Z M-20 0 L24 0", class: "k-ink s-bg", "stroke-width": 2.5, transform: `translate(${f1(x)} ${f1(y)}) rotate(${f1(R() * 160)})` }, Fe); }
      fx(Fe, 445, 594, "feuilles mortes", "de-l s-ink", "middle", 25);
      const Mi = (this.Mi = E("g", {}, M));
      for (let i = 0; i < 34; i++) { const x = f1(190 + R() * 520), y = f1(448 + R() * 112); E("ellipse", { cx: x, cy: y, rx: 6, ry: 3.2, class: "s-a", transform: `rotate(${f1(R() * 90)} ${x} ${y})` }, Mi); }
      fx(Mi, 948, 500, "microbes,", "de-l s-a", "end", 25); fx(Mi, 948, 532, "très grossis", "de-l s-a", "end", 25); ln(Mi, "k-a", 2.5, 800, 505, 722, 505);
      this.Fl = E("g", {}, M); flacon(this.Fl, 850, 200, 0.92); flamme(this.Fl, 850, 196, 1.05); fx(this.Fl, 850, 350, "flamme bleue", "de-l s-ink", "middle", 25);
      /* les deux bacs */
      const B = (this.B = E("g", {}, g));
      CX.forEach((cx, i) => {
        re(B, cx - 150, 262, 300, 250, "s-bg k-ink", { "stroke-width": 4 });
        epluchures(B, cx - 145, 300, 290, 205, 34, 5);
        if (i === 0) { [300, 340, 380, 420, 460].forEach((y) => [cx - 150, cx + 150].forEach((x) => ln(B, "s-bg k-line", 7, x, y, x, y + 14))); re(B, cx - 140, 258, 280, 9, "s-bg");
          ln(B, "k-ink", 5, cx + 92, 220, cx + 60, 330); [-14, 0, 14].forEach((d) => ln(B, "k-ink", 3, cx + 60 + d, 330, cx + 52 + d, 372)); ln(B, "k-ink", 3, cx + 44, 330, cx + 76, 330); }
        else re(B, cx - 166, 236, 332, 26, "s-ink", { rx: 5 });
      });
      this.air = E("g", {}, B);
      [330, 390, 450].forEach((y) => fl(this.air, 50, y, 136, y, "a")); fx(this.air, 66, 304, "O₂", "de-l s-a", "middle", 25);
      this.o2d = E("g", {}, B); [[640, 330], [720, 390], [810, 340], [668, 456], [790, 462]].forEach(([x, y]) => { E("circle", { cx: x, cy: y, r: 24, class: "s-bg k-a", "stroke-width": 3 }, this.o2d); fx(this.o2d, x, y + 8, "O₂", "de-l s-ink", "middle", 21); });
      this.te = E("g", {}, B); CX.forEach((cx, i) => { flacon(this.te, cx - 60, 158, 0.62); if (i) flamme(this.te, cx - 60, 156, 0.5); fx(this.te, cx - 24, 200, i ? "le gaz brûle" : "rien ne brûle", "de-l s-ink", "start", 25); });
      this.no = E("g", {}, B); CX.forEach((cx, i) => fx(this.no, cx, 566, i ? "bac fermé" : "bac ouvert, retourné", "de-l s-ink", "middle", 25));
      this.mi = E("g", {}, B); CX.forEach((cx, i) => fx(this.mi, cx, 622, PR[i].milieu, "de-l s-ink", "middle", 25));
      this.te2 = E("g", {}, B); CX.forEach((cx, i) => fx(this.te2, cx, 622, PR[i].technique, "de-l s-a", "middle", 25));
      this.ca = CASES.map(([x, y, t]) => { const gg = E("g", {}, B), r = re(gg, x - 210, y - 32, 420, 56, "s-bg k-dim", { rx: 6, "stroke-width": 2.5, "stroke-dasharray": "7 6" }); const q = fx(gg, x, y + 6, "?", "de-l s-dim", "middle", 27), tx = fx(gg, x, y + 6, t, "de-l s-ink", "middle", 25); return { gg, r, q, tx }; });
    },
    render() {
      const p = this.p, m = p.marais; this.T.set(p.ti, p.su);
      show(this.M, m > 0.5 ? 1 : 0); show(this.B, m > 0.5 ? 0 : 1);
      this.bul.forEach((q) => { const k = clamp(p.b * 1.75 - q.d, 0, 1); q.el.setAttribute("cx", f1(q.x)); q.el.setAttribute("cy", f1(lerp(452, 226, k))); q.el.setAttribute("r", f1(q.r)); show(q.el, p.b <= 0 || k <= 0 || k >= 1 ? 0 : 1); });
      const h = lerp(74, 22, clamp(p.b, 0, 1)); this.eauF.setAttribute("y", f1(208 - h)); this.eauF.setAttribute("height", f1(h));
      show(this.Fe, p.feuilles); show(this.Mi, p.mic); show(this.Fl, p.feu);
      show(this.air, p.air); show(this.o2d, p.o2d); show(this.te, p.test); show(this.mi, p.mil); show(this.te2, p.tech);
      show(this.no, p.cases ? 0 : 1);
      this.ca.forEach((c, i) => { const pose = i < Math.round(p.pl); show(c.gg, p.cases); show(c.q, pose ? 0 : 1); show(c.tx, pose ? 1 : 0); c.r.setAttribute("class", `s-bg ${i === Math.round(p.pl) ? "k-a" : "k-dim"}`); c.r.setAttribute("stroke-dasharray", pose ? "0" : "7 6"); });
    },
  });

  /* ============================== barres ============================== */
  const BY = 520, BH = 340;
  const NOMS = { mo: ["restes de", "cuisine"], pl: ["plastique"], me: ["métaux"], pa: ["papier,", "carton"] };
  scene("barres", {
    p: { jeu: "tas", v: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      const A = (this.A = E("g", {}, g)), B = (this.B = E("g", {}, g));
      ln(A, "k-ink", 3, 70, BY, 930, BY);
      this.tas = COMPOSANTES.map((c, i) => {
        const x = 175 + i * 217, v = part(c.id, 2013), gg = E("g", {}, A);
        const q = E("g", {}, gg); pt(q, `M${x - 78} ${BY - 2} Q${x - 60} ${BY - 150} ${x} ${BY - 168} Q${x + 60} ${BY - 150} ${x + 78} ${BY - 2}Z`, "cell", 2.5, { "stroke-dasharray": "8 6" }); fx(q, x, BY - 66, "?", "de-g s-ink", "middle", 44);
        const r = re(gg, x - 58, BY, 116, 0, i === 0 ? "s-a" : "s-dim"), t = fx(gg, x, BY, pc(v), "de-g s-ink", "middle", 34);
        NOMS[c.id].forEach((l, k) => fx(A, x, 556 + k * 32, l, "de-l s-ink", "middle", 25));
        return { q, r, t, v };
      });
      const Y = (v) => BY - (v / 90) * BH;
      ln(B, "k-ink", 3, 110, BY, 940, BY); ln(B, "k-ink", 3, 110, BY, 110, 170);
      [0, 20, 40, 60, 80].forEach((v) => { if (v) ln(B, "k-line", 1.5, 110, Y(v), 940, Y(v)); fx(B, 98, Y(v) + 8, String(v), "de-p s-ink", "end", 23); });
      fx(B, 60, 146, "Taux en %", "de-p s-ink", "start", 23);
      re(B, 300, 126, 24, 24, "s-bg k-ink", { "stroke-width": 3 }); fx(B, 334, 146, "matière organique", "de-l s-ink", "start", 25);
      re(B, 660, 126, 24, 24, "s-ink"); fx(B, 694, 146, "humidité", "de-l s-ink", "start", 25);
      PAYS.forEach((q, i) => { const x = 250 + i * 270; re(B, x - 92, Y(q.mo), 88, BY - Y(q.mo), "s-bg k-ink", { "stroke-width": 3 }); re(B, x + 4, Y(q.hu), 88, BY - Y(q.hu), "s-ink"); fx(B, x - 48, Y(q.mo) - 12, fr(q.mo), "de-l s-ink", "middle", 27); fx(B, x + 48, Y(q.hu) - 12, fr(q.hu), "de-l s-ink", "middle", 27); fx(B, x, 560, q.nom, "de-l s-ink", "middle", 27); });
    },
    render() {
      const p = this.p, tas = p.jeu === "tas", v = clamp(p.v, 0, 1); this.T.set(p.ti, p.su);
      show(this.A, tas ? 1 : 0); show(this.B, tas ? 0 : 1);
      this.tas.forEach((b) => { const h = (b.v / 90) * BH * v; show(b.q, 1 - v * 3); b.r.setAttribute("y", f1(BY - h)); b.r.setAttribute("height", f1(h)); show(b.r, v > 0 ? 1 : 0); b.t.setAttribute("y", f1(BY - h - 14)); show(b.t, (v - 0.75) * 4); });
    },
  });

  /* ============================== table ============================== */
  const TY = 128, HH = 62;
  scene("table", {
    p: { T: "plastique", h: -1, h2: -1, hc: -1, jus: 0, mc: 0 },
    build(g) {
      this.Tt = titre(g, "", "");
      const mk = () => { const gg = E("g", {}, g); return { gg, r: re(gg, 40, 0, 920, 10), hl: E("rect", { class: "cell hl-a", height: 10 }, gg), cs: Array.from({ length: 6 }, () => [fx(gg, 0, 0, "", "de-l s-ink", "middle", 25), fx(gg, 0, 0, "", "de-l s-ink", "middle", 25)]) }; };
      this.L = Array.from({ length: 6 }, mk);
    },
    render() {
      const p = this.p, T = TABLES[p.T]; if (!T) return; this.Tt.set(T.ti, T.su);
      const nc = T.cols.length, W = 920, lab = nc === 6 ? 236 : nc === 5 ? 260 : 330, der = nc === 6 ? 204 : 0, cw = (W - lab - der) / (nc - 1 - (der ? 1 : 0));
      const w = (j) => (j === 0 ? lab : der && j === nc - 1 ? der : cw), x0 = (j) => { let x = 40; for (let k = 0; k < j; k++) x += w(k); return x; };
      const n = T.rows.length, RH = Math.min(96, (610 - TY - HH) / n);
      this.L.forEach((R, i) => {
        const L = i === 0 ? { l: T.cols[0], c: T.cols.slice(1) } : T.rows[i - 1]; show(R.gg, L ? 1 : 0); if (!L) return;
        const y = i === 0 ? TY : TY + HH + (i - 1) * RH, h = i === 0 ? HH : RH;
        R.r.setAttribute("y", y); R.r.setAttribute("height", h);
        // le numéro de ligne porte celui du tableau (+10 pour le tableau entier) : la surbrillance d'une étape ne passe pas dans la suivante
        const lg = (v) => Math.abs(v - Math.round(v)) < 0.02 && Math.round(v) - (p.T === "entier" ? 10 : 0) === i - 1, on = i > 0 && (lg(p.h) || lg(p.h2)), col = Math.round(p.hc);
        R.hl.setAttribute("y", y); R.hl.setAttribute("height", h); R.hl.setAttribute("x", col > 0 ? x0(col) : 40); R.hl.setAttribute("width", col > 0 ? w(col) : W); show(R.hl, on ? 1 : 0);
        R.cs.forEach(([a, b], j) => {
          const t = j < nc ? String(j === 0 ? L.l : L.c[j - 1]) : "", D = coupe(t, j === 0 ? (nc === 3 ? 20 : 11) : der && j === nc - 1 ? 9 : 14), cx = j === 0 ? 56 : x0(j) + w(j) / 2, cy = y + h / 2 + 9;
          setFx(a, D[0] || ""); setFx(b, D.slice(1).join(" "));
          [a, b].forEach((q) => { q.setAttribute("x", f1(cx)); q.setAttribute("text-anchor", j === 0 ? "start" : "middle"); });
          a.setAttribute("y", f1(cy - (D.length > 1 ? 15 : 0))); b.setAttribute("y", f1(cy + 17));
        });
      });
    },
  });

  /* ============================== courbe ============================== */
  const X0 = 170, X1 = 930, Y0 = 530, Y1 = 180, X = (t) => X0 + ((X1 - X0) * t) / 60;
  scene("courbe", {
    p: { k: "dbo", mk: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      this.y = Array.from({ length: 6 }, () => ({ l: ln(g, "k-line", 1.5, X0, 0, X1, 0), t: fx(g, X0 - 12, 0, "", "de-p s-ink", "end", 23) }));
      ln(g, "k-ink", 3, X0, Y0, X1, Y0); ln(g, "k-ink", 3, X0, Y0, X0, Y1 - 16);
      [0, 10, 20, 30, 40, 50, 60].forEach((t) => { ln(g, "k-ink", 2, X(t), Y0, X(t), Y0 + 8); fx(g, X(t), Y0 + 36, String(t), "de-p s-ink", "middle", 23); });
      fx(g, X1, 606, "temps (jours)", "de-l s-ink", "end", 25); this.yt = fx(g, 60, 146, "", "de-l s-ink", "start", 25);
      this.mkl = ln(g, "k-dim", 3, X(J), Y0, X(J), Y1, { "stroke-dasharray": "4 8" });
      this.c = { temoin: E("polyline", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-dasharray": "14 9", "stroke-linejoin": "round" }, g), aere: E("polyline", { class: "k-a nofill", "stroke-width": 5, "stroke-linejoin": "round" }, g) };
      this.pts = ["temoin", "aere"].map((q) => ({ q, c: E("circle", { r: 9, class: q === "aere" ? "s-a" : "s-ink", cx: f1(X(J)) }, g) }));
      ln(g, "k-ink", 4.5, 560, 190, 626, 190, { "stroke-dasharray": "14 9" }); fx(g, 640, 199, "lixiviat témoin", "de-l s-ink", "start", 25);
      ln(g, "k-a", 5, 560, 232, 626, 232); fx(g, 640, 241, "lixiviat aéré", "de-l s-a", "start", 25);
    },
    render() {
      const p = this.p, C = COURBES[p.k] || COURBES.dbo, Y = (v) => Y0 - ((Y0 - Y1) * v) / C.max; this.T.set(p.ti, p.su);
      setFx(this.yt, `${C.nom} (mg/L)`);
      this.y.forEach((q, i) => { const v = i * C.pas, ok = v <= C.max; show(q.l, ok ? 1 : 0); show(q.t, ok ? 1 : 0); if (!ok) return; q.l.setAttribute("y1", f1(Y(v))); q.l.setAttribute("y2", f1(Y(v))); q.t.setAttribute("y", f1(Y(v) + 8)); setFx(q.t, fr(v)); });
      ["temoin", "aere"].forEach((q) => this.c[q].setAttribute("points", C[q].map(([t, v]) => `${f1(X(t))},${f1(Y(v))}`).join(" ")));
      this.pts.forEach(({ q, c }) => { c.setAttribute("cy", f1(Y(lire(p.k, q, J)))); show(c, p.mk); }); show(this.mkl, p.mk);
    },
  });
}
