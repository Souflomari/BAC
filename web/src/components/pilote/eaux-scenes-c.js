/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Des tonnes de poissons morts », troisième partie :
 *   · `barres` : les barres d'un document (jeux `dco`, `puits`, `reactifs`), une ligne de seuil, un encadré à la réponse (`hl`) ;
 *   · `courbe` : le degré d'eutrophisation du barrage Sahla (`sahla`), les cochenilles (`cochenilles`) ;
 *   · `chaine` : les maillons d'une chaîne alimentaire et ce qu'on y mesure (`v` : la valeur de l'oiseau, `acc` : ce qui reste dans les corps) ;
 *   · `bac` : une copie dont les parts se remplissent (`copie`, `n`), un mot à définir (`mot`), quatre causes et leurs mesures (`relier`, `n`) ;
 *   · `end` : les quatre phrases du bilan.
 */
import { PUITS, SEUIL_NO3, MKANSA, BOUFEKRANE, SAHLA, COCHENILLES, CLEAR, surLigne, clamp, fr } from "./eaux-outils.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesC(ctx, O, { FIN, COPIE, PAIRES }) {
  const { E, scene } = ctx;
  const { fx, setFx, titre, show, fleche, graine, coupe } = O;

  /* ============================== barres ============================== */
  const X0 = 110, X1 = 960, Y0 = 600, Y1 = 170;
  const axe = (g, max, G, unite) => { const Y = (v) => Y0 - ((Y0 - Y1) * v) / max;
    G.forEach((v) => { E("line", { x1: X0, y1: Y(v), x2: X1, y2: Y(v), class: v ? "k-line" : "k-ink", "stroke-width": v ? 2 : 4 }, g); fx(g, X0 - 14, Y(v) + 10, String(v), "ea-p s-ink", "end"); });
    E("line", { x1: X0, y1: Y0, x2: X0, y2: Y1 - 12, class: "k-ink", "stroke-width": 4 }, g); fx(g, 30, Y1 - 36, unite, "ea-p s-ink", "start"); return Y; };
  scene("barres", {
    p: { jeu: "dco", hl: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {};
      const D = (this.G.dco = E("g", {}, g)), YD = axe(D, 1000, [0, 250, 500, 750, 1000], "mg/L");
      [["DBO₅", BOUFEKRANE.S2.dbo], ["DCO", BOUFEKRANE.S2.dco]].forEach(([n, v], i) => { const x = 330 + i * 380; E("rect", { x: x - 80, y: YD(v), width: 160, height: Y0 - YD(v), class: "ea-barre", "stroke-width": 4 }, D); fx(D, x, YD(v) - 16, fr(v), "ea-g s-ink", "middle"); fx(D, x, Y0 + 44, n, "ea-n s-ink", "middle"); });
      const P = (this.G.puits = E("g", {}, g)), YP = axe(P, 150, [0, 50, 100, 150], "nitrates (mg/L)");
      this.hp = PUITS.map(([n, v], i) => { const x = 185 + i * 140, a = { x: x - 42, y: YP(v), width: 84, height: Y0 - YP(v) }; E("rect", { ...a, class: "ea-barre", "stroke-width": 4 }, P); const h = E("rect", { ...a, class: "ea-hl" }, P); fx(P, x, Y0 + 44, n, "ea-n s-ink", "middle"); return v > SEUIL_NO3 ? h : (h.remove && h.remove(), null); });
      E("line", { x1: X0, y1: YP(SEUIL_NO3), x2: X1, y2: YP(SEUIL_NO3), class: "k-ink", "stroke-width": 5, "stroke-dasharray": "16 10" }, P);
      fx(P, 500, 690, "en pointillé : le seuil tolérable", "ea-p s-dim", "middle");
      const M = (this.G.reactifs = E("g", {}, g)), YM = axe(M, 150, [0, 50, 100, 150], "mg/L");
      MKANSA.forEach(([n, a, b], i) => { const x = 250 + i * 280; [[a, -52, "ea-barre"], [b, 52, "ea-plein"]].forEach(([v, dx, c]) => { E("rect", { x: x + dx - 44, y: YM(v), width: 88, height: Y0 - YM(v), class: c, "stroke-width": 4 }, M); fx(M, x + dx, YM(v) - 14, fr(v), "ea-n s-ink", "middle"); }); fx(M, x, Y0 + 42, n, "ea-p s-ink", "middle"); });
      E("rect", { x: 70, y: 668, width: 28, height: 28, class: "ea-barre", "stroke-width": 4 }, M); fx(M, 112, 692, "huileries à l’arrêt", "ea-p s-ink"); E("rect", { x: 500, y: 668, width: 28, height: 28, class: "ea-plein", "stroke-width": 4 }, M); fx(M, 542, 692, "huileries en activité", "ea-p s-ink");
    },
    render() { const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0); this.hp.forEach((h) => h && show(h, p.hl)); },
  });

  /* ============================== courbe ============================== */
  scene("courbe", {
    p: { jeu: "sahla", ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {};
      const S = (this.G.sahla = E("g", {}, g)), XS = (m) => X0 + ((X1 - X0) * m) / 24;
      [0, 2].forEach((i) => E("rect", { x: XS(SAHLA.bornes[i]), y: Y1, width: XS(SAHLA.bornes[i + 1]) - XS(SAHLA.bornes[i]), height: Y0 - Y1, class: "ea-bande" }, S));
      const YS = axe(S, 6, [0, 2, 4, 6], "degré d’eutrophisation (UA)");
      SAHLA.bornes.slice(1, 4).forEach((m) => E("line", { x1: XS(m), y1: Y1, x2: XS(m), y2: Y0, class: "k-dim", "stroke-width": 3, "stroke-dasharray": "8 8" }, S));
      [1, 2, 3, 4].forEach((n) => fx(S, XS((SAHLA.bornes[n - 1] + SAHLA.bornes[n]) / 2), Y0 + 44, `période ${n}`, "ea-n s-ink", "middle"));
      E("polyline", { points: this.lisse(SAHLA.pts).map(([m, v]) => `${f1(XS(m))},${f1(YS(v))}`).join(" "), class: "k-ink nofill", "stroke-width": 7, "stroke-linejoin": "round" }, S);
      E("rect", { x: 170, y: 668, width: 34, height: 28, class: "ea-bande k-dim", "stroke-width": 3 }, S); fx(S, 218, 692, "mois où les huileries rejettent", "ea-p s-ink");
      const C = (this.G.cochenilles = E("g", {}, g)), XC = (a) => X0 + ((X1 - X0) * (a - 1964.5)) / 5, YC = axe(C, 1500, [0, 500, 1000, 1500], "cochenilles par arbre");
      E("line", { x1: XC(COCHENILLES.coupe), y1: Y1, x2: XC(COCHENILLES.coupe), y2: Y0, class: "k-dim", "stroke-width": 3, "stroke-dasharray": "8 8" }, C);
      fx(C, XC(1965.33), Y0 + 44, "période 1", "ea-n s-ink", "middle"); fx(C, XC(1967.85), Y0 + 44, "période 2", "ea-n s-ink", "middle");
      [["ddt", "k-ink"], ["lutte", "k-b"]].forEach(([k, c]) => E("polyline", { points: COCHENILLES[k].map(([a, v]) => `${f1(XC(a))},${f1(YC(v))}`).join(" "), class: `${c} nofill`, "stroke-width": 6.5, "stroke-linejoin": "round", ...(k === "ddt" ? { "stroke-dasharray": "16 9" } : {}) }, C));
      E("line", { x1: 130, y1: 682, x2: 200, y2: 682, class: "k-ink", "stroke-width": 7, "stroke-dasharray": "16 9" }, C); fx(C, 214, 692, "avec le DDT", "ea-p s-ink"); E("line", { x1: 500, y1: 682, x2: 570, y2: 682, class: "k-b", "stroke-width": 7 }, C); fx(C, 584, 692, "avec leur prédateur", "ea-p s-ink");
    },
    /** une courbe douce qui passe par les points relevés, sans jamais descendre sous zéro */
    lisse(P) { const R = []; for (let i = 0; i < P.length - 1; i++) { const [a, u] = P[i], [b, v] = P[i + 1]; for (let k = 0; k < 10; k++) { const t = k / 10, s = t * t * (3 - 2 * t); R.push([a + (b - a) * t, u + (v - u) * (0.5 * s + 0.5 * t)]); } } R.push(P[P.length - 1]); return R; },
    render() { const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0); },
  });

  /* ============================== chaine ============================== */
  scene("chaine", {
    p: { v: 0, acc: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g);
      const R = graine(19), M = [["plancton", 170], ["poisson", 500], ["grèbe", 830]];
      M.forEach(([n, x], i) => { E("rect", { x: x - 130, y: 170, width: 260, height: 260, rx: 16, class: "cell", "stroke-width": 4 }, g); fx(g, x, 480, n, "ea-n s-ink", "middle"); if (i) fleche(g, x - 192, 300, x - 138, 300, "ink", 7); });
      // le plancton : des grains ; le poisson ; l'oiseau, posé sur l'eau
      Array.from({ length: 16 }, (_, i) => E("circle", { cx: f1(75 + (i % 4) * 62 + R() * 14), cy: f1(210 + Math.floor(i / 4) * 56 + R() * 12), r: 9, class: "s-bg k-ink", "stroke-width": 4 }, g));
      E("path", { d: "M410 300 Q480 240 556 300 Q480 360 410 300 Z M416 300 L384 268 L384 332 Z", class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g); E("circle", { cx: 528, cy: 290, r: 5, class: "s-ink" }, g);
      E("path", { d: "M745 340 Q750 290 820 300 Q862 306 862 262 Q858 220 894 216 L932 232 L900 240 Q908 330 858 356 Q780 372 745 340 Z", class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g); E("circle", { cx: 893, cy: 229, r: 4.5, class: "s-ink" }, g);
      E("path", { d: "M725 372 q18 -12 36 0 t36 0 t36 0 t36 0 t36 0", class: "k-line nofill", "stroke-width": 5 }, g);
      fx(g, 170, 545, String(CLEAR.plancton), "ea-g s-ink", "middle"); fx(g, 500, 545, "?", "ea-g s-dim", "middle");
      this.q = fx(g, 830, 545, "?", "ea-g s-dim", "middle"); this.gr = fx(g, 830, 545, String(CLEAR.grebe), "ea-g s-a", "middle");
      this.un = fx(g, 830, 590, "dans la graisse", "ea-p s-dim", "middle");
      fx(g, 500, 650, "pesticide, en mg par kg", "ea-p s-dim", "middle");
      const place = [[[100, 246], [196, 356], [226, 236]], Array.from({ length: 9 }, (_, i) => [438 + (i % 5) * 22, 288 + Math.floor(i / 5) * 22]), Array.from({ length: 30 }, (_, i) => [768 + (i % 8) * 13, 312 + Math.floor(i / 8) * 12])];
      this.pts = place.map((P) => P.map(([x, y]) => E("circle", { cx: x, cy: y, r: 6, class: "s-a" }, g)));
    },
    render() { const p = this.p; this.T.set(p.ti, p.su); show(this.gr, p.v * 2 - 1); show(this.un, p.v * 2 - 1); show(this.q, 1 - p.v * 2); this.pts.forEach((P, i) => P.forEach((c, j) => show(c, clamp(clamp(p.acc * 3 - i, 0, 1) * (P.length + 1) * 1.2 - j, 0, 1)))); },
  });

  /* ============================== bac ============================== */
  scene("bac", {
    p: { jeu: "copie", n: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {};
      const C = (this.G.copie = E("g", {}, g)); E("rect", { x: 70, y: 120, width: 860, height: 560, class: "s-bg k-dim", "stroke-width": 4 }, C); E("line", { x1: 720, y1: 120, x2: 720, y2: 680, class: "k-a", "stroke-width": 3 }, C);
      this.cp = COPIE.map(([v, d, pt], i) => { const gg = E("g", {}, C), y = 190 + i * 128; fx(gg, 105, y, v, "ea-n s-ink"); fx(gg, 105, y + 42, d, "ea-p s-dim"); fx(gg, 825, y + 22, pt, "ea-g s-a", "middle"); return gg; });
      const W = (this.G.mot = E("g", {}, g)); E("rect", { x: 70, y: 200, width: 860, height: 300, class: "s-bg k-dim", "stroke-width": 4 }, W); fx(W, 110, 270, "Définir :", "ea-p s-dim"); fx(W, 500, 385, "eutrophisation", "ea-g s-ink", "middle");
      const L = (this.G.relier = E("g", {}, g));
      this.li = PAIRES.map((q, i) => { const y = 120 + i * 146, A = E("rect", { x: 30, y, width: 410, height: 126, rx: 10, class: "cell", "stroke-width": 4 }, L), on = E("rect", { x: 30, y, width: 410, height: 126, rx: 10, class: "k-a nofill", "stroke-width": 6 }, L);
        const ecr = (t, x, par) => { const M = coupe(t, 23); M.forEach((l, j) => fx(par, x, y + 63 + 11 + (j - (M.length - 1) / 2) * 37, l, "ea-p s-ink", "middle")); }; ecr(q.cause, 235, L);
        const d = E("g", {}, L); fleche(d, 448, y + 63, 552, y + 63, "ink", 6); E("rect", { x: 560, y, width: 410, height: 126, rx: 10, class: "s-bg k-ink", "stroke-width": 4 }, d); ecr(q.mesure, 765, d); return { on, d }; });
    },
    render() {
      const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0);
      this.cp.forEach((x, i) => show(x, clamp(p.n - i, 0, 1))); this.li.forEach((x, i) => { show(x.d, clamp(p.n - i, 0, 1)); show(x.on, Math.round(p.n) === i ? 1 : 0); });
    },
  });

  /* ============================== end ============================== */
  scene("end", {
    p: { n: 0 },
    build(g) {
      this.tt = fx(g, 80, 90, "Ce que tu as compris", "ea-ti s-ink", "start");
      this.items = FIN.map(([a, b], i) => { const gg = E("g", {}, g), y = 190 + i * 128; fx(gg, 80, y, String(i + 1), "ea-g s-ink"); fx(gg, 140, y - 4, a, "ea-n s-ink"); fx(gg, 140, y + 36, b, i === FIN.length - 1 ? "ea-p s-a" : "ea-p s-dim"); return gg; });
    },
    render() { show(this.tt, this.p.n * 2); this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); show(g, o); g.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
