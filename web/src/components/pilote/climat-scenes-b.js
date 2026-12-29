/* eslint-disable */
// @ts-nocheck
/**
 * Scène `chaine` de « Une Terre à −18 °C » : un lieu dessiné et ses repères (patron : `schema` de « Respiration et fermentation »).
 * Un lieu à la fois (`lieu`) : la rizière, deux verres d'eau, une boucle, les réactions du chlore, la couche d'ozone, le journal,
 * l'air en coupe, la pluie, cinq énergies, des fraises, un village sous le vent, un accident et un site de déchets.
 * `r` : ce que la réponse révèle ; `n` : le nombre de maillons posés dans la boucle.
 */
import { DISSOUS, OCEAN, clamp, fr } from "./climat-outils.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesB(ctx, O) {
  const { E, scene } = ctx;
  const { fx, titre, show, fleche, onde, graine, bloc } = O;

  const nuage = (g, x, y, k = 1, cls = "s-bg k-ink") => E("path", { d: `M${x - 110 * k} ${y} q${-6 * k} ${-46 * k} ${46 * k} ${-46 * k} q${18 * k} ${-50 * k} ${70 * k} ${-34 * k} q${48 * k} ${-22 * k} ${66 * k} ${28 * k} q${46 * k} ${6 * k} ${36 * k} ${52 * k} Z`, class: cls, "stroke-width": 5, "stroke-linejoin": "round" }, g);
  const maison = (g, x, y, k = 1) => E("path", { d: `M${x - 28 * k} ${y} L${x - 28 * k} ${y - 34 * k} L${x} ${y - 62 * k} L${x + 28 * k} ${y - 34 * k} L${x + 28 * k} ${y} Z`, class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g);
  const sapin = (g, x, y, k = 1, cls = "k-ink") => E("path", { d: `M${x} ${y} L${x} ${y - 30 * k} M${x - 34 * k} ${y - 26 * k} L${x} ${y - 72 * k} L${x + 34 * k} ${y - 26 * k} Z M${x - 26 * k} ${y - 60 * k} L${x} ${y - 104 * k} L${x + 26 * k} ${y - 60 * k}`, class: `${cls} s-bg`, "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
  const reacteur = (g, x, y, k = 1) => { E("path", { d: `M${x - 58 * k} ${y} Q${x - 26 * k} ${y - 74 * k} ${x - 40 * k} ${y - 140 * k} L${x + 40 * k} ${y - 140 * k} Q${x + 26 * k} ${y - 74 * k} ${x + 58 * k} ${y} Z`, class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g); E("path", { d: `M${x + 66 * k} ${y} L${x + 66 * k} ${y - 56 * k} Q${x + 100 * k} ${y - 104 * k} ${x + 134 * k} ${y - 56 * k} L${x + 134 * k} ${y} Z`, class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g); };
  const boite = (g, x, y, w, h, t, n, cls = "s-bg k-ink") => { E("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 10, class: cls, "stroke-width": 4 }, g); bloc(g, x, y, t, n); };
  const sol = (g, y, x1 = 30, x2 = 970) => E("line", { x1, y1: y, x2, y2: y, class: "k-ink", "stroke-width": 5 }, g);

  const LIEUX = {
    /* une rizière en coupe */
    riziere(g) {
      E("rect", { x: 40, y: 300, width: 920, height: 90, class: "cl-eau" }, g); E("line", { x1: 40, y1: 300, x2: 960, y2: 300, class: "k-line", "stroke-width": 3 }, g);
      E("rect", { x: 40, y: 390, width: 920, height: 260, class: "cell" }, g); sol(g, 390, 40, 960);
      for (let i = 0; i < 6; i++) { const x = 110 + i * 92; E("path", { d: `M${x} 392 L${x} 190 M${x} 300 q-28 -40 -34 -86 M${x} 280 q28 -40 34 -86 M${x} 392 q-18 34 -30 58 M${x} 392 q2 40 0 76 M${x} 392 q18 34 30 58`, class: "k-ink nofill", "stroke-width": 5, "stroke-linecap": "round" }, g); }
      fx(g, 940, 356, "couche d’eau", "cl-n s-ink", "end"); fx(g, 940, 440, "sol", "cl-n s-ink", "end"); fx(g, 60, 620, "matière organique, microbes", "cl-p s-ink");
      fx(g, 800, 156, "dioxygène de l’air", "cl-p s-dim", "end"); fleche(g, 830, 140, 830, 236, "dim", 5);
      this.bul = E("g", {}, g); [[660, 600], [706, 540], [676, 480], [716, 420], [684, 350], [712, 270]].forEach(([x, y], i) => E("circle", { cx: x, cy: y, r: 13 - i * 0.6, class: "s-bg k-a", "stroke-width": 5 }, this.bul)); fx(this.bul, 748, 560, "méthane", "cl-n s-a");
    },
    /* deux verres sous la même cloche */
    verres(g) {
      E("path", { d: "M70 600 L70 300 Q70 130 500 130 Q930 130 930 300 L930 600 Z", class: "nofill k-dim", "stroke-width": 5 }, g); fx(g, 500, 196, "le même air, riche en CO₂", "cl-p s-dim", "middle");
      const R = graine(3);
      this.v = [[290, 0], [710, 30]].map(([x, t], i) => {
        E("path", { d: `M${x - 110} 280 L${x - 88} 580 L${x + 88} 580 L${x + 110} 280`, class: "nofill k-ink", "stroke-width": 6, "stroke-linejoin": "round" }, g); E("path", { d: `M${x - 104} 340 L${x - 86} 577 L${x + 86} 577 L${x + 104} 340 Z`, class: "cl-eau" }, g);
        fx(g, x, 652, `eau à ${t}\u00a0°C`, "cl-n s-ink", "middle");
        const m = DISSOUS.find((d) => d[0] === t)[1], N = Math.round(m * 20), gg = E("g", {}, g);
        for (let k = 0; k < N; k++) E("circle", { cx: f1(x - 72 + (k % 5) * 36 + (R() - 0.5) * 14), cy: f1(362 + Math.floor(k / 5) * 42 + (R() - 0.5) * 12), r: 9, class: "s-a" }, gg);
        fx(gg, x, 700, `${fr(m)} mol/L`, "cl-n s-a", "middle"); return gg;
      });
    },
    /* une boucle : les maillons posés, puis le retour */
    boucle(g) {
      const P = [[500, 180], [810, 390], [500, 600], [190, 390]], T = ["le climat se réchauffe", "l’océan se réchauffe", "part de CO₂ dissous plus faible", "davantage de CO₂ dans l’air"];
      this.bo = P.map(([x, y], i) => { const gg = E("g", {}, g); boite(gg, x, y, 300, 118, T[i], 18, i ? "s-bg k-ink" : "cell"); return gg; });
      const A = [[664, 208, 782, 318], [782, 462, 664, 572], [336, 572, 218, 462], [218, 318, 336, 208]];
      this.ba = A.map(([a, b, c, d], i) => { const gg = E("g", {}, g); fleche(gg, a, b, c, d, i === 3 ? "a" : "ink", i === 3 ? 9 : 6); return gg; });
      fx(g, 500, 368, "dans l’océan", "cl-p s-dim", "middle"); fx(g, 500, 410, `+${fr(OCEAN.chaud[0])}, puis +${fr(OCEAN.chaud[1])}\u00a0°C`, "cl-n s-ink", "middle"); fx(g, 500, 446, "1995, puis 2015", "cl-p s-dim", "middle");
    },
    /* les deux réactions du document */
    reactions(g) {
      const at = (x, y, t, cls = "s-bg k-ink") => { E("circle", { cx: x, cy: y, r: 44, class: cls, "stroke-width": 5 }, g); fx(g, x, y + 11, t, "cl-n s-ink", "middle"); };
      const mol = (x, y, L) => L.forEach((t, i) => at(x + (i - (L.length - 1) / 2) * 62, y + (L.length === 3 ? (i === 1 ? -22 : 14) : 0), t, t === "Cl" ? "cl-air k-ink" : "s-bg k-ink"));
      [[["Cl"], ["O", "O", "O"], ["Cl", "O"], ["O", "O"], ["Cl", "O₃", "ClO", "O₂"], 220], [["Cl", "O"], ["O"], ["Cl"], ["O", "O"], ["ClO", "O", "Cl", "O₂"], 490]].forEach(([a, b, c, d, N, y]) => {
        [[a, 110, 0], [b, 330, 1], [c, 640, 2], [d, 880, 3]].forEach(([m, x, i]) => { mol(x, y, m); fx(g, x, y + 100, N[i], "cl-g s-ink", "middle"); });
        fx(g, y === 220 ? 200 : 230, y + 14, "+", "cl-g s-ink", "middle"); fleche(g, 446, y, 540, y, "ink", 7); fx(g, 760, y + 14, "+", "cl-g s-ink", "middle");
      });
    },
    /* un atome de chlore dans la couche d'ozone */
    couche(g) {
      const R = graine(13); this.o3 = [];
      E("rect", { x: 40, y: 130, width: 920, height: 500, class: "cl-air" }, g);
      for (let i = 0; i < 40; i++) { const x = 90 + (i % 8) * 116 + (R() - 0.5) * 24, y = 180 + Math.floor(i / 8) * 98 + (R() - 0.5) * 20; if (Math.hypot(x - 500, y - 380) < 62) continue; const gg = E("g", {}, g); [[-15, 7], [0, -9], [15, 7]].forEach(([a, b]) => E("circle", { cx: f1(x + a), cy: f1(y + b), r: 11, class: "s-bg k-ink", "stroke-width": 3.5 }, gg)); this.o3.push({ d: Math.hypot(x - 500, y - 380), gg }); }
      this.o3.sort((a, b) => a.d - b.d);
      E("circle", { cx: 500, cy: 380, r: 40, class: "s-a" }, g); fx(g, 500, 391, "Cl", "cl-n s-bg", "middle").style.stroke = "none";
      fx(g, 500, 680, "trois ronds : une molécule d’ozone", "cl-p s-dim", "middle");
    },
    /* la phrase du journal, puis les deux phénomènes */
    journal(g) {
      const J = (this.jo = E("g", {}, g)); E("rect", { x: 120, y: 190, width: 760, height: 330, class: "s-bg k-ink", "stroke-width": 5 }, J); E("line", { x1: 150, y1: 250, x2: 850, y2: 250, class: "k-ink", "stroke-width": 3 }, J); fx(J, 150, 234, "Sciences", "cl-n s-ink");
      ["« Le trou d’ozone laisse entrer", "la chaleur, donc la Terre", "se réchauffe. »"].forEach((t, i) => fx(J, 150, 318 + i * 56, t, "cl-ti s-ink"));
      const V = (this.jv = E("g", {}, g));
      [[260, "l’effet de serre"], [740, "le trou d’ozone"]].forEach(([x, t]) => { E("rect", { x: x - 215, y: 130, width: 430, height: 520, rx: 12, class: "cell", "stroke-width": 4 }, V); fx(V, x, 185, t, "cl-n s-ink", "middle"); });
      sol(V, 520, 70, 450); fx(V, 260, 570, "infrarouges du sol", "cl-p s-ink", "middle"); fx(V, 260, 612, "retenus par le CO₂…", "cl-p s-ink", "middle"); E("rect", { x: 70, y: 240, width: 380, height: 56, class: "cl-air" }, V); onde(V, 180, 510, 180, 306, "ink", 8); onde(V, 330, 306, 330, 510, "a", 8);
      sol(V, 520, 550, 930); fx(V, 740, 570, "ultraviolets du Soleil", "cl-p s-ink", "middle"); fx(V, 740, 612, "moins bien filtrés", "cl-p s-ink", "middle"); [[550, 130], [800, 130]].forEach(([x, w]) => E("rect", { x, y: 240, width: w, height: 56, class: "cl-air" }, V)); fleche(V, 740, 212, 740, 508, "ink", 8); [600, 880].forEach((x) => fleche(V, x, 206, x, 244, "ink", 6));
    },
    /* l'air en coupe, du sol à 35 km */
    air(g) {
      E("rect", { x: 200, y: 180, width: 740, height: 190, class: "cl-air" }, g); fx(g, 570, 285, "couche d’ozone", "cl-n s-ink", "middle");
      [[180, "35 km"], [370, "15 km"], [600, "sol"]].forEach(([y, t]) => { E("line", { x1: 180, y1: y, x2: 940, y2: y, class: y === 600 ? "k-ink" : "k-dim", "stroke-width": y === 600 ? 5 : 3, ...(y === 600 ? {} : { "stroke-dasharray": "10 10" }) }, g); fx(g, 164, y + 10, t, "cl-p s-ink", "end"); });
      [470, 545, 620, 700, 780].forEach((x, i) => E("rect", { x, y: 600 - 60 - (i % 3) * 34, width: 58, height: 60 + (i % 3) * 34, class: "s-bg k-ink", "stroke-width": 5 }, g));
      for (let i = 0; i < 9; i++) { const x = 440 + i * 52, y = 456 + (i % 2) * 22; [[-11, 5], [0, -7], [11, 5]].forEach(([a, b]) => E("circle", { cx: x + a, cy: y + b, r: 8, class: "s-bg k-ink", "stroke-width": 3 }, g)); }
      fx(g, 645, 428, "ozone de la ville", "cl-n s-ink", "middle"); fx(g, 645, 648, "l’été, dans une ville", "cl-p s-dim", "middle");
    },
    /* une centrale à charbon, un nuage, une forêt, un lac */
    pluie(g) {
      sol(g, 580); E("path", { d: "M90 580 L90 500 L190 500 L190 400 L226 400 L226 500 L280 500 L280 580 Z", class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g); fx(g, 185, 632, "centrale à charbon", "cl-p s-ink", "middle");
      E("path", { d: "M208 392 q-20 -40 12 -70 q30 -34 90 -44", class: "k-dim nofill", "stroke-width": 9, "stroke-linecap": "round" }, g); fleche(g, 340, 268, 480, 250, "dim", 6); fx(g, 400, 214, "vent", "cl-p s-dim", "middle");
      nuage(g, 660, 270, 1.35); for (let i = 0; i < 9; i++) E("line", { x1: 560 + i * 32, y1: 300 + (i % 2) * 20, x2: 550 + i * 32, y2: 350 + (i % 2) * 20, class: "k-ink", "stroke-width": 5, "stroke-linecap": "round" }, g);
      [500, 570, 640].forEach((x, i) => sapin(g, x, 578, 1.1 + (i % 2) * 0.15)); E("path", { d: "M730 582 Q840 650 960 582 Z", class: "cl-eau k-ink", "stroke-width": 4 }, g); fx(g, 845, 672, "lac de pêche", "cl-p s-ink", "middle"); fx(g, 570, 632, "forêt", "cl-p s-ink", "middle");
      this.ox = E("g", {}, g); fx(this.ox, 40, 246, "oxydes de soufre", "cl-n s-a"); fx(this.ox, 40, 284, "et d’azote", "cl-n s-a");
    },
    /* cinq énergies */
    energies(g) {
      const V = [[190, 250, "gaz naturel"], [500, 250, "charbon"], [810, 250, "vent"], [345, 530, "chaleur de la Terre"], [655, 530, "uranium"]];
      V.forEach(([x, y, t]) => { E("rect", { x: x - 140, y: y - 125, width: 280, height: 190, rx: 12, class: "cell", "stroke-width": 4 }, g); fx(g, x, y + 108, t, "cl-n s-ink", "middle"); });
      E("path", { d: "M190 300 q-52 -40 -14 -92 q8 24 18 24 q-4 -40 22 -64 q-4 44 24 66 q14 42 -50 66 Z", class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g);
      E("path", { d: "M420 288 l30 -62 l52 -12 l30 36 l44 8 l8 34 Z M450 226 l34 62 M532 250 l-24 40", class: "cl-bande k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g);
      E("line", { x1: 810, y1: 306, x2: 810, y2: 214, class: "k-ink", "stroke-width": 7 }, g); [-90, 30, 150].forEach((a) => E("line", { x1: 810, y1: 210, x2: f1(810 + 66 * Math.cos((a * Math.PI) / 180)), y2: f1(210 + 66 * Math.sin((a * Math.PI) / 180)), class: "k-ink", "stroke-width": 9, "stroke-linecap": "round" }, g));
      sol(g, 505, 225, 465); [290, 345, 400].forEach((x) => onde(g, x, 580, x, 430, "ink", 6, 8, 30));
      E("path", { d: "M585 568 l22 -72 l56 -34 l58 30 l10 68 l-60 24 Z M607 496 l54 32 l60 -36 M661 528 l10 56", class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g);
    },
    /* des fraises sous une source, puis sous un compteur */
    fraises(g) {
      const F = (x, y, k = 1) => { E("path", { d: `M${x - 34 * k} ${y - 26 * k} Q${x} ${y - 46 * k} ${x + 34 * k} ${y - 26 * k} Q${x + 30 * k} ${y + 26 * k} ${x} ${y + 44 * k} Q${x - 30 * k} ${y + 26 * k} ${x - 34 * k} ${y - 26 * k} Z`, class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g); E("path", { d: `M${x - 24 * k} ${y - 34 * k} L${x} ${y - 20 * k} L${x + 24 * k} ${y - 34 * k} M${x} ${y - 38 * k} L${x} ${y - 56 * k}`, class: "k-ink nofill", "stroke-width": 5, "stroke-linecap": "round" }, g); [[-10, 0], [10, 2], [0, 18]].forEach(([a, b]) => E("circle", { cx: x + a * k, cy: y + b * k, r: 3, class: "s-ink" }, g)); };
      E("rect", { x: 60, y: 190, width: 400, height: 370, rx: 10, class: "nofill k-ink", "stroke-width": 6 }, g); E("circle", { cx: 260, cy: 236, r: 24, class: "s-ink" }, g); fx(g, 300, 246, "source", "cl-p s-ink"); [-110, 0, 110].forEach((d) => onde(g, 260 + d * 0.22, 272, 260 + d, 424, "ink", 5, 7, 26)); [150, 260, 370].forEach((x) => F(x, 490)); fx(g, 260, 616, "1. on les expose", "cl-n s-ink", "middle");
      fleche(g, 480, 380, 556, 380, "dim", 6);
      F(700, 490); F(810, 490); E("rect", { x: 660, y: 200, width: 200, height: 120, rx: 10, class: "s-bg k-ink", "stroke-width": 5 }, g); E("path", { d: "M760 322 L760 420", class: "k-ink", "stroke-width": 14 }, g); fx(g, 760, 174, "compteur", "cl-p s-dim", "middle"); fx(g, 760, 616, "2. on les retire", "cl-n s-ink", "middle");
      this.cq = fx(g, 760, 275, "?", "cl-g s-dim", "middle"); this.cr = E("g", {}, g); ["comme", "avant"].forEach((t, i) => fx(this.cr, 760, 252 + i * 38, t, "cl-n s-a", "middle"));
    },
    /* une centrale accidentée, le vent, un village à 200 km */
    village(g) {
      sol(g, 520); reacteur(g, 130, 518, 0.95); nuage(g, 330, 270, 0.9, "cl-air k-dim"); fleche(g, 430, 240, 640, 240, "dim", 6); fx(g, 535, 214, "vent", "cl-p s-dim", "middle");
      [790, 860, 925].forEach((x, i) => maison(g, x, 518, 1.05 + (i % 2) * 0.15)); fx(g, 860, 568, "village", "cl-n s-ink", "middle"); fx(g, 170, 568, "centrale", "cl-n s-ink", "middle");
      E("line", { x1: 280, y1: 610, x2: 740, y2: 610, class: "k-dim", "stroke-width": 3 }, g); [280, 740].forEach((x) => E("line", { x1: x, y1: 598, x2: x, y2: 622, class: "k-dim", "stroke-width": 3 }, g)); fx(g, 510, 650, "200 km", "cl-p s-dim", "middle");
      const V = (this.lait = E("g", {}, g)); nuage(V, 545, 330, 0.62, "cl-air k-a"); [490, 530, 570, 610].forEach((x) => E("line", { x1: x, y1: 344, x2: x - 12, y2: 386, class: "k-a", "stroke-width": 6, "stroke-linecap": "round" }, V));
      for (let x = 420; x <= 470; x += 14) E("path", { d: `M${x} 518 l-5 -34`, class: "k-a", "stroke-width": 5, "stroke-linecap": "round" }, V);
      E("path", { d: "M505 512 L505 456 Q505 432 530 432 L610 432 L632 410 L656 424 L640 452 L624 460 L624 512 M530 512 L530 470 M600 512 L600 470", class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, V);
      E("path", { d: "M682 516 L682 474 L692 462 L692 450 L712 450 L712 462 L722 474 L722 516 Z", class: "s-bg k-a", "stroke-width": 5, "stroke-linejoin": "round" }, V);
      [["herbe", 440], ["vache", 566], ["lait", 700]].forEach(([t, x]) => fx(V, x, 568, t, "cl-n s-a", "middle"));
    },
    /* après l'accident, et les déchets */
    site(g) {
      const L = ["rejet", "vent", "herbe", "lait", "enfant"]; fx(g, 40, 150, "après un accident", "cl-n s-ink");
      this.cis = E("g", {}, g);
      L.forEach((t, i) => { const x = 110 + i * 195; boite(g, x, 225, 148, 84, t, 12); if (i) fleche(g, x - 121, 225, x - 78, 225, "ink", 6); });
      fx(g, 40, 370, "un site de déchets", "cl-n s-ink"); E("rect", { x: 40, y: 400, width: 920, height: 160, class: "cell" }, g); sol(g, 400, 40, 960); E("rect", { x: 40, y: 560, width: 920, height: 90, class: "cl-eau" }, g); fx(g, 70, 616, "nappe d’eau", "cl-n s-ink"); fx(g, 940, 540, "sous-sol", "cl-p s-dim", "end");
      [420, 490, 560].forEach((x) => { E("rect", { x: x - 24, y: 432, width: 48, height: 70, rx: 6, class: "s-bg k-ink", "stroke-width": 5 }, g); }); [440, 530].forEach((x) => fleche(g, x, 512, x, 584, "ink", 6));
      const croix = (x, y) => E("path", { d: `M${x - 26} ${y - 26} L${x + 26} ${y + 26} M${x + 26} ${y - 26} L${x - 26} ${y + 26}`, class: "k-a", "stroke-width": 11, "stroke-linecap": "round" }, this.cis); this.cis.parentNode && this.cis.parentNode.appendChild(this.cis); croix(793, 225); croix(440, 536); croix(530, 536);
    },
  };

  scene("chaine", {
    p: { lieu: "riziere", r: 0, n: 0, ti: "", su: "" },
    build(g) { this.T = titre(g); this.G = {}; for (const k in LIEUX) { this.G[k] = E("g", {}, g); LIEUX[k].call(this, this.G[k]); } },
    render() {
      const p = this.p, r = clamp(p.r, 0, 1);
      this.T.set(p.ti, p.su);
      for (const k in this.G) show(this.G[k], p.lieu === k ? 1 : 0);
      [this.bul, this.v[0], this.v[1], this.ox, this.cr, this.lait, this.cis].forEach((x) => show(x, r)); show(this.cq, 1 - r * 2);
      show(this.jo, 1 - r * 2); show(this.jv, r * 2 - 1);
      this.o3.forEach((x, i) => show(x.gg, i > 13 ? 1 : 1 - clamp(r * (14 + 1) - i, 0, 1)));
      this.bo.forEach((b, i) => show(b, i ? clamp(p.n - i + 1, 0, 1) : 1)); this.ba.forEach((b, i) => show(b, clamp(p.n - i, 0, 1)));
    },
  });
}
