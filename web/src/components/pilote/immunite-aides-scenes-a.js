/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La seconde dose », première partie :
 *   · `carte` : `chien` (`r` : la suite de la seconde dose), `deux` (le rappel), `corps` (`r` : ce que contiennent le bassin et la colonne) ;
 *   · `cellule` : `plasmo` (`r` : le nom), `masto` (`n` : la sensibilisation), `contact` (`n` : le second contact), `adn` (`r` : la copie s'intègre),
 *     `cycle` (`n` : les étapes du VIH), `mort` (`r` : un LTc).
 * Copiées d'`immunite-reponse` et du génie génétique, jeux nouveaux.
 */
import { clamp, lerp } from "./immunite-aides-outils.js";
import { creux, dessins } from "./immunite-reponse-scenes-a.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesA(ctx, O) {
  const { E, scene } = ctx;
  const { fx, titre, show, fleche } = O;
  const { disque, support, anti } = dessins(E);

  /* ============================== carte ============================== */
  const chien = (g, x, y, k) => { const gg = E("g", { transform: `translate(${x} ${y}) scale(${k})` }, g); E("path", { d: "M-130 -20 Q-150 -66 -174 -78 M-130 -22 L46 -22 L74 -86 Q80 -104 104 -100 L122 -120 L132 -92 L172 -74 Q178 -56 160 -52 L122 -50 L100 24 L100 104 L76 104 L70 40 L-74 40 L-86 104 L-110 104 L-112 40 Q-136 30 -130 -22 Z", class: "s-bg k-ink", "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round" }, gg); E("circle", { cx: 126, cy: -76, r: 5, class: "s-ink" }, gg); return gg; };
  const LIEUX = {
    chien(g) {
      chien(g, 500, 265, 1.25); E("line", { x1: 130, y1: 480, x2: 870, y2: 480, class: "k-ink", "stroke-width": 5 }, g);
      [[200, "1ʳᵉ dose"], [700, "2ᵉ dose"]].forEach(([x, t]) => { E("circle", { cx: x, cy: 480, r: 14, class: "s-a" }, g); fx(g, x, 446, t, "im-n s-ink", "middle"); }); fx(g, 450, 524, "trois semaines", "im-p s-dim", "middle");
      fx(g, 200, 580, "bien supportée", "im-p s-ink", "middle"); this.cq = fx(g, 700, 586, "?", "im-g s-dim", "middle"); this.cr = E("g", {}, g); fx(this.cr, 700, 580, "un choc brutal,", "im-n s-a", "middle"); fx(this.cr, 700, 618, "puis la mort", "im-n s-a", "middle"); fx(g, 500, 690, "la même dose, les deux fois", "im-p s-ink", "middle");
    },
    corps(g) {
      E("circle", { cx: 330, cy: 160, r: 56, class: "s-bg k-ink", "stroke-width": 5 }, g); E("path", { d: "M215 430 L215 300 Q215 234 280 234 L380 234 Q445 234 445 300 L445 430 M250 430 L250 690 M410 430 L410 690 M330 540 L330 690 M250 300 L250 430 M410 300 L410 430", class: "k-ink nofill", "stroke-width": 5, "stroke-linecap": "round" }, g);
      for (let i = 0; i < 9; i++) E("rect", { x: 319, y: 226 + i * 25, width: 22, height: 18, rx: 4, class: "s-bg k-ink", "stroke-width": 4 }, g);
      const B = "M268 456 Q296 436 330 462 Q364 436 392 456 Q400 500 362 520 Q346 498 330 512 Q314 498 298 520 Q260 500 268 456 Z"; E("path", { d: B, class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g); this.ba = E("path", { d: B, class: "im-hl", "stroke-linejoin": "round" }, g);
      [[360, 146, 150, "le crâne"], [344, 320, 320, "la colonne vertébrale"], [388, 486, 490, "l’os du bassin"]].forEach(([x, y, y2, t]) => { E("line", { x1: x, y1: y, x2: 540, y2: y2 - 10, class: "k-dim", "stroke-width": 3 }, g); fx(g, 552, y2, t, "im-n s-ink", "start"); });
      this.co = E("g", {}, g); fx(this.co, 552, 190, "le cerveau : des neurones", "im-p s-ink", "start"); fx(this.co, 552, 360, "moelle épinière : neurones", "im-p s-ink", "start"); fx(this.co, 552, 530, "moelle osseuse : elle fait", "im-p s-a", "start"); fx(this.co, 552, 568, "les cellules du sang", "im-p s-a", "start");
    },
    /** deux malades, sans nom de maladie */
    deux(g) {
      [[270, "des noix, puis les lèvres", "gonflent en quelques minutes"], [730, "des infections rares,", "l’une après l’autre"]].forEach(([x, a, b], i) => { E("circle", { cx: x, cy: 230, r: 62, class: "s-bg k-ink", "stroke-width": 6 }, g); E("path", { d: `M${x - 120} 430 Q${x - 120} 312 ${x} 312 Q${x + 120} 312 ${x + 120} 430`, class: "s-bg k-ink", "stroke-width": 6, "stroke-linecap": "round" }, g); fx(g, x, 396, i ? "le second" : "le premier", "im-n s-ink", "middle"); fx(g, x, 490, a, "im-p s-ink", "middle"); fx(g, x, 530, b, "im-p s-ink", "middle"); });
    },
  };
  scene("carte", {
    p: { lieu: "chien", r: 0, ti: "", su: "" },
    build(g) { this.T = titre(g); this.G = {}; for (const k in LIEUX) { this.G[k] = E("g", {}, g); LIEUX[k].call(this, this.G[k]); } },
    render() { const p = this.p, r = p.r * 2; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.lieu ? 1 : 0); show(this.cq, 1 - r); show(this.cr, r - 1); show(this.ba, r - 1); show(this.co, r - 1); },
  });

  /* ============================== cellule ============================== */
  /** un mastocyte plein de grains ; les grains rendus bougent ensuite */
  const GR = [[-46, -34], [-10, -52], [34, -42], [52, -6], [-58, 8], [-34, 44], [8, 56], [44, 36], [-24, -8], [16, -14]];
  const masto = (g, x, y, k = 1) => { disque(g, x, y, 88 * k, { k: 0.26, dx: 0.02, dy: 0.16 }); return GR.map(([a, b]) => E("circle", { cx: f1(x + a * k), cy: f1(y + b * k), r: 9, class: "s-a" }, g)); };
  /** le VIH, en petit : enveloppe, pointes, brin d'ARN */
  const vih = (g, x, y, k = 1) => { const gg = E("g", { transform: `translate(${x} ${y}) scale(${k})` }, g); for (let i = 0; i < 8; i++) E("path", { d: "M0 -34 L0 -48 M-7 -50 L7 -50", class: "k-a", "stroke-width": 6, "stroke-linecap": "round", transform: `rotate(${i * 45})` }, gg); E("circle", { cx: 0, cy: 0, r: 34, class: "s-bg k-a", "stroke-width": 6 }, gg); E("path", { d: "M-20 4 q7 -14 14 0 t14 0 t14 0", class: "k-a nofill", "stroke-width": 5, "stroke-linecap": "round" }, gg); return gg; };
  const brin = (g, x, y, w, cls = "k-a", s = 5) => E("path", { d: `M${x} ${y} ${Array.from({ length: Math.round(w / 20) }, (_, i) => `${i ? "t" : "q10 -16 "}20 0`).join(" ")}`, class: `${cls} nofill`, "stroke-width": s, "stroke-linecap": "round" }, g);
  /** l'ADN : deux lignes et des barreaux */
  const adn = (g, x, y, w, cls = "k-ink") => { [-9, 9].forEach((d) => E("line", { x1: x, y1: y + d, x2: x + w, y2: y + d, class: cls, "stroke-width": 5, "stroke-linecap": "round" }, g)); for (let i = 10; i < w; i += 18) E("line", { x1: x + i, y1: y - 9, x2: x + i, y2: y + 9, class: cls, "stroke-width": 3 }, g); };
  scene("cellule", {
    p: { jeu: "plasmo", r: 0, n: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      /* qui sécrète ces anticorps ? */
      let G = J("plasmo"); disque(G, 380, 380, 170, { dx: -0.3, dy: 0.2, k: 0.3 }); [[590, 240, 40], [650, 350, 80], [620, 480, 130], [740, 270, 20], [760, 430, 110], [700, 560, 160], [850, 350, 70]].forEach(([x, y, r]) => anti(G, x, y, r, 1, "k-a")); fx(G, 740, 650, "des anticorps", "im-n s-a", "middle"); this.pq = fx(G, 380, 640, "?", "im-g s-dim", "middle"); this.pn = fx(G, 380, 640, "un plasmocyte", "im-n s-ink", "middle");
      /* la sensibilisation, de gauche à droite : large et basse, la figure est petite au téléphone à cette étape */
      G = J("masto"); creux(E, G, 60, 130, "losange", 13, "s-a"); fx(G, 84, 140, "allergène", "im-p s-a", "start"); this.ma = [0, 1, 2, 3].map(() => E("g", {}, G)); const [a, b, c, d] = this.ma;
      disque(a, 110, 290, 68); support(a, 110, 290, 68, 60, "losange", { k: 0.9 }); fx(a, 118, 420, "cellule qui", "im-p s-ink", "middle"); fx(a, 118, 456, "présente", "im-p s-ink", "middle");
      fleche(b, 212, 290, 262, 290, "ink", 5); disque(b, 345, 290, 68, { dx: -0.3, dy: 0.15, k: 0.32 }); fx(b, 330, 420, "plasmocyte", "im-p s-ink", "middle");
      [[455, 225, 60], [470, 300, 100], [450, 365, 140], [535, 250, 80], [540, 340, 110]].forEach(([x, y, r]) => anti(c, x, y, r, 0.8, "k-a")); fx(c, 540, 420, "IgE", "im-n s-a", "middle");
      masto(G, 790, 290); fx(G, 790, 440, "mastocyte", "im-n s-ink", "middle"); [-78, -44, -10, 24, 58].forEach((q) => { const t = (q * Math.PI) / 180; anti(d, 790 + 116 * Math.sin(t), 290 - 116 * Math.cos(t), q, 0.8, "k-a"); });
      /* le second contact */
      G = J("contact"); this.cg = masto(G, 230, 290, 1.05); fx(G, 230, 440, "mastocyte", "im-n s-ink", "middle"); [-62, -28, 28, 62].forEach((q) => { const t = (q * Math.PI) / 180; anti(G, 230 + 122 * Math.sin(t), 290 - 122 * Math.cos(t), q, 0.8, "k-ink"); });
      this.ca = E("g", {}, G); [[-45, 0], [45, 0]].forEach(([q]) => { const t = (q * Math.PI) / 180; creux(E, this.ca, 230 + 158 * Math.sin(t), 290 - 158 * Math.cos(t), "losange", 15, "s-a"); }); fx(this.ca, 396, 152, "allergène", "im-p s-a", "start");
      this.ch = fx(G, 505, 420, "histamine", "im-n s-a", "middle"); this.cv = [E("path", { class: "k-ink nofill", "stroke-width": 7 }, G), E("path", { class: "k-ink nofill", "stroke-width": 7 }, G)]; this.cb = [[760, 288], [830, 274], [900, 292], [800, 306], [870, 310]].map(([x, y]) => E("circle", { cx: x, cy: y, r: 13, class: "im-glob k-ink", "stroke-width": 3 }, G)); fx(G, 820, 440, "petit vaisseau", "im-n s-ink", "middle"); this.cl = fx(G, 820, 150, "élargi, il fuit", "im-p s-a", "middle");
      /* l'ARN du virus, l'ADN de la cellule */
      G = J("adn"); E("path", { d: "M20 120 Q960 60 960 390 Q960 680 20 620", class: "cell" }, G); E("path", { d: "M20 120 Q960 60 960 390 Q960 680 20 620", class: "k-ink nofill", "stroke-width": 6 }, G); E("ellipse", { cx: 670, cy: 400, rx: 215, ry: 130, class: "s-bg k-ink", "stroke-width": 5 }, G);
      brin(G, 80, 300, 220); fx(G, 190, 262, "ARN du virus", "im-n s-a", "middle"); adn(G, 490, 400, 130); adn(G, 740, 400, 120); fx(G, 670, 470, "ADN de la cellule", "im-p s-ink", "middle"); fx(G, 670, 572, "noyau", "im-p s-dim", "middle"); this.ac = E("g", {}, G); adn(this.ac, 0, 0, 110, "k-a"); this.at = E("g", {}, G); fx(this.at, 200, 440, "copie en ADN", "im-n s-a", "middle"); this.an = fx(G, 680, 350, "intégrée", "im-n s-a", "middle"); this.aq = fx(G, 330, 420, "?", "im-g s-dim", "middle");
      /* le cycle : six temps, dans une cellule large et basse */
      G = J("cycle"); E("rect", { x: 170, y: 120, width: 640, height: 330, rx: 90, class: "cell" }, G); E("rect", { x: 170, y: 120, width: 640, height: 330, rx: 90, class: "k-ink nofill", "stroke-width": 6 }, G); E("ellipse", { cx: 500, cy: 335, rx: 145, ry: 82, class: "s-bg k-ink", "stroke-width": 5 }, G); adn(G, 385, 335, 75); adn(G, 545, 335, 75); fx(G, 500, 392, "noyau", "im-p s-dim", "middle"); vih(G, 84, 280, 1); fx(G, 70, 380, "VIH", "im-n s-a", "middle"); E("path", { d: "M170 280 l-18 0 m-13 -14 l13 0 l0 28 l-13 0", class: "k-ink nofill", "stroke-width": 6 }, G); fx(G, 100, 192, "CD4", "im-p s-ink", "middle"); fx(G, 340, 500, "LT4", "im-n s-ink", "middle");
      this.cy = Array.from({ length: 6 }, () => E("g", {}, G)); const Q = this.cy, num = (i, x, y) => { E("circle", { cx: x, cy: y, r: 24, class: "s-bg k-ink", "stroke-width": 4 }, Q[i]); fx(Q[i], x, y + 11, String(i + 1), "im-n s-ink", "middle"); };
      num(0, 142, 344); brin(Q[1], 212, 268, 80); num(1, 252, 226); adn(Q[2], 222, 340, 78, "k-a"); num(2, 260, 392); adn(Q[3], 463, 335, 80, "k-a"); num(3, 500, 294); brin(Q[4], 560, 212, 80); [[672, 196], [700, 216], [676, 232]].forEach(([x, y]) => E("rect", { x: x - 9, y: y - 9, width: 18, height: 18, rx: 4, class: "s-a" }, Q[4])); num(4, 612, 170); vih(Q[5], 890, 230, 0.85); vih(Q[5], 910, 370, 0.85); num(5, 836, 300);
      /* un LT4 infecté, et ce qui le tue aussi */
      G = J("mort"); disque(G, 660, 360, 165, { dx: 0.25, dy: 0.2 }); /* les virus sortent : sur la membrane, jamais entiers dans la cellule */ vih(G, 622, 194, 0.8); vih(G, 748, 214, 0.8); support(G, 660, 360, 165, 270, "etoile", { k: 1.3 }); fx(G, 660, 590, "LT4 infecté", "im-n s-ink", "middle"); this.lq = fx(G, 280, 380, "?", "im-g s-dim", "middle"); this.lt = E("g", {}, G); disque(this.lt, 270, 360, 125); E("path", { d: "M395 360 L418 360 M446 340 L418 340 L418 380 L446 380", class: "k-ink nofill", "stroke-width": 7 }, this.lt); fx(this.lt, 270, 550, "LTc de la personne", "im-n s-a", "middle"); fx(this.lt, 440, 220, "il lit et détruit", "im-p s-a", "middle");
    },
    render() {
      const p = this.p, r = clamp(p.r, 0, 1), s = r * r * (3 - 2 * r), T = (i) => clamp(p.n - i, 0, 1); this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0);
      show(this.pq, 1 - r * 2); show(this.pn, r * 2 - 1); this.ma.forEach((x, i) => show(x, T(i))); show(this.ca, T(0));
      const v = T(1) * 0.55 + T(2) * 0.45; this.cg.forEach((c, i) => { const [a, b] = GR[i], x0 = 230 + a * 1.05, y0 = 290 + b * 1.05, x1 = 420 + ((i * 37) % 170), y1 = 215 + ((i * 53) % 150); c.setAttribute("cx", f1(lerp(x0, x1, v))); c.setAttribute("cy", f1(lerp(y0, y1, v))); }); show(this.ch, T(2) * 2 - 1);
      const e = T(3) * 52; this.cv[0].setAttribute("d", `M660 ${f1(252 - e)} L980 ${f1(252 - e)}`); this.cv[1].setAttribute("d", `M660 ${f1(328 + e)} L980 ${f1(328 + e)}`); this.cv.forEach((c) => { if (T(3) > 0) c.setAttribute("stroke-dasharray", `${f1(60 - 24 * T(3))} ${f1(14 * T(3))}`); else c.removeAttribute("stroke-dasharray"); }); show(this.cl, T(3) * 2 - 1);
      show(this.aq, 1 - r * 4); show(this.ac, r * 4); const q = clamp(r * 2 - 1, 0, 1); this.ac.setAttribute("transform", `translate(${f1(lerp(145, 625, q))} ${f1(lerp(385, 400, q))})`); show(this.at, Math.min(r * 4, (0.55 - r) * 20)); show(this.an, r * 5 - 4);
      this.cy.forEach((x, i) => show(x, T(i))); show(this.lq, 1 - s * 2); show(this.lt, s * 2 - 1);
    },
  });
}
