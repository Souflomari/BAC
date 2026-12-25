/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le rein du jumeau », deuxième partie :
 *   · `table` : un tableau (`T`), dont des lignes s'encadrent à la réponse (`hr`, `hl`) ;
 *   · `flacons` : deux gouttes de sang (`abo`), le plasma d'un blessé et des globules (`don`, `t`), les tubes de Bordet (`tubes`, `r`) ;
 *   · `rencontre` : l'échiquier d'une famille (`fill`, `hl`), les chromosomes d'une mère et de son fils (`mere`, `r`).
 * Avant la réponse, rien de ce que la question demande n'est dessiné.
 */
import { TABLES, FAMILLE, enfants, communs, clamp, lerp } from "./immunite-soi-outils.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesB(ctx, O) {
  const { E, scene } = ctx;
  const { fx, setFx, titre, show, fleche, graine, coupe } = O;

  /* ============================== flacons ============================== */
  const goutte = (g, x, y) => { E("ellipse", { cx: x, cy: y, rx: 170, ry: 130, class: "cell" }, g); E("ellipse", { cx: x, cy: y, rx: 170, ry: 130, class: "k-ink nofill", "stroke-width": 5 }, g); };
  const globule = (g, x, y, r = 15) => { const gg = E("g", { transform: `translate(${f1(x)} ${f1(y)})` }, g); E("circle", { cx: 0, cy: 0, r, class: "im-glob k-ink", "stroke-width": 3 }, gg); return gg; };
  /** des places dispersées, puis des amas, dans une ellipse */
  const places = (n, x, y, s) => { const R = graine(s), L = []; for (let e = 0; L.length < n && e < 4000; e++) { const a = R() * 6.283, d = Math.sqrt(R()), u = x + Math.cos(a) * d * 140, v = y + Math.sin(a) * d * 100; if (L.every(([p, q]) => (p - u) ** 2 + (q - v) ** 2 > 36 ** 2)) L.push([u, v]); } return L; };
  const amas = (n, x, y) => { const C = [[-75, -30], [70, -45], [5, 55]]; return Array.from({ length: n }, (_, i) => { const [a, b] = C[i % 3], k = Math.floor(i / 3), an = k * 1.05, d = k === 0 ? 0 : 27; return [x + a + d * Math.cos(an), y + b + d * Math.sin(an)]; }); };
  const anti = (g, x, y, rot, cls = "k-a") => E("path", { d: "M0 26 L0 0 L-16 -20 M0 0 L16 -20", class: `${cls} nofill`, "stroke-width": 6, "stroke-linecap": "round", transform: `translate(${f1(x)} ${f1(y)}) rotate(${rot})` }, g);
  const tube = (g, x, L) => { E("path", { d: `M${x - 70} 170 L${x - 70} 430 Q${x - 70} 500 ${x} 500 Q${x + 70} 500 ${x + 70} 430 L${x + 70} 170`, class: "k-ink nofill", "stroke-width": 5 }, g); E("path", { d: `M${x - 67} 250 L${x - 67} 430 Q${x - 67} 497 ${x} 497 Q${x + 67} 497 ${x + 67} 430 L${x + 67} 250 Z`, class: "reg f-b" }, g); L.forEach((l, j) => fx(g, x, 548 + j * 38, l, "im-p s-ink", "middle")); };
  const bact = (g, x, mortes) => { [[-32, 290, 20], [26, 315, -30], [-22, 365, 70], [30, 390, 10], [-26, 430, -20], [14, 462, 40]].forEach(([a, y, r]) => E("rect", { x: x + a - 22, y: y - 9, width: 44, height: 18, rx: 9, class: mortes ? "nofill k-dim" : "s-a k-a", "stroke-width": 4, ...(mortes ? { "stroke-dasharray": "7 7" } : {}), transform: `rotate(${r} ${x + a} ${y})` }, g)); };
  scene("flacons", {
    p: { jeu: "abo", t: 0, r: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      let G = J("abo"); goutte(G, 260, 350); goutte(G, 740, 350);
      amas(18, 260, 350).forEach(([x, y]) => globule(G, x, y)); places(18, 740, 350, 5).forEach(([x, y]) => globule(G, x, y));
      fx(G, 260, 545, "avec anti-A", "im-n s-ink", "middle"); fx(G, 740, 545, "avec anti-B", "im-n s-ink", "middle"); fx(G, 500, 640, "un rond : un globule rouge", "im-p s-dim", "middle");
      G = J("don"); goutte(G, 260, 350); fx(G, 260, 545, "plasma du blessé, groupe O", "im-p s-ink", "middle");
      // à la réponse, chaque anti-A vient se poser contre un amas ; les anti-B ne bougent pas
      const R = graine(9), CIBLES = { 0: [185, 384, 0], 2: [330, 369, 0], 4: [265, 341, 180] };
      this.an = [[142, 292], [262, 262], [372, 268], [392, 362], [262, 440], [200, 446]].map(([x, y], i) => { const q = R() * 300, r = i === 5 ? 90 : q; return { a: [x, y, r], b: CIBLES[i] || [x, y, r], e: anti(G, x, y, r, i % 2 ? "k-ink" : "k-a") }; });
      const A = places(12, 760, 350, 21), B = amas(12, 260, 350); this.gl = A.map((a, i) => ({ a, b: B[i], e: globule(G, a[0], a[1]) }));
      fx(G, 760, 545, "globules, groupe A", "im-p s-ink", "middle");
      const Y1 = E("g", {}, G); anti(Y1, 120, 630, 0); fx(Y1, 150, 642, "anti-A", "im-p s-ink", "start"); anti(Y1, 330, 630, 0, "k-ink"); fx(Y1, 360, 642, "anti-B", "im-p s-ink", "start");
      G = J("tubes"); [[180, ["sérum", "d’animal", "immunisé"]], [500, ["le même,", "chauffé", "à 55 °C"]], [820, ["le chauffé", "+ un peu de", "sérum frais"]]].forEach(([x, L]) => tube(G, x, L));
      bact(G, 180, true); bact(G, 500, false); this.q = fx(G, 820, 385, "?", "im-g s-dim", "middle"); this.b3 = E("g", {}, G); bact(this.b3, 820, true);
      E("rect", { x: 210, y: 672, width: 44, height: 18, rx: 9, class: "s-a k-a", "stroke-width": 4 }, G); fx(G, 268, 692, "bactérie vivante", "im-p s-ink", "start"); E("rect", { x: 610, y: 672, width: 44, height: 18, rx: 9, class: "nofill k-dim", "stroke-width": 4, "stroke-dasharray": "7 7" }, G); fx(G, 668, 692, "bactérie détruite", "im-p s-ink", "start");
    },
    render() {
      const p = this.p, t = clamp(p.t, 0, 1), s = t * t * (3 - 2 * t); this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0);
      this.gl.forEach(({ a, b, e }) => e.setAttribute("transform", `translate(${f1(lerp(a[0], b[0], s))} ${f1(lerp(a[1], b[1], s))})`));
      this.an.forEach(({ a, b, e }) => e.setAttribute("transform", `translate(${f1(lerp(a[0], b[0], s))} ${f1(lerp(a[1], b[1], s))}) rotate(${f1(lerp(a[2], b[2], s))})`));
      show(this.q, 1 - p.r * 2); show(this.b3, p.r * 2 - 1);
    },
  });

  /* ============================== rencontre ============================== */
  const { pere, mere, malade } = FAMILLE, CASES = enfants(pere, mere);
  /** un chromosome 6 : une barre, son bloc du CMH, sa lettre */
  const chromo = (g, x, y, l, h = 120) => { E("rect", { x: x - 17, y, width: 34, height: h, rx: 17, class: "cell" }, g); E("rect", { x: x - 17, y, width: 34, height: h, rx: 17, class: "k-ink nofill", "stroke-width": 4 }, g); E("rect", { x: x - 17, y: y + h * 0.38, width: 34, height: h * 0.24, class: "s-ink" }, g); if (l) fx(g, x, y + h + 38, l, "im-n s-ink", "middle"); };
  scene("rencontre", {
    p: { jeu: "parents", fill: 0, hl: 0, r: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      let G = J("parents"); [["le père", 250, pere], ["la mère", 750, mere]].forEach(([n, x, L]) => { fx(G, x, 180, n, "im-n s-ink", "middle"); [...L].forEach((l, i) => chromo(G, x - 50 + i * 100, 230, l, 210)); });
      fx(G, 500, 590, "bande pleine : la région du CMH", "im-p s-dim", "middle");
      G = J("cases"); const X = [390, 770], Y = [290, 540], W = 360, H = 230;
      fx(G, 580, 128, "la mère transmet", "im-p s-dim", "middle"); fx(G, 24, 226, "le père", "im-p s-dim", "start"); fx(G, 24, 262, "transmet", "im-p s-dim", "start");
      [...mere].forEach((l, i) => fx(G, X[i], 168, l, "im-g s-ink", "middle")); [...pere].forEach((l, i) => fx(G, 150, Y[i] + (i ? 14 : 34), l, "im-g s-ink", "middle"));
      this.cs = CASES.map((c, i) => { const x = X[i % 2], y = Y[i >> 1] + 10, gg = E("g", {}, G); E("rect", { x: x - W / 2, y: y - H / 2 + 5, width: W, height: H - 10, class: "cell" }, G); const h = E("rect", { x: x - W / 2 + 3, y: y - H / 2 + 8, width: W - 6, height: H - 16, class: "im-hl" }, G); G.appendChild(gg);
        chromo(gg, x - 50, y - 82, c[0], 105); chromo(gg, x + 50, y - 82, c[1], 105); return { gg, h: communs(c, malade) === 2 ? h : (show(h, 0), null) }; });
      fx(G, 580, 700, `l’enfant malade a reçu ${malade[0]} et ${malade[1]}`, "im-p s-ink", "middle");
      G = J("mere"); [["la mère, donneuse", 250, "ab"], ["le fils, receveur", 750, "ac"]].forEach(([n, x, L]) => { fx(G, x, 180, n, "im-n s-ink", "middle"); [...L].forEach((l, i) => chromo(G, x - 50 + i * 100, 230, l, 210)); });
      fleche(G, 420, 335, 580, 335, "dim", 6); fx(G, 500, 310, "un rein", "im-p s-ink", "middle"); fx(G, 500, 590, "bande pleine : la région du CMH", "im-p s-dim", "middle");
      this.ab = E("g", {}, G); E("rect", { x: 262, y: 216, width: 76, height: 278, class: "k-a nofill", "stroke-width": 6 }, this.ab); fx(this.ab, 300, 535, "absent chez le fils", "im-p s-a", "middle");
    },
    render() {
      const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0);
      this.cs.forEach((c, i) => { show(c.gg, clamp(p.fill - i, 0, 1)); if (c.h) show(c.h, p.hl); }); show(this.ab, p.r);
    },
  });

  /* ============================== table ============================== */
  const NC = 5, NR = 6;
  scene("table", {
    p: { T: "greffes", hr: [], hl: 0, nu: 0 },
    build(g) {
      this.Tt = titre(g);
      const ligne = () => { const gg = E("g", {}, g); return { gg, r: E("rect", { x: 30, width: 940, class: "cell" }, gg), h: E("rect", { x: 30, width: 940, class: "im-hl" }, gg), cs: Array.from({ length: NC }, () => [fx(gg, 0, 0, "", "im-p s-ink", "middle"), fx(gg, 0, 0, "", "im-p s-ink", "middle")]) }; };
      this.L = Array.from({ length: NR + 1 }, ligne);
    },
    render() {
      const p = this.p, T = TABLES[p.T]; if (!T) return;
      this.Tt.set(p.nu ? "" : T.ti, p.nu ? "" : T.su);   // `nu` : le cadre serré de la réponse écrite couperait le titre en deux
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
          const txt = j === 0 ? r.l : r.c[j - 1], larg = j === 0 ? wl : w;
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
