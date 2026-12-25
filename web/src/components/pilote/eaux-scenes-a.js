/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Des tonnes de poissons morts », première partie :
 *   · `flacons` : deux flacons fermés et leur dioxygène (jeu `sucre`, `t` de 0 à 1 pour cinq jours), l'eau bouillie en trois vignettes
 *     (`bouilli`), la DBO₅ (`dbo`, `v` : la différence) ; copiée des ballons de « Respiration et fermentation » ;
 *   · `riviere` : un tuyau, le courant, la matière organique qui diminue, puis la courbe du dioxygène (`o2`), le creux (`cr`), la limite (`lim`) ;
 *   · `table` : un tableau d'un sujet (`T`), dont des lignes s'encadrent à la réponse (`hr`, `hl`).
 * Avant la réponse, la courbe du dioxygène n'est pas dessinée. Aucun nombre tapé ici : tout sort de `eaux-outils.js`.
 */
import { RIV, mo, o2, creux, clamp, lerp, fr, fr1, TABLES } from "./eaux-outils.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesA(ctx, O) {
  const { E, scene } = ctx;
  const { fx, setFx, titre, show, fleche, graine, coupe } = O;

  /* ============================== flacons ============================== */
  const FL = "M-38 0 L-38 95 L-125 175 L-125 320 Q-125 345 -100 345 L100 345 Q125 345 125 320 L125 175 L38 95 L38 0";
  let nid = 0;
  /** un flacon fermé, en repère local (haut du col en 0,0) ; rend ses points de dioxygène et ses grains de sucre */
  function flacon(parent, cx, y, k, n, R, { bouchon = true, sucre = 0 } = {}) {
    const g = E("g", { transform: `translate(${cx} ${y}) scale(${k})` }, parent), id = `ea-fl${nid++}`;
    E("path", { d: FL }, E("clipPath", { id }, g));
    E("rect", { x: -130, y: 110, width: 260, height: 240, class: "ea-eau", "clip-path": `url(#${id})` }, g);
    const grains = Array.from({ length: sucre }, (_, i) => E("rect", { x: -78 + i * 32, y: 318 - (i % 2) * 9, width: 18, height: 18, class: "s-bg k-ink", "stroke-width": 2.5 }, g));
    const pts = Array.from({ length: n }, (_, i) => { const l = i % 6, c = Math.floor(i / 6); return E("circle", { cx: f1(-92 + l * 37 + (R() - 0.5) * 16), cy: f1(192 + c * 38 + (R() - 0.5) * 12), r: 9, class: "s-bg k-b", "stroke-width": 4 }, g); });
    E("path", { d: FL, class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, g);
    if (bouchon) E("rect", { x: -46, y: -26, width: 92, height: 44, rx: 6, class: "s-ink" }, g);
    return { g, pts, grains };
  }
  scene("flacons", {
    p: { jeu: "sucre", t: 0, v: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g);
      const S = (this.S = E("g", {}, g)), B = (this.B = E("g", {}, g)), D = (this.D = E("g", {}, g));
      // avec et sans sucre : le même départ, puis cinq jours
      const R = graine(11), N = 18; this.N = N;
      this.fs = [flacon(S, 270, 150, 1, N, R, { sucre: 5 }), flacon(S, 730, 150, 1, N, R)];
      fx(S, 270, 545, "avec sucre", "ea-n s-ink", "middle"); fx(S, 730, 545, "sans sucre", "ea-n s-ink", "middle");
      this.jour = fx(S, 500, 330, "", "ea-g s-ink", "middle");
      fx(S, 500, 625, "un rond : un peu de dioxygène dissous", "ea-p s-dim", "middle");
      // l'eau bouillie
      const Q = graine(23);
      [[175, "1", ["on fait bouillir", "l’eau"]], [500, "2", ["on refroidit,", "puis on aère"]], [825, "3", ["on ferme, avec", "du sucre"]]].forEach(([x, n, L], i) => {
        fx(B, x, 150, n, "ea-g s-ink", "middle");
        flacon(B, x, 215, 0.72, i === 0 ? 0 : 12, Q, { bouchon: i === 2, sucre: i === 2 ? 5 : 0 });
        L.forEach((l, j) => fx(B, x, 580 + j * 38, l, "ea-p s-ink", "middle"));
      });
      ["M150 508 q14 -22 0 -40", "M175 508 q14 -26 0 -46", "M200 508 q14 -22 0 -40"].forEach((d) => E("path", { d, class: "k-a nofill", "stroke-width": 5, "stroke-linecap": "round" }, B));
      [466, 500, 534].forEach((x) => fleche(B, x, 176, x, 232, "dim", 4));
      [350 - 12, 662].forEach((x) => fleche(B, x - 20, 390, x + 20, 390, "dim", 5));
      // la DBO₅ : le même flacon, au début et cinq jours plus tard
      const U = graine(5);
      flacon(D, 230, 150, 1, 18, U); flacon(D, 770, 150, 1, 6, U);
      fx(D, 230, 545, "au début", "ea-p s-ink", "middle"); fx(D, 770, 545, "après 5 jours", "ea-p s-ink", "middle");
      fx(D, 230, 598, "9 mg/L", "ea-g s-ink", "middle"); fx(D, 770, 598, "3 mg/L", "ea-g s-ink", "middle");
      fx(D, 500, 670, "dioxygène dissous", "ea-p s-dim", "middle");
      fleche(D, 385, 420, 615, 420, "dim", 5);
      this.dif = E("g", {}, D);
      fx(this.dif, 500, 330, "9 − 3 = 6", "ea-g s-a", "middle"); fx(this.dif, 500, 378, "consommés", "ea-p s-a", "middle");
    },
    render() {
      const p = this.p, t = clamp(p.t, 0, 1), N = this.N;
      this.T.set(p.ti, p.su);
      show(this.S, p.jeu === "sucre" ? 1 : 0); show(this.B, p.jeu === "bouilli" ? 1 : 0); show(this.D, p.jeu === "dbo" ? 1 : 0);
      [2, 15].forEach((fin, f) => { const k = lerp(N, fin, t); this.fs[f].pts.forEach((c, i) => show(c, clamp(k - ((i * 7) % N), 0, 1))); });
      this.fs[0].grains.forEach((r, i) => show(r, clamp(5 - 4.2 * t - i, 0, 1)));
      setFx(this.jour, `jour ${Math.round(5 * t)}`);
      show(this.dif, p.v);
    },
  });

  /* ============================== riviere ============================== */
  const X0 = 120, X1 = 950, Y0 = 620, Y1 = 350;
  const X = (x) => X0 + ((X1 - X0) * x) / RIV.xmax, Y = (v) => Y0 - ((Y0 - Y1) * v) / RIV.sat;
  scene("riviere", {
    p: { rejet: 24, o2: 0, cr: 0, lim: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g);
      E("rect", { x: 20, y: 170, width: 960, height: 96, class: "ea-eau" }, g);
      E("line", { x1: 20, y1: 170, x2: 980, y2: 170, class: "k-line", "stroke-width": 3 }, g); E("line", { x1: 20, y1: 266, x2: 980, y2: 266, class: "k-line", "stroke-width": 3 }, g);
      // la matière organique : des points de plus en plus rares vers l'aval
      const R = graine(41);
      this.mo = Array.from({ length: 190 }, () => { const km = R() * RIV.xmax, y = 182 + R() * 72, s = R(); return { km, s, c: E("circle", { cx: f1(X(km)), cy: f1(y), r: 5, class: "s-ink" }, g) }; });
      E("path", { d: `M${X0 - 24} 118 L${X0 - 24} 182 L${X0 + 14} 182 L${X0 + 14} 118 Z`, class: "s-bg k-ink", "stroke-width": 5 }, g);
      fx(g, X0 + 34, 150, "tuyau", "ea-p s-ink", "start");
      fx(g, 830, 150, "vers l’aval", "ea-p s-dim", "end"); fleche(g, 850, 140, 940, 140, "dim", 5);
      // les axes : ce que l'on mesure, pas encore la courbe
      [0, 3, 6, 9].forEach((v) => { E("line", { x1: X0, y1: Y(v), x2: X1, y2: Y(v), class: v ? "k-line" : "k-ink", "stroke-width": v ? 2 : 4 }, g); fx(g, X0 - 16, Y(v) + 10, String(v), "ea-p s-ink", "end"); });
      E("line", { x1: X0, y1: Y0, x2: X0, y2: Y1 - 10, class: "k-ink", "stroke-width": 4 }, g);
      [0, 50, 100, 150].forEach((x) => { E("line", { x1: X(x), y1: Y0, x2: X(x), y2: Y0 + 10, class: "k-ink", "stroke-width": 4 }, g); fx(g, X(x), Y0 + 42, String(x), "ea-p s-ink", "middle"); });
      fx(g, X1, Y0 + 42, "200 km", "ea-p s-ink", "end");
      fx(g, 40, Y1 - 28, "dioxygène dissous (mg/L)", "ea-p s-ink", "start");
      fx(g, 500, 706, "un point : un peu de matière organique", "ea-p s-dim", "middle");
      this.lg = E("g", {}, g);
      E("line", { x1: X0, y1: Y(RIV.limite), x2: X1, y2: Y(RIV.limite), class: "k-ink", "stroke-width": 3.5, "stroke-dasharray": "14 9" }, this.lg);
      fx(this.lg, X1, Y(RIV.limite) + 36, `limite : ${RIV.limite} mg/L`, "ea-p s-ink", "end");
      this.c = E("polyline", { class: "k-b nofill", "stroke-width": 7, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
      this.cr = E("g", {}, g);
      this.pt = E("circle", { r: 13, class: "s-a" }, this.cr); this.pl = fx(this.cr, 0, 0, "", "ea-n ea-halo s-a", "start");
    },
    render() {
      const p = this.p, L = clamp(p.rejet, 0, RIV.rejetMax), k = clamp(p.o2, 0, 1);
      this.T.set(p.ti, p.su);
      this.mo.forEach((m) => show(m.c, clamp((mo(L, m.km) / RIV.rejetMax - m.s) * 12 + 0.5, 0, 1) * (L > 0 ? 1 : 0)));
      const fin = RIV.xmax * k, N = 100, P = [];
      for (let i = 0; i <= N; i++) { const x = (fin * i) / N; P.push(`${f1(X(x))},${f1(Y(o2(L, x)))}`); }
      this.c.setAttribute("points", P.join(" ")); show(this.c, k > 0.004 ? 1 : 0);
      const c = creux(L);
      this.pt.setAttribute("cx", f1(X(c.x))); this.pt.setAttribute("cy", f1(Y(c.o2)));
      this.pl.setAttribute("x", f1(X(c.x) + 14)); this.pl.setAttribute("y", f1(Math.min(Y(c.o2) + 42, Y0 - 12)));
      setFx(this.pl, `au plus bas : ${fr1(c.o2)}`);
      show(this.cr, k * RIV.xmax >= c.x ? p.cr : 0); show(this.lg, p.lim);
    },
  });

  /* ============================== table ============================== */
  const NC = 5, NR = 6;
  scene("table", {
    p: { T: "stations", hr: [], hl: 0, nu: 0 },
    build(g) {
      this.Tt = titre(g);
      const ligne = () => { const gg = E("g", {}, g); return { gg, r: E("rect", { x: 30, width: 940, class: "cell" }, gg), h: E("rect", { x: 30, width: 940, class: "ea-hl" }, gg), cs: Array.from({ length: NC }, () => [fx(gg, 0, 0, "", "ea-p s-ink", "middle"), fx(gg, 0, 0, "", "ea-p s-ink", "middle")]) }; };
      this.L = Array.from({ length: NR + 1 }, ligne);
    },
    render() {
      const p = this.p, T = TABLES[p.T]; if (!T) return;
      this.Tt.set(p.nu ? "" : T.ti, p.nu ? "" : T.su);   // `nu` : le cadre serré de la réponse écrite couperait le titre en deux
      const nc = T.cols.length, n = T.rows.length + 1, H = Math.min(96, 590 / n), y0 = 108 + Math.max(0, (590 - H * n) / 2 - 30);
      const long = Math.max(...T.rows.map((r) => r.l.length)), wl = clamp(long * 16.5 + 36, 120, nc === 2 ? 400 : 370), w = (940 - wl) / (nc - 1);
      this.L.forEach((R, i) => {
        const r = i === 0 ? { l: T.cols[0], c: T.cols.slice(1), tete: 1 } : T.rows[i - 1];
        show(R.gg, r ? 1 : 0); if (!r) return;
        const y = y0 + i * H;
        [R.r, R.h].forEach((x) => { x.setAttribute("y", f1(y)); x.setAttribute("height", f1(H)); });
        show(R.h, !r.tete && p.hr.includes(i - 1) ? p.hl : 0);
        R.cs.forEach((c, j) => {
          const txt = j === 0 ? r.l : r.c[j - 1], larg = j === 0 ? wl : w;
          const M = txt == null ? [] : coupe(txt, Math.max(8, Math.floor((larg - 20) / 15.5)));
          c.forEach((t, m) => {
            setFx(t, M[m] || ""); if (M[m] == null) return;
            t.setAttribute("text-anchor", j === 0 ? "start" : "middle"); t.setAttribute("x", f1(j === 0 ? 48 : 30 + wl + w * (j - 0.5)));
            t.setAttribute("y", f1(y + H / 2 + 11 + (M.length > 1 ? (m - 0.5) * 34 : 0)));
            t.style.fontWeight = r.tete || r.fort || j > 0 ? "700" : "400";
          });
        });
      });
    },
  });
}
