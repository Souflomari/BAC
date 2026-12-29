/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La molécule jamais vue », troisième partie :
 *   · `schema` : `mitose` (`r` : toute la descendance), `coop` (la coopération, `n` cadres posés), `chaine` (`k` : quelle chaîne ; `n` cadres posés) ;
 *   · `courbe` : `il` (2022 rattrapage), `deux` (2017 rattrapage ; `r` : la seconde figure), `aslo` (2024 normale), `poumons` (2016 normale) ;
 *   · `end` : le bilan.
 * Copiées d'`immunite-soi`, jeux nouveaux.
 */
import { INTERLEUKINES, DEUXFOIS, ASLO, POUMONS, CHAINE, clamp } from "./immunite-reponse-outils.js";
import { dessins } from "./immunite-reponse-scenes-a.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesC(ctx, O, { FIN }) {
  const { E, scene } = ctx;
  const { fx, titre, show, fleche, coupe } = O;
  const { disque } = dessins(E);

  /* ============================== schema ============================== */
  const bloc = (g, x, y, w, h, t, cls = "im-p s-ink", bord = "k-ink") => { E("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 10, class: `s-bg ${bord}`, "stroke-width": 4 }, g); const L = coupe(t.replace(/ :/g, "\u202f:"), Math.floor((w - 20) / 16.5)); L.forEach((l, i) => fx(g, x, y + 10 + (i - (L.length - 1) / 2) * 34, l, cls, "middle")); };
  const vide = (g, x, y, w, h) => E("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 10, class: "nofill k-dim", "stroke-width": 3, "stroke-dasharray": "10 8" }, g);
  scene("schema", {
    p: { jeu: "mitose", k: "bac22-chaine", n: 0, r: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      let G = J("mitose"); const Y = [175, 325, 475, 625];
      disque(G, 540, Y[0], 42, { w: 4 }); [365, 715].forEach((x) => { disque(G, x, Y[1], 42, { w: 4 }); fleche(G, 540, Y[0] + 46, x, Y[1] - 46, "dim", 4); });
      this.mt = E("g", {}, G); [[277, 365], [453, 365], [627, 715], [803, 715]].forEach(([x, p]) => { fleche(this.mt, p, Y[1] + 46, x, Y[2] - 46, "dim", 4); disque(this.mt, x, Y[2], 42, { w: 4 }); [-44, 44].forEach((d) => { fleche(this.mt, x, Y[2] + 46, x + d, Y[3] - 44, "dim", 4); disque(this.mt, x + d, Y[3], 38, { w: 4 }); }); });
      this.mq = E("g", {}, G); [2, 3].forEach((i) => fx(this.mq, 540, Y[i] + 14, "?", "im-g s-dim", "middle")); ["départ", "1ʳᵉ division", "2ᵉ division", "3ᵉ division"].forEach((t, i) => fx(G, 20, Y[i] + 10, t, "im-p s-ink", "start"));
      /* la coopération : un tronc, puis deux branches. Large et basse : la figure est petite au téléphone à cette étape. `f` : d'où part la flèche, où elle arrive */
      G = J("coop"); this.cp = [
        [[250, 110, 450, 80, "un macrophage montre un peptide sur son CMH II"]], [[750, 110, 450, 80, "un LT4 le reconnaît, et s’active", [478, 110, 522, 110]]], [[500, 206, 950, 56, "le LT4 libère des interleukines", [750, 152, 750, 176]]],
        [[250, 302, 450, 80, "les LB activés se multiplient", [250, 236, 250, 260]], [750, 302, 450, 80, "les LT8 activés se multiplient", [750, 236, 750, 260]]], [[250, 396, 450, 52, "plasmocytes", [250, 344, 250, 368]], [750, 396, 450, 52, "LTc", [750, 344, 750, 368]]],
      ].map((L) => { const gg = E("g", {}, G); L.forEach(([x, y, w, h, t, f]) => { vide(G, x, y, w, h); bloc(gg, x, y, w, h, t); if (f) fleche(gg, ...f, "ink", 5); }); G.appendChild(gg); return gg; });
      /* les chaînes à construire, sur trois rangées : 1 → 2, puis 3 dessous, 4 à sa gauche, 5 dessous, 6 à droite ; la dernière flèche de 2024 remonte */
      G = J("chaine"); this.ch = {};
      for (const k in CHAINE) { const K = E("g", {}, G), sy = k === "seul24-schema", w = sy ? 400 : 440, xa = 30 + w / 2, xb = xa + w + 60, P = [[xa, 0], [xb, 0], [xb, 1], [xa, 1], [xa, 2], [xb, 2]].map(([x, i]) => [x, 112 + i * 122]);
        this.ch[k] = { K, L: CHAINE[k].map((t, i) => { const [x, y] = P[i], gg = E("g", {}, K); vide(K, x, y, w, 84); bloc(gg, x, y, w, 84, t); if (i) { const [a, b] = P[i - 1], s = Math.sign(x - a); if (s) fleche(gg, a + (s * w) / 2 + s * 4, b, x - (s * w) / 2 - s * 4, y, "ink", 5); else fleche(gg, a, b + 44, x, y - 45, "ink", 5); } K.appendChild(gg); return gg; }) };
        if (sy) { const gg = E("g", {}, K), a = P[5][1], b = P[1][1], x = xb + w / 2; E("path", { d: `M${x + 4} ${a} L${x + 32} ${a} L${x + 32} ${b}`, class: "k-a nofill", "stroke-width": 6 }, gg); fleche(gg, x + 32, b, x + 5, b, "a", 5); const t = fx(gg, 0, 0, "neutralisation", "im-n s-a", "middle"); t.setAttribute("transform", `translate(${x + 68} ${(a + b) / 2}) rotate(-90)`); this.ch[k].L.push(gg); } }
    },
    render() {
      const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0); show(this.mt, p.r * 2 - 1); show(this.mq, 1 - p.r * 2);
      this.cp.forEach((x, i) => show(x, clamp(p.n - i, 0, 1))); for (const k in this.ch) { show(this.ch[k].K, k === p.k ? 1 : 0); this.ch[k].L.forEach((x, i) => show(x, clamp(p.n - i, 0, 1))); }
    },
  });

  /* ============================== courbe ============================== */
  scene("courbe", {
    p: { jeu: "il", r: 0, nu: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      const lig = (G, a, b, c, d, cls = "k-ink", w = 4, dash) => E("line", { x1: f1(a), y1: f1(b), x2: f1(c), y2: f1(d), class: cls, "stroke-width": w, ...(dash ? { "stroke-dasharray": dash } : {}) }, G);
      const trait = (G, P, X, Y, cls, dash, w = 7) => E("polyline", { points: P.map(([a, v]) => `${f1(X(a))},${f1(Y(v))}`).join(" "), class: `${cls} nofill`, "stroke-width": w, "stroke-linejoin": "round", ...(dash ? { "stroke-dasharray": dash } : {}) }, G);
      const cle = (G, x, y, t, cls, dash) => { lig(G, x, y - 10, x + 62, y - 10, cls, 7, dash); fx(G, x + 74, y, t, "im-p s-ink", "start"); };
      /* interleukines : une graduation par puissance de 10 */
      let G = J("il"), X0 = 130, X1 = 950, Y0 = 560, Y1 = 180, X = (i) => X0 + 40 + i * 180, Y = (v) => Y0 - ((Y0 - Y1) * v) / 1050;
      [0, 250, 500, 750, 1000].forEach((v) => { lig(G, X0, Y(v), X1, Y(v), v ? "k-line" : "k-ink", v ? 3 : 4); fx(G, X0 - 12, Y(v) + 10, String(v), "im-p s-ink", "end"); }); lig(G, X0, Y0, X0, Y1 - 20);
      ["0", "10", "10²", "10³", "10⁴"].forEach((t, i) => { lig(G, X(i), Y0, X(i), Y0 + 12); fx(G, X(i), Y0 + 52, t, "im-p s-ink", "middle"); }); fx(G, 40, 140, "plasmocytes, pour 10⁴ LB au départ", "im-p s-ink", "start"); fx(G, 540, Y0 + 104, "concentration en interleukines (UI/L)", "im-p s-ink", "middle");
      const P = INTERLEUKINES.map(([, v], i) => [i, v]); trait(G, P, X, Y, "k-a"); P.forEach(([a, v]) => E("circle", { cx: X(a), cy: f1(Y(v)), r: 11, class: "s-a" }, G));
      /* deux infections : deux cadres, l'un au-dessus de l'autre */
      G = J("deux"); this.p2 = E("g", {}, G);
      [["primaire", "première infection", 146, 330, G], ["secondaire", "seconde infection, même virus", 424, 608, this.p2]].forEach(([k, n, y1, y0, H]) => {
        const x = (j) => 100 + (j * 750) / 20, a = (v) => y0 - ((y0 - y1) * v) / 10, b = (v) => y0 - ((y0 - y1) * v) / 5000; [0, 2500, 5000].forEach((v) => { lig(H, 100, b(v), 850, b(v), v ? "k-line" : "k-ink", v ? 3 : 4); if (v) fx(H, 862, b(v) + 10, String(v), "im-p s-ink", "start"); }); [0, 5, 10].forEach((v) => fx(H, 88, a(v) + 10, String(v), "im-p s-ink", "end"));
        [2, 4, 6, 8, 12, 14, 16, 18].forEach((j) => lig(H, x(j), y0, x(j), y0 + 8)); [0, 5, 10, 15, 20].forEach((j) => { lig(H, x(j), y0, x(j), y1, "k-line", 2); fx(H, x(j), y0 + 38, j === 20 ? "20 jours" : String(j), "im-p s-ink", "middle"); }); fx(H, 475, y1 - 14, n, "im-n s-ink", "middle");
        const D = DEUXFOIS[k]; trait(H, D.virus, x, a, "k-a"); trait(H, D.ltc, x, b, "k-ink", "3 10", 8); trait(H, D.ac, x, b, "k-ink", "20 10", 5); });
      this.q2 = E("g", {}, G); vide(this.q2, 475, 516, 750, 184); fx(this.q2, 475, 490, "seconde infection", "im-n s-ink", "middle"); fx(this.q2, 475, 566, "?", "im-g s-dim", "middle");
      cle(G, 60, 92, "virus (0 à 10)", "k-a"); cle(G, 400, 92, "LTc", "k-ink", "3 10"); cle(G, 640, 92, "anticorps", "k-ink", "20 10");
      /* les streptocoques : cellules à gauche, anticorps à droite */
      G = J("aslo"); X0 = 120; X1 = 880; Y0 = 400; Y1 = 150; X = (j) => X0 + ((X1 - X0) * j) / 25; Y = (v) => Y0 - ((Y0 - Y1) * v) / 16000; const Z = (v) => Y0 - ((Y0 - Y1) * v) / 3200;
      [0, 5000, 10000, 15000].forEach((v) => { lig(G, X0, Y(v), X1, Y(v), v ? "k-line" : "k-ink", v ? 3 : 4); fx(G, X0 - 10, Y(v) + 10, v ? `${v / 1000}` : "0", "im-p s-ink", "end"); }); [0, 1000, 2000, 3000].forEach((v) => { lig(G, X1, Z(v), X1 + 10, Z(v)); fx(G, X1 + 16, Z(v) + 10, String(v), "im-p s-ink", "start"); }); lig(G, X0, Y0, X0, Y1 - 10); lig(G, X1, Y0, X1, Y1 - 10);
      [7, 14, 21].forEach((j) => { lig(G, X(j), Y0, X(j), Y1, "k-line", 2); fx(G, X(j), Y0 + 44, j === 21 ? "21 jours" : String(j), "im-p s-ink", "middle"); }); fx(G, 40, 112, "milliers de cellules/ml", "im-p s-ink", "start"); fx(G, 980, 112, "anticorps (UA)", "im-p s-ink", "end");
      trait(G, ASLO.lb, X, Y, "k-ink"); trait(G, ASLO.pl, X, Y, "k-ink", "18 10"); trait(G, ASLO.ac, X, Z, "k-a", null, 8); cle(G, 60, 500, "LB", "k-ink"); cle(G, 270, 500, "plasmocytes", "k-ink", "18 10"); cle(G, 610, 500, "anticorps ASLO", "k-a");
      /* le virus et les LTc des poumons */
      G = J("poumons"); X0 = 120; X1 = 890; Y0 = 390; Y1 = 150; X = (j) => X0 + 60 + ((j - 1) * 650) / 6; Y = (e) => Y0 - ((Y0 - Y1) * e) / 7.5; const W = (v) => Y0 - ((Y0 - Y1) * v) / 500;
      lig(G, X0, Y0, X1, Y0); lig(G, X0, Y0, X0, Y1 - 10); lig(G, X1, Y0, X1, Y1 - 10); POUMONS.ltc.forEach((v, i) => { E("rect", { x: f1(X(i + 1) - 34), y: f1(W(v)), width: 68, height: f1(Y0 - W(v)), class: "im-barre", "stroke-width": 4 }, G); fx(G, X(i + 1), Y0 + 44, String(i + 1), "im-p s-ink", "middle"); });
      /* le document commence à 10¹ : pas de « 0 » au bas de l’axe */ ["", "10²", "10⁴", "10⁶"].forEach((t, i) => { if (!t) return; lig(G, X0 - 10, Y(2 * i), X0, Y(2 * i)); fx(G, X0 - 16, Y(2 * i) + 10, t, "im-p s-ink", "end"); }); [100, 200, 300, 400, 500].forEach((v) => { lig(G, X1, W(v), X1 + 10, W(v)); fx(G, X1 + 16, W(v) + 10, String(v), "im-p s-ink", "start"); }); trait(G, POUMONS.virus, X, Y, "k-a"); fx(G, 40, 112, "virus dans le sang (UA)", "im-p s-a", "start"); fx(G, 980, 112, "LTc (×10³)", "im-p s-ink", "end"); fx(G, 500, 482, "jours après l’infection", "im-p s-ink", "middle");
    },
    render() { const p = this.p; this.T.set(p.nu ? "" : p.ti, p.nu ? "" : p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0); show(this.p2, p.r * 2 - 1); show(this.q2, 1 - p.r * 2); },
  });

  /* ============================== end ============================== */
  scene("end", {
    p: { n: 0 },
    build(g) { this.tt = fx(g, 70, 50, "Ce que tu as compris", "im-ti s-ink", "start"); this.items = FIN.map(([a, b], i) => { const gg = E("g", {}, g), y = 116 + i * 94; fx(gg, 70, y, String(i + 1), "im-g s-ink"); fx(gg, 130, y - 4, a, "im-n s-ink"); fx(gg, 130, y + 37, b, i === FIN.length - 1 ? "im-p s-a" : "im-p s-dim"); return gg; }); },
    render() { show(this.tt, this.p.n * 2); this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); show(g, o); g.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
