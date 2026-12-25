/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La molécule jamais vue », deuxième partie :
 *   · `flacons` : `puits` (Nossal ; `b` : les bactéries B), `tube` (`t` : les anticorps se posent), `aslo` (deux sérums) ;
 *   · `table` : un tableau (`T`) ; `hr` et `hl` : des lignes ; `hc` : deux cases encadrées ; `res` : la ligne des résultats, cachée par « ? » ;
 *   · `carte` : `souris` (`r` : ses lymphocytes avant l'injection), `miller` (`r`), `corps` (`n` organes nommés) ;
 *   · `barres` : `transfert` (`r` : les deux barres).
 * Copiées d'`immunite-soi` et d'`eaux`, jeux nouveaux.
 */
import { TABLES, TRANSFERT, clamp, lerp, fr } from "./immunite-reponse-outils.js";
import { creux, dessins } from "./immunite-reponse-scenes-a.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesB(ctx, O) {
  const { E, scene } = ctx;
  const { fx, setFx, titre, show, fleche, graine, coupe } = O;
  const { disque, virus, anti } = dessins(E);

  /* ============================== flacons ============================== */
  /** une salmonelle : pleine (A) ou en tirets (B) ; un sillage ondulé si elle nage */
  const salmo = (g, x, y, rot, b, nage) => { const gg = E("g", { transform: `translate(${x} ${y}) rotate(${rot})` }, g); if (nage) E("path", { d: "M-24 0 q-9 -13 -18 0 t-18 0 t-18 0", class: "k-dim nofill", "stroke-width": 5, "stroke-linecap": "round" }, gg); E("rect", { x: -24, y: -10, width: 48, height: 20, rx: 10, class: b ? "s-bg k-ink" : "s-a k-a", "stroke-width": 4, ...(b ? { "stroke-dasharray": "8 5" } : {}) }, gg); };
  scene("flacons", {
    p: { jeu: "puits", b: 0, t: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      let G = J("puits"); this.B = E("g", {});
      const PL = [[-78, -48, 20], [70, -62, 160], [84, 26, -40], [-64, 62, 100], [30, 82, 10]], PB = [[-6, -84, 25], [-98, 10, 200], [58, -14, 150]];
      [[265, 245], [735, 245], [265, 535], [735, 535]].forEach(([x, y], i) => { const im = i % 2 === 1; E("circle", { cx: x, cy: y, r: 132, class: "s-bg k-ink", "stroke-width": 5 }, G); disque(G, x, y, 34, { dx: -0.3, w: 4 }); fx(G, x - 175, y - 90, String(i + 1), "im-g s-ink", "middle"); PL.forEach(([a, b, r]) => salmo(G, x + a, y + b, r, false, !im)); if (im) PB.forEach(([a, b, r]) => salmo(this.B, x + a, y + b, r, true, true)); });
      G.appendChild(this.B); fx(G, 500, 712, "au centre : un plasmocyte. Ondulé : elle nage.", "im-p s-ink", "middle");
      /* des virus et des anticorps, sans cellule */
      G = J("tube"); E("path", { d: "M310 120 L310 520 Q310 650 500 650 Q690 650 690 520 L690 120", class: "k-ink nofill", "stroke-width": 6 }, G); E("path", { d: "M313 180 L313 520 Q313 647 500 647 Q687 647 687 520 L687 180 Z", class: "reg f-b" }, G);
      const V = [[400, 330], [590, 370], [430, 520], [580, 545]]; V.forEach(([x, y]) => virus(G, x, y, 0.95));
      this.an = V.flatMap(([x, y], i) => [30, 150, 270].map((d, j) => { const a = (d * Math.PI) / 180; return { a: [350 + ((i * 3 + j) * 97) % 300, 205 + (j % 2) * 34, (i * 70 + j * 40) % 360], b: [x + 54 * Math.sin(a), y - 54 * Math.cos(a), d + 180], e: anti(G, 0, 0, 0, 0.7) }; }));
      fx(G, 200, 390, "virus", "im-p s-a", "middle"); virus(G, 200, 320, 0.95); fx(G, 815, 390, "anticorps", "im-p s-ink", "middle"); anti(G, 815, 318, 0, 0.9);
      /* deux sérums (2024 normale, document 1) */
      G = J("aslo"); [["sujet A", 270, 1], ["sujet B", 730, 0]].forEach(([n, x, lys]) => {
        E("path", { d: `M${x - 97} 210 L${x - 97} 460 Q${x - 97} 557 ${x} 557 Q${x + 97} 557 ${x + 97} 460 L${x + 97} 210 Z`, class: lys ? "s-a" : "reg f-c", ...(lys ? { opacity: 0.45 } : {}) }, G); E("path", { d: `M${x - 100} 150 L${x - 100} 460 Q${x - 100} 560 ${x} 560 Q${x + 100} 560 ${x + 100} 460 L${x + 100} 150`, class: "k-ink nofill", "stroke-width": 6 }, G); fx(G, x, 128, n, "im-n s-ink", "middle");
        const R = graine(4); for (let i = 0; i < 16; i++) { const a = x - 58 + (i % 6) * 23 + (i > 11 ? 23 : 0), b = 500 - Math.floor(i / 6) * 24 + (i % 2) * 6; if (lys) E("path", { d: `M${f1(a - 10)} ${f1(b)} q10 ${f1(-14 + R() * 6)} 20 0`, class: "k-ink nofill", "stroke-width": 4 }, G); else E("circle", { cx: f1(a), cy: f1(b), r: 12, class: "im-glob k-ink", "stroke-width": 3 }, G); }
        fx(G, x, 605, lys ? "liquide rougi" : "liquide incolore", "im-p s-ink", "middle"); fx(G, x, 645, lys ? "globules lysés" : "globules intacts", "im-p s-ink", "middle"); });
      fx(G, 500, 706, "sérum + globules rouges + toxine", "im-p s-dim", "middle");
    },
    render() {
      const p = this.p, t = clamp(p.t, 0, 1), s = t * t * (3 - 2 * t); this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0); show(this.B, p.b);
      this.an.forEach(({ a, b, e }) => e.setAttribute("transform", `translate(${f1(lerp(a[0], b[0], s))} ${f1(lerp(a[1], b[1], s))}) rotate(${f1(lerp(a[2], b[2], s))}) scale(0.7)`));
    },
  });

  /* ============================== carte ============================== */
  const souris = (g, x, y, k = 1) => { const gg = E("g", { transform: `translate(${x} ${y}) scale(${k})` }, g); E("path", { d: "M-120 40 Q-130 -50 -20 -58 Q50 -60 96 -14 L128 14 Q110 40 70 42 L-120 42 Z", class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, gg); E("circle", { cx: 62, cy: -46, r: 22, class: "s-bg k-ink", "stroke-width": 5 }, gg); E("circle", { cx: 92, cy: -4, r: 5, class: "s-ink" }, gg); E("path", { d: "M-120 30 Q-180 40 -190 -14", class: "k-ink nofill", "stroke-width": 5, "stroke-linecap": "round" }, gg); return gg; };
  const LIEUX = {
    souris(g) {
      souris(g, 640, 330, 1.7); fx(g, 640, 460, "une souris", "im-n s-ink", "middle");
      E("path", { d: "M150 300 q30 -46 62 0 t62 0", class: "k-ink nofill", "stroke-width": 22, "stroke-linecap": "round" }, g); creux(E, g, 212, 226, "etoile", 26, "s-a"); E("line", { x1: 212, y1: 256, x2: 212, y2: 284, class: "k-a", "stroke-width": 6 }, g); fx(g, 212, 176, "molécule fabriquée", "im-p s-a", "middle"); fx(g, 212, 372, "protéine", "im-p s-ink", "middle"); fleche(g, 318, 300, 410, 300, "ink", 7);
      this.lb = E("g", {}, g); [["rond", 250], ["losange", 375], ["etoile", 500], ["barre", 625], ["tri", 750]].forEach(([q, x]) => { disque(this.lb, x, 640, 30, { k: 0.56, dx: 0, dy: 0.1, w: 4 }); E("line", { x1: x, y1: 610, x2: x, y2: 602, class: "k-ink", "stroke-width": 5 }, this.lb); E("rect", { x: x - 19, y: 568, width: 38, height: 35, rx: 5, class: "s-ink" }, this.lb); creux(E, this.lb, x, 586, q, 9.5, "s-bg"); if (q === "etoile") E("rect", { x: x - 52, y: 554, width: 104, height: 128, rx: 10, class: "nofill k-a", "stroke-width": 5 }, this.lb); }); fx(this.lb, 500, 530, "ses lymphocytes B, avant l’injection", "im-p s-ink", "middle");
    },
    miller(g) {
      souris(g, 500, 340, 2.1); E("rect", { x: 400, y: 262, width: 110, height: 74, rx: 12, class: "im-hl" }, g); [420, 445, 470, 490].forEach((x) => E("line", { x1: x, y1: 276, x2: x, y2: 322, class: "k-a", "stroke-width": 4 }, g)); fx(g, 455, 190, "greffon étranger", "im-p s-a", "middle"); fx(g, 500, 520, "souris privée de thymus à la naissance", "im-p s-ink", "middle");
      this.mi = E("g", {}, g); fx(this.mi, 500, 600, "le greffon reste en place", "im-n s-a", "middle");
    },
    corps(g) {
      E("circle", { cx: 330, cy: 170, r: 52, class: "s-bg k-ink", "stroke-width": 5 }, g); E("path", { d: "M225 420 L225 300 Q225 238 285 238 L375 238 Q435 238 435 300 L435 420 M255 420 L255 690 M405 420 L405 690 M330 470 L330 690 M255 300 L255 420 M405 300 L405 420", class: "k-ink nofill", "stroke-width": 5, "stroke-linecap": "round" }, g);
      const O_ = [["moelle osseuse", 560], ["thymus", 300], ["ganglions et rate", 400]];
      E("path", { d: "M366 500 l0 130 m-9 -138 a9 9 0 1 1 18 0 m-18 146 a9 9 0 1 0 18 0", class: "k-a nofill", "stroke-width": 9, "stroke-linecap": "round" }, g); E("path", { d: "M330 268 q-22 6 -18 40 q8 22 18 4 q10 18 18 -4 q4 -34 -18 -40 Z", class: "im-hl" }, g); [[278, 262], [382, 262], [290, 420], [372, 420]].forEach(([x, y]) => E("circle", { cx: x, cy: y, r: 11, class: "im-hl" }, g)); E("ellipse", { cx: 384, cy: 362, rx: 15, ry: 26, class: "im-hl" }, g);
      const P = [[388, 560], [356, 300], [402, 366]]; O_.forEach(([n, y], i) => { E("line", { x1: P[i][0], y1: P[i][1], x2: 520, y2: y - 10, class: "k-dim", "stroke-width": 3 }, g); fx(g, 532, y, n, "im-n s-ink", "start"); });
      this.co = [["naissance de toutes", 598], ["maturation des LT", 338], ["rencontre de l’antigène", 438]].map(([t, y]) => fx(g, 532, y, t, "im-p s-a", "start")); this.co.push(fx(g, 532, 636, "maturation des LB", "im-p s-a", "start"));
    },
  };
  scene("carte", {
    p: { lieu: "souris", r: 0, n: 0, ti: "", su: "" },
    build(g) { this.T = titre(g); this.G = {}; for (const k in LIEUX) { this.G[k] = E("g", {}, g); LIEUX[k].call(this, this.G[k]); } },
    render() { const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.lieu ? 1 : 0); show(this.lb, p.r); show(this.mi, p.r); [0, 2, 3, 1].forEach((q, i) => show(this.co[i], clamp(p.n - q, 0, 1))); },
  });

  /* ============================== barres ============================== */
  scene("barres", {
    p: { jeu: "transfert", r: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); const X0 = 130, X1 = 950, Y0 = 480, Y1 = 170, Y = (v) => Y0 - ((Y0 - Y1) * v) / 25;
      [0, 10, 20].forEach((v) => { E("line", { x1: X0, y1: Y(v), x2: X1, y2: Y(v), class: v ? "k-line" : "k-ink", "stroke-width": v ? 3 : 5 }, g); fx(g, X0 - 14, Y(v) + 10, String(v), "im-p s-ink", "end"); }); fx(g, 40, 134, "anticorps contre la toxine (UA)", "im-p s-ink", "start");
      this.q = E("g", {}, g); this.b = E("g", {}, g);
      TRANSFERT.forEach(([n, v], i) => { const x = 330 + i * 400; E("rect", { x: x - 75, y: Y(v), width: 150, height: Y0 - Y(v), class: "im-barre", "stroke-width": 5 }, this.b); fx(this.b, x, Y(v) - 14, `≈ ${fr(v)}`, "im-n s-ink", "middle"); fx(this.q, x, Y0 - 40, "?", "im-g s-dim", "middle"); fx(g, x, Y0 + 50, n, "im-n s-ink", "middle"); [["a reçu les lymphocytes", "d’une souris qui a vu", "la toxine il y a un an"], ["a reçu les lymphocytes", "d’une souris qui n’a", "jamais vu la toxine"]][i].forEach((l, j) => fx(g, x, Y0 + 98 + j * 40, l, "im-p s-ink", "middle")); });
    },
    render() { this.T.set(this.p.ti, this.p.su); show(this.q, 1 - this.p.r * 2); show(this.b, this.p.r * 2 - 1); },
  });

  /* ============================== table ============================== */
  const NC = 5, NR = 6;
  scene("table", {
    p: { T: "lyse", hr: [], hc: [], hl: 0, res: 1 },
    build(g) {
      this.Tt = titre(g);
      const ligne = () => { const gg = E("g", {}, g); return { gg, r: E("rect", { x: 30, width: 940, class: "cell" }, gg), h: E("rect", { x: 30, width: 940, class: "im-hl" }, gg), cs: Array.from({ length: NC }, () => [fx(gg, 0, 0, "", "im-p s-ink", "middle"), fx(gg, 0, 0, "", "im-p s-ink", "middle")]) }; };
      this.L = Array.from({ length: NR + 1 }, ligne);
      this.C = Array.from({ length: 2 }, () => E("rect", { class: "nofill k-a", "stroke-width": 7, rx: 8 }, g));
    },
    render() {
      const p = this.p, T = TABLES[p.T]; if (!T) return;
      this.Tt.set(T.ti, T.su); this.C.forEach((c, i) => show(c, p.hc[i] ? 1 : 0));
      const nc = T.cols.length, n = T.rows.length + 1, H = Math.min(96, 590 / n), y0 = 108 + Math.max(0, (590 - H * n) / 2 - 30);
      const tete2 = T.cols.some((c) => c.includes("(")), dt = tete2 ? 22 : 0;   // une unité sous le nom : la ligne d’en-tête est plus haute
      const long = Math.max(...T.rows.map((r) => r.l.length)), wl = clamp(long * 16.5 + 36, 120, nc === 2 ? 400 : 370), w = (940 - wl) / (nc - 1);
      this.L.forEach((R, i) => {
        const r = i === 0 ? { l: T.cols[0], c: T.cols.slice(1), tete: 1 } : T.rows[i - 1];
        show(R.gg, r ? 1 : 0); if (!r) return;
        const y = y0 + i * H + (i ? dt : 0), Hi = H + (i ? 0 : dt);
        [R.r, R.h].forEach((x) => { x.setAttribute("y", f1(y)); x.setAttribute("height", f1(Hi)); });
        show(R.h, !r.tete && p.hr.includes(i - 1) ? p.hl : 0);
        R.cs.forEach((c, j) => {
          const txt = j === 0 ? r.l : r.cache && p.res < 0.5 ? "?" : r.c[j - 1], larg = j === 0 ? wl : w;
          p.hc.forEach(([a, b], q) => { if (!r.tete && a === i - 1 && b === j - 1) { const c = this.C[q]; c.setAttribute("x", f1(30 + wl + w * (j - 1) + 5)); c.setAttribute("y", f1(y + 5)); c.setAttribute("width", f1(w - 10)); c.setAttribute("height", f1(Hi - 10)); } });
          const M = txt == null ? [] : coupe(txt, Math.max(8, Math.floor((larg - 20) / 15.5)));
          c.forEach((t, m) => {
            setFx(t, M[m] || ""); if (M[m] == null) return;
            t.setAttribute("text-anchor", j === 0 ? "start" : "middle"); t.setAttribute("x", f1(j === 0 ? 48 : 30 + wl + w * (j - 0.5)));
            t.setAttribute("y", f1(y + Hi / 2 + 11 + (M.length > 1 ? (m - 0.5) * (tete2 ? 40 : 34) : 0)));
            t.style.fontWeight = (r.tete && !(tete2 && m)) || r.fort || (!r.tete && j > 0) ? "700" : "400";
          });
        });
      });
    },
  });
}
