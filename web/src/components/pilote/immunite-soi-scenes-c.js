/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le rein du jumeau », troisième partie :
 *   · `carte` : un lieu dessiné : deux frères (`boston`), un rein d'inconnu (`rein`), une larve d'étoile de mer (`larve`), la peau en coupe (`peau`), des souris (`souris`) ;
 *     la peau : vaisseau élargi (`lar`), plasma sorti (`pla`), nerf excité (`ner`) ;
 *   · `schema` : des blocs et des flèches : `gene`, `rouge`, `souches`, `cmh`, `roles`, `produit`, `chaine` (`n` blocs posés) ;
 *   · `courbe` : deux documents du bac, la grippe (2016) et Listeria (2025) ;
 *   · `bac` : une feuille et sa consigne ; `end` : le bilan.
 * Copiées de `eaux-scenes-b.js`, `eaux-scenes-c.js` et `dechets-scenes-b.js`, jeux nouveaux.
 */
import { GRIPPE, LISTERIA, clamp, lerp } from "./immunite-soi-outils.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesC(ctx, O, { FIN, MAILLONS }) {
  const { E, scene } = ctx;
  const { fx, titre, show, fleche, graine, coupe } = O;

  /* ============================== carte ============================== */
  const REIN = "M0 -46 C34 -46 44 -14 40 8 C36 36 12 52 -8 44 C-26 36 -14 16 -18 2 C-22 -12 -34 -14 -30 -28 C-26 -42 -14 -46 0 -46 Z";
  const rein = (g, x, y, k = 1, cls = "s-bg k-a") => E("path", { d: REIN, class: cls, "stroke-width": 6 / k, transform: `translate(${x} ${y}) scale(${k})` }, g);
  const personne = (g, x, n, L) => { E("circle", { cx: x, cy: 200, r: 52, class: "s-bg k-ink", "stroke-width": 5 }, g); E("path", { d: `M${x - 105} 520 L${x - 105} 340 Q${x - 105} 272 ${x - 40} 272 L${x + 40} 272 Q${x + 105} 272 ${x + 105} 340 L${x + 105} 520`, class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g); fx(g, x, 575, n, "im-n s-ink", "middle"); L.forEach((l, j) => fx(g, x, 615 + j * 38, l, "im-p s-ink", "middle")); };
  const souris = (g, x, y, k = 1) => { const gg = E("g", { transform: `translate(${x} ${y}) scale(${k})` }, g); E("path", { d: "M-120 40 Q-130 -50 -20 -58 Q50 -60 96 -14 L128 14 Q110 40 70 42 L-120 42 Z", class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, gg); E("circle", { cx: 62, cy: -46, r: 22, class: "s-bg k-ink", "stroke-width": 5 }, gg); E("circle", { cx: 92, cy: -4, r: 5, class: "s-ink" }, gg); E("path", { d: "M-120 30 Q-180 40 -190 -14", class: "k-ink nofill", "stroke-width": 5, "stroke-linecap": "round" }, gg); return gg; };
  const barres = (g, x, y, n, s) => { const R = graine(s); return Array.from({ length: n }, (_, i) => { const a = x - 90 + (i % 6) * 34 + R() * 10, b = y - 22 + Math.floor(i / 6) * 24 + R() * 6; return E("rect", { x: a, y: b, width: 24, height: 10, rx: 5, class: "s-a", transform: `rotate(${f1(R() * 60 - 30)} ${f1(a)} ${f1(b)})` }, g); }); };
  const LIEUX = {
    boston(g) { personne(g, 230, "Ronald", ["donne un rein"]); personne(g, 770, "Richard", ["reçoit le rein"]); rein(g, 265, 430, 0.95); rein(g, 735, 430, 0.95, "nofill k-dim"); fleche(g, 370, 430, 630, 430, "ink", 7); fx(g, 500, 400, "vrais jumeaux", "im-p s-ink", "middle"); },
    rein(g) { personne(g, 230, "un inconnu", ["groupe A"]); personne(g, 770, "le malade", ["groupe A"]); rein(g, 265, 430, 0.95); rein(g, 735, 430, 0.95, "nofill k-dim"); fleche(g, 370, 430, 630, 430, "ink", 7); fx(g, 500, 400, "un rein", "im-p s-ink", "middle"); },
    larve(g) {
      E("path", { d: "M170 380 C170 240 340 170 520 180 C700 186 850 250 850 380 C850 520 700 590 520 590 C330 590 170 520 170 380 Z", class: "cell" }, g); E("path", { d: "M170 380 C170 240 340 170 520 180 C700 186 850 250 850 380 C850 520 700 590 520 590 C330 590 170 520 170 380 Z", class: "k-ink nofill", "stroke-width": 5 }, g);
      E("path", { d: "M640 130 L560 420 L600 396 Z", class: "s-ink" }, g); fx(g, 664, 146, "épine de rosier", "im-p s-ink", "start"); fx(g, 500, 650, "larve transparente", "im-p s-ink", "middle");
      const R = graine(33); this.mob = Array.from({ length: 16 }, (_, i) => { const a = R() * 6.283, d = 0.45 + R() * 0.45, x0 = 500 + Math.cos(a) * d * 300, y0 = 385 + Math.sin(a) * d * 175, b = (i / 16) * 6.283, x1 = 577 + Math.cos(b) * (34 + (i % 2) * 24), y1 = 388 + Math.sin(b) * (52 + (i % 2) * 20); return { x0, y0, x1, y1, e: E("circle", { r: 13, class: "s-bg k-a", "stroke-width": 5 }, g) }; });
      this.lg = E("g", {}, g); fx(this.lg, 330, 390, "des cellules", "im-p s-a", "middle"); fx(this.lg, 330, 428, "mobiles", "im-p s-a", "middle");
    },
    peau(g) {
      E("rect", { x: 40, y: 140, width: 920, height: 60, class: "reg f-c" }, g); E("line", { x1: 40, y1: 140, x2: 960, y2: 140, class: "k-ink", "stroke-width": 5 }, g); fx(g, 60, 182, "peau intacte", "im-p s-ink", "start");
      E("rect", { x: 40, y: 200, width: 920, height: 480, class: "cell" }, g); fx(g, 60, 250, "tissu", "im-p s-ink", "start");
      E("path", { d: "M700 330 l40 -34 l12 40 l40 -20 l-8 44", class: "k-ink nofill", "stroke-width": 6, "stroke-linejoin": "round" }, g); fx(g, 745, 276, "lésion", "im-p s-ink", "middle");
      this.vs = E("rect", { x: 40, width: 920, class: "im-vais" }, g); this.v1 = E("line", { x1: 40, x2: 960, class: "k-ink", "stroke-width": 5, "stroke-dasharray": "60 6" }, g); this.v2 = E("line", { x1: 40, x2: 960, class: "k-ink", "stroke-width": 5, "stroke-dasharray": "60 6" }, g);
      this.gr = Array.from({ length: 12 }, (_, i) => E("circle", { cx: 80 + i * 76, cy: 600 + (i % 2 ? 9 : -9), r: 13, class: "im-glob k-ink", "stroke-width": 3 }, g));
      this.va = fx(g, 60, 0, "vaisseau", "im-p s-ink", "start");
      this.pl = E("g", {}, g); [[380, 500], [480, 470], [580, 495], [440, 400], [560, 390], [660, 430]].forEach(([x, y]) => E("path", { d: `M${x} ${y - 22} q15 20 0 32 q-15 -12 0 -32 Z`, class: "s-a" }, this.pl)); fleche(this.pl, 520, 530, 520, 440, "a", 5); fx(this.pl, 330, 440, "plasma", "im-p s-a", "end");
      this.ne = E("g", {}, g); E("path", { d: "M960 420 Q900 380 850 400 T780 360", class: "k-a nofill", "stroke-width": 7 }, this.ne); fx(this.ne, 950, 470, "nerf", "im-p s-a", "end");
    },
    souris(g) {
      [[250, "sans le produit"], [750, "avec le produit"]].forEach(([x, n]) => { souris(g, x, 330, 1.25); fx(g, x, 480, n, "im-n s-ink", "middle"); });
      fx(g, 500, 170, "deux lots infectés, le même jour", "im-p s-ink", "middle"); fx(g, 500, 655, "bactéries par souris, deux jours après", "im-p s-dim", "middle");
      this.qs = E("g", {}, g); [250, 750].forEach((x) => fx(this.qs, x, 580, "?", "im-g s-dim", "middle"));
      this.bs = E("g", {}, g); barres(this.bs, 285, 558, 5, 3); barres(this.bs, 750, 545, 18, 8);
    },
  };
  scene("carte", {
    p: { lieu: "boston", r: 0, lar: 0, pla: 0, ner: 0, ti: "", su: "" },
    build(g) { this.T = titre(g); this.G = {}; for (const k in LIEUX) { this.G[k] = E("g", {}, g); LIEUX[k].call(this, this.G[k]); } },
    render() {
      const p = this.p, r = clamp(p.r, 0, 1), l = clamp(p.lar, 0, 1); this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.lieu ? 1 : 0);
      this.mob.forEach((m) => { m.e.setAttribute("cx", f1(lerp(m.x0, m.x1, r))); m.e.setAttribute("cy", f1(lerp(m.y0, m.y1, r))); show(m.e, clamp(r * 6, 0, 1)); }); show(this.lg, r * 2 - 1);
      const h = lerp(27, 56, l); this.vs.setAttribute("y", f1(600 - h)); this.vs.setAttribute("height", f1(2 * h)); this.v1.setAttribute("y1", f1(600 - h)); this.v1.setAttribute("y2", f1(600 - h)); this.v2.setAttribute("y1", f1(600 + h)); this.v2.setAttribute("y2", f1(600 + h)); this.va.setAttribute("y", f1(600 - h - 14));
      this.gr.forEach((c, i) => c.setAttribute("cy", f1(600 + (i % 2 ? 1 : -1) * lerp(7, 26, l))));
      show(this.pl, p.pla); show(this.ne, p.ner); show(this.qs, 1 - r * 2); show(this.bs, r * 2 - 1);
    },
  });

  /* ============================== schema ============================== */
  const bloc = (g, x, y, w, h, t, cls = "im-p s-ink", bord = "k-ink") => { E("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 10, class: `s-bg ${bord}`, "stroke-width": 4 }, g); const L = coupe(t, Math.floor((w - 24) / 15)); L.forEach((l, i) => fx(g, x, y + 10 + (i - (L.length - 1) / 2) * 36, l, cls, "middle")); };
  scene("schema", {
    p: { jeu: "gene", n: 0, r: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      let G = J("gene");
      [["Sami", 250, "ronde"], ["Lina", 750, "carrée"]].forEach(([n, x, f]) => { fx(G, x, 170, n, "im-n s-ink", "middle"); bloc(G, x, 250, 300, 80, "un gène"); fleche(G, x, 296, x, 350, "dim", 5); fx(G, x + 24, 334, "ARN", "im-p s-dim", "start"); bloc(G, x, 400, 300, 80, "un ribosome"); fleche(G, x, 446, x, 500, "dim", 5);
        E("line", { x1: x - 80, y1: 560, x2: x + 80, y2: 560, class: "k-dim", "stroke-width": 5 }, G); [-80, -27, 27, 80].forEach((d, i) => (f === "carrée" && i === 2 ? E("rect", { x: x + d - 22, y: 538, width: 44, height: 44, class: "s-a" }, G) : E("circle", { cx: x + d, cy: 560, r: 22, class: "s-ink" }, G))); fx(G, x, 640, "sa protéine", "im-p s-ink", "middle"); });
      G = J("rouge");
      E("circle", { cx: 260, cy: 350, r: 150, class: "cell" }, G); E("circle", { cx: 260, cy: 350, r: 150, class: "k-ink nofill", "stroke-width": 5 }, G); E("circle", { cx: 240, cy: 360, r: 60, class: "reg f-c k-ink", "stroke-width": 4 }, G); fx(G, 240, 371, "noyau", "im-p s-ink", "middle");
      E("circle", { cx: 740, cy: 350, r: 110, class: "cell" }, G); E("circle", { cx: 740, cy: 350, r: 110, class: "k-ink nofill", "stroke-width": 5 }, G); fx(G, 260, 560, "cellule de peau", "im-n s-ink", "middle"); fx(G, 740, 560, "globule rouge mûr", "im-n s-ink", "middle");
      G = J("souches");
      [["souche 1", 250], ["souche 2", 750]].forEach(([n, x], i) => { fx(G, x, 180, n, "im-n s-ink", "middle"); [250, 210, 180, 150].forEach((h, j) => { const cx = x - 120 + j * 80; E("rect", { x: cx - 18, y: 230, width: 36, height: h, rx: 18, class: "cell" }, G); E("rect", { x: cx - 18, y: 230, width: 36, height: h, rx: 18, class: "k-ink nofill", "stroke-width": 4 }, G); if (j === 1) E("rect", { x: cx - 18, y: 300, width: 36, height: 30, class: i ? "s-a" : "s-ink" }, G); }); });
      fx(G, 500, 560, "une seule petite région diffère", "im-p s-ink", "middle"); this.rj = E("g", {}, G); fx(this.rj, 500, 640, "la peau greffée est rejetée", "im-n s-a", "middle");
      G = J("cmh"); E("rect", { x: 60, y: 200, width: 60, height: 330, rx: 30, class: "cell" }, G); E("rect", { x: 60, y: 200, width: 60, height: 330, rx: 30, class: "k-ink nofill", "stroke-width": 5 }, G); E("rect", { x: 60, y: 310, width: 60, height: 60, class: "s-ink" }, G);
      fx(G, 150, 334, "région", "im-p s-ink", "start"); fx(G, 150, 372, "du CMH", "im-p s-ink", "start"); fleche(G, 340, 345, 460, 345, "ink", 6);
      E("path", { d: "M620 640 C500 560 500 200 620 130 L960 130 L960 640 Z", class: "cell" }, G); E("path", { d: "M620 640 C500 560 500 200 620 130", class: "k-ink nofill", "stroke-width": 7 }, G); [[572, 200, -62], [538, 300, -80], [531, 385, -90], [540, 470, -100], [574, 570, -118]].forEach(([x, y, d]) => { E("circle", { cx: 0, cy: -44, r: 12, class: "s-ink", transform: `translate(${x} ${y}) rotate(${d})` }, G); E("path", { d: "M0 4 L0 -22 M-22 -50 Q-22 -22 0 -22 Q22 -22 22 -50", class: "k-a nofill", "stroke-width": 7, "stroke-linecap": "round", transform: `translate(${x} ${y}) rotate(${d})` }, G); }); fx(G, 760, 370, "une cellule", "im-n s-ink", "middle"); fx(G, 760, 410, "et sa membrane", "im-p s-ink", "middle");
      /* les trois rôles du complément */
      G = J("roles"); const LG = ["percer", "marquer", "attirer"]; [170, 500, 830].forEach((x, i) => { E("rect", { x: x - 150, y: 140, width: 300, height: 424, class: "cell" }, G); fx(G, x, 190, String(i + 1), "im-g s-ink", "middle"); });
      E("circle", { cx: 170, cy: 370, r: 90, class: "s-bg k-ink", "stroke-width": 6 }, G); E("rect", { x: 150, y: 262, width: 40, height: 40, class: "s-bg" }, G); [146, 194].forEach((x) => E("rect", { x: x - 7, y: 252, width: 14, height: 62, rx: 5, class: "s-a" }, G)); fleche(G, 170, 226, 170, 330, "a", 4);
      E("circle", { cx: 500, cy: 370, r: 58, class: "s-bg k-ink", "stroke-width": 6 }, G); for (let i = 0; i < 9; i++) { const a = (i * 6.283) / 9; E("circle", { cx: f1(500 + 76 * Math.cos(a)), cy: f1(370 + 76 * Math.sin(a)), r: 13, class: "s-a" }, G); }
      E("circle", { cx: 900, cy: 300, r: 30, class: "s-bg k-ink", "stroke-width": 6 }, G); [[870, 350], [842, 382], [812, 410], [856, 412]].forEach(([x, y]) => E("circle", { cx: x, cy: y, r: 8, class: "s-a" }, G)); E("circle", { cx: 752, cy: 468, r: 46, class: "s-bg k-ink", "stroke-width": 5 }, G); E("path", { d: "M734 456 q18 -18 36 0 q4 24 -18 24 q-20 0 -18 -24 Z", class: "s-ink" }, G); fleche(G, 790, 440, 822, 415, "ink", 5);
      fx(G, 170, 505, "microbe", "im-p s-ink", "middle"); fx(G, 500, 505, "microbe", "im-p s-ink", "middle"); fx(G, 900, 252, "microbe", "im-p s-ink", "middle"); fx(G, 770, 547, "phagocyte", "im-p s-ink", "middle");
      this.ro = LG.map((n, i) => fx(G, 170 + i * 330, 610, n, "im-n s-a", "middle")); fx(G, 500, 672, "en couleur : des protéines du complément", "im-p s-dim", "middle");
      G = J("produit"); E("path", { d: "M430 190 L430 270 L320 340 L320 560 L680 560 L680 340 L570 270 L570 190 Z", class: "s-bg k-ink", "stroke-width": 6, "stroke-linejoin": "round" }, G); E("rect", { x: 416, y: 150, width: 168, height: 44, rx: 8, class: "s-ink" }, G); fx(G, 500, 420, "bloque", "im-n s-ink", "middle"); fx(G, 500, 460, "l’inflammation", "im-n s-ink", "middle"); fx(G, 500, 640, "que deviennent les bactéries ?", "im-p s-ink", "middle");
      /* la chaîne à construire */
      G = J("chaine"); this.ch = MAILLONS.map((t, i) => { const y = 145 + i * 128, gg = E("g", {}, G); E("rect", { x: 60, y: y - 46, width: 880, height: 92, rx: 10, class: "nofill k-dim", "stroke-width": 3, "stroke-dasharray": "10 8" }, G); bloc(gg, 500, y, 880, 92, t); if (i) fleche(gg, 500, y - 81, 500, y - 49, "ink", 5); return gg; });
    },
    render() { const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0); show(this.rj, p.r); this.ro.forEach((x, i) => show(x, clamp(p.n - i, 0, 1))); this.ch.forEach((x, i) => show(x, clamp(p.n - i, 0, 1))); },
  });

  /* ============================== courbe ============================== */
  const X0 = 110, X1 = 960, Y0 = 582, Y1 = 170;
  scene("courbe", {
    p: { jeu: "grippe", nu: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      const axes = (G, n, X, unite, cls = "im-p s-ink") => { E("line", { x1: X0, y1: Y0, x2: X1, y2: Y0, class: "k-ink", "stroke-width": 4 }, G); E("line", { x1: X0, y1: Y0, x2: X0, y2: Y1 - 12, class: "k-ink", "stroke-width": 4 }, G); for (let j = 0; j <= n; j++) { E("line", { x1: X(j), y1: Y0, x2: X(j), y2: Y0 + 10, class: "k-ink", "stroke-width": 4 }, G); fx(G, X(j), Y0 + 48, String(j), "im-p s-ink", "middle"); } fx(G, 30, Y1 - 36, unite, cls, "start"); };
      const trait = (G, P, X, Y, cls, dash, w = 7) => E("polyline", { points: P.map(([a, v]) => `${f1(X(a))},${f1(Y(v))}`).join(" "), class: `${cls} nofill`, "stroke-width": w, "stroke-linejoin": "round", ...(dash ? { "stroke-dasharray": dash } : {}) }, G);
      let G = J("grippe"), X = (j) => X0 + ((X1 - X0 - 20) * j) / 11, Y = (v) => Y0 - ((Y0 - Y1) * v) / 10;
      axes(G, 11, X, "unités arbitraires, selon le temps (jours)"); [2, 5, 9].forEach((j) => E("line", { x1: X(j), y1: Y1, x2: X(j), y2: Y0, class: "k-line", "stroke-width": 3 }, G));
      trait(G, GRIPPE.symptomes, X, Y, "k-dim", "4 12", 8); trait(G, GRIPPE.virus, X, Y, "k-a"); trait(G, GRIPPE.anticorps, X, Y, "k-ink", "20 10");
      E("line", { x1: 170, y1: 697, x2: 230, y2: 697, class: "k-dim", "stroke-width": 8, "stroke-dasharray": "4 12" }, G); fx(G, 242, 707, "symptômes", "im-p s-ink"); E("line", { x1: 480, y1: 697, x2: 540, y2: 697, class: "k-a", "stroke-width": 7 }, G); fx(G, 552, 707, "virus", "im-p s-ink"); E("line", { x1: 700, y1: 697, x2: 760, y2: 697, class: "k-ink", "stroke-width": 7, "stroke-dasharray": "20 10" }, G); fx(G, 772, 707, "anticorps", "im-p s-ink");
      G = J("listeria"); X = (j) => X0 + ((X1 - X0 - 40) * j) / 6; Y = (v) => Y0 - ((Y0 - Y1) * v) / 100;
      [20, 40, 60, 80, 100].forEach((v) => { E("line", { x1: X0, y1: Y(v), x2: X1, y2: Y(v), class: "k-line", "stroke-width": 2 }, G); fx(G, X0 - 14, Y(v) + 10, String(v), "im-p s-ink", "end"); }); axes(G, 6, X, "Listeria détruites (%)", "im-g s-ink"); fx(G, X1, Y0 - 16, "jours", "im-p s-ink", "end");
      [["tube1", "k-ink", "s-ink", 1], ["tube2", "k-a", "s-a", 0]].forEach(([k, c, f, q]) => { trait(G, LISTERIA[k], X, Y, c); LISTERIA[k].forEach(([a, v]) => (q ? E("rect", { x: X(a) - 10, y: Y(v) - 10, width: 20, height: 20, class: f }, G) : E("circle", { cx: X(a), cy: Y(v), r: 11, class: f }, G))); });
      fx(G, 740, Y(70), "tube 2", "im-g s-a", "middle"); fx(G, 740, Y(19) - 34, "tube 1", "im-g s-ink", "middle");
    },
    render() { const p = this.p; this.T.set(p.nu ? "" : p.ti, p.nu ? "" : p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0); },
  });

  /* ============================== bac ============================== */
  scene("bac", {
    p: { ti: "", su: "" },
    build(g) { this.T = titre(g); E("rect", { x: 70, y: 180, width: 860, height: 380, class: "s-bg k-dim", "stroke-width": 4 }, g); fx(g, 110, 250, "Citer :", "im-p s-dim"); fx(g, 110, 320, "deux types de cellules", "im-n s-ink"); [420, 500].forEach((y, i) => { fx(g, 110, y, `${i + 1}.`, "im-n s-ink"); E("line", { x1: 160, y1: y + 6, x2: 880, y2: y + 6, class: "k-dim", "stroke-width": 3 }, g); }); },
    render() { this.T.set(this.p.ti, this.p.su); },
  });

  /* ============================== end ============================== */
  scene("end", {
    p: { n: 0 },
    build(g) { this.tt = fx(g, 80, 90, "Ce que tu as compris", "im-ti s-ink", "start"); this.items = FIN.map(([a, b], i) => { const gg = E("g", {}, g), y = 185 + i * 112; fx(gg, 70, y, String(i + 1), "im-g s-ink"); fx(gg, 130, y - 4, a, "im-n s-ink"); fx(gg, 130, y + 36, b, i === FIN.length - 1 ? "im-p s-a" : "im-p s-dim"); return gg; }); },
    render() { show(this.tt, this.p.n * 2); this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); show(g, o); g.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
