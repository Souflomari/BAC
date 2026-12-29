/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Une Terre à −18 °C », troisième partie :
 *   · `barres` : les trois figures de 2022 normale (`trois`), deux sols de rizière (`sol`), l'électricité de 2017 rattrapage (`elec`) ;
 *   · `courbe` : le méthane de l'air (`ch4`), les mangeurs de méthane (`mangeurs`), le CO₂ émis et absorbé (`co2`), trois scénarios (`scen`),
 *     le sol gelé (`gel`), l'Arctique et ses bactéries (`arct`), trois prévisions (`proj`) ;
 *   · `table` : un tableau d'un sujet (`T`), dont des lignes s'encadrent à la réponse (`hr`, `hl`) ;
 *   · `bac` : une copie qui se remplit (`copie`, `n`), des paires (`relier`, `n`), une balance à remplir (`balance`, `av`, `da`, `ho`), une copie vide (`vide`) ;
 *   · `end` : les quatre phrases du bilan.
 * Aucun nombre tapé ici : tout sort de `climat-outils.js`.
 */
import { CH4, SOURCES_CH4, PART_GES, SOL_RIZ, MANGEURS, OCEAN, SCENARIOS, ARCTIQUE, PERGELISOL, ELEC, TABLES, lisse, clamp, fr } from "./climat-outils.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesC(ctx, O, { FIN, COPIE, PAIRES, CARTES }) {
  const { E, scene } = ctx;
  const { fx, setFx, titre, show, fleche, coupe, bloc } = O;
  const NBSP = "\u00a0";

  /** un repère : graduations, unité ; rend les deux échelles */
  function repere(g, { x0 = 120, x1 = 955, y0 = 600, y1 = 170, gx, gy, u, tx = (v) => String(v), ty = (v) => fr(v), dec = 0 }) {
    const X = (v) => x0 + ((x1 - x0) * (v - gx[0])) / (gx[gx.length - 1] - gx[0]), Y = (v) => y0 - ((y0 - y1) * (v - gy[0])) / (gy[gy.length - 1] - gy[0]);
    gy.forEach((v, i) => { E("line", { x1: x0, y1: Y(v), x2: x1, y2: Y(v), class: i ? "k-line" : "k-ink", "stroke-width": i ? 2 : 4 }, g); fx(g, x0 - 12, Y(v) + 10, ty(v), "cl-p s-ink", "end"); });
    E("line", { x1: x0, y1: y0, x2: x0, y2: y1 - 12, class: "k-ink", "stroke-width": 4 }, g);
    gx.forEach((v, i) => { E("line", { x1: X(v), y1: y0, x2: X(v), y2: y0 + 10, class: "k-ink", "stroke-width": 4 }, g); fx(g, X(v), y0 + 42, tx(v), "cl-p s-ink", i === gx.length - 1 && dec ? "end" : "middle"); });
    fx(g, x0 - 90 < 20 ? 24 : x0 - 90, y1 - 32, u, "cl-p s-ink");
    return { X, Y };
  }
  const ligne = (g, P, { X, Y }, cls = "k-ink", w = 7, tirets) => E("polyline", { points: P.map(([a, b]) => `${f1(X(a))},${f1(Y(b))}`).join(" "), class: `${cls} nofill`, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round", ...(tirets ? { "stroke-dasharray": tirets } : {}) }, g);

  /* ============================== barres ============================== */
  scene("barres", {
    p: { jeu: "trois", hl: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {};
      // trois petites figures
      const T = (this.G.trois = E("g", {}, g));
      fx(T, 40, 146, "a. méthane de l’air (UA)", "cl-n s-ink"); const R = repere(T, { x0: 112, x1: 440, y0: 610, y1: 200, gx: [1600, 1800, 2000], gy: [600, 1100, 1600], u: "" }); ligne(T, lisse(CH4), R, "k-ink", 6);
      const barres = (L, y, t) => { fx(T, 505, y, t, "cl-n s-ink"); L.forEach(([n, v], i) => { const yy = y + 20 + i * 46; fx(T, 716, yy + 30, n, "cl-p s-ink", "end"); E("rect", { x: 728, y: yy + 6, width: v * 3, height: 30, class: "cl-barre", "stroke-width": 3 }, T); fx(T, 738 + v * 3, yy + 32, `${v} %`, "cl-n s-ink"); }); };
      barres(SOURCES_CH4, 146, "b. d’où vient le méthane"); barres(PART_GES, 440, "c. part au réchauffement");
      // deux sols
      const S = (this.G.sol = E("g", {}, g)), YS = repere(S, { gx: [0, 1], gy: [0, 200, 400, 600, 800], u: "méthane émis (μmol/m²)", tx: () => "" }).Y;
      SOL_RIZ.forEach(([n, v], i) => { const x = 330 + i * 400; E("rect", { x: x - 90, y: YS(v), width: 180, height: 600 - YS(v), class: "cl-barre", "stroke-width": 4 }, S); fx(S, x, YS(v) - 16, fr(v), "cl-g s-ink", "middle"); fx(S, x, 646, n, "cl-n s-ink", "middle"); });
      // l'électricité : la part, puis le CO₂
      const L = (this.G.elec = E("g", {}, g)); fx(L, 330, 150, "a. part (%)", "cl-n s-ink"); fx(L, 620, 150, "b. CO₂ (g/kWh)", "cl-n s-ink");
      ELEC.forEach(([n, a, b], i) => { const y = 180 + i * 84; bloc(L, 300, y + 28, n, 13, "cl-p s-ink", "end", 34); E("line", { x1: 318, y1: y - 10, x2: 318, y2: y + 66, class: "k-ink", "stroke-width": 4 }, L); E("rect", { x: 320, y: y + 4, width: a * 4.4, height: 46, class: "cl-barre", "stroke-width": 3 }, L); fx(L, 332 + a * 4.4, y + 38, String(a), "cl-n s-ink");
        E("line", { x1: 618, y1: y - 10, x2: 618, y2: y + 66, class: "k-ink", "stroke-width": 4 }, L); if (b == null) return void fx(L, 632, y + 38, "éolien 75, solaire 150", "cl-p s-ink"); E("rect", { x: 620, y: y + 4, width: f1(b * 0.235), height: 46, class: "cl-plein", "stroke-width": 3 }, L); fx(L, 632 + b * 0.235, y + 38, fr(b), "cl-n s-ink"); });
    },
    render() { const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0); },
  });

  /* ============================== courbe ============================== */
  scene("courbe", {
    p: { jeu: "ch4", r: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {};
      const G = (k) => (this.G[k] = E("g", {}, g));
      { const c = G("ch4"), R = repere(c, { gx: [1600, 1700, 1800, 1900, 2000], gy: [600, 800, 1000, 1200, 1400, 1600], u: "méthane dans l’air (UA)" }); ligne(c, lisse(CH4), R); }
      { const c = G("mangeurs"), R = repere(c, { gx: [0, 1, 2], gy: [0, 400, 800, 1200, 1600], u: "méthane émis (μmol/m²)", tx: (v) => (v ? `jour ${v}` : "départ"), dec: 1 });
        ligne(c, [[0, MANGEURS.avec[0]], [2, MANGEURS.avec[1]]], R); ligne(c, [[0, MANGEURS.sans[0]], [2, MANGEURS.sans[1]]], R, "k-ink", 7, "18 12");
        fx(c, 900, R.Y(MANGEURS.avec[1]) - 20, "courbe 1", "cl-n s-ink", "end"); fx(c, 600, R.Y(1130), "courbe 2", "cl-n s-ink", "end"); }
      { const c = G("co2"), R = repere(c, { gx: [1995, 2005, 2015], gy: [0, 10, 20, 30, 40, 50], u: "CO₂ (Gt par an)", dec: 1 });
        ligne(c, OCEAN.emis, R); ligne(c, OCEAN.absorbe, R, "k-ink", 7, "18 12"); fx(c, 600, R.Y(42), "émis", "cl-n s-ink", "end"); fx(c, 640, R.Y(10.5), "absorbé par l’océan", "cl-n s-ink", "middle");
        [[1995, 26, 14, "end"], [2015, 30, 6, "start"]].forEach(([a]) => { const e = OCEAN.emis.find((q) => q[0] === a)[1], b = OCEAN.absorbe.find((q) => q[0] === a)[1], x = R.X(a) + (a === 1995 ? 18 : -18), an = a === 1995 ? "start" : "end"; fx(c, x, R.Y(e) - (a === 1995 ? 32 : 16), String(e), "cl-g s-ink", an); fx(c, x, R.Y(b) - 16, String(b), "cl-g s-ink", an); }); }
      { const c = G("scen"), R = repere(c, { x1: 760, gx: [1900, 2000, 2100], gy: [-1, 0, 1, 2, 3, 4, 5], u: "variation de température (°C)" }); ligne(c, [[1900, -0.7], [2000, 0]], R);
        SCENARIOS.forEach(([n, v], i) => { ligne(c, lisse([[2000, 0], [2050, v * 0.46], [2100, v]]), R, "k-ink", 7, ["4 14", "18 12", null][i]); fx(c, 776, R.Y(v) + 2, `+${fr(v)}${NBSP}°C`, "cl-n s-ink"); fx(c, 776, R.Y(v) + 34, n, "cl-p s-dim"); }); }
      // le sol gelé : la température selon la profondeur, puis la surface dégelée
      { const c = G("gel"), X = (t) => 270 + t * 15.5; [["couche active", 170, 100], ["pergélisol", 270, 260], ["sol non gelé", 530, 90]].forEach(([n, y, h], i) => { E("rect", { x: 30, y, width: 450, height: h, class: i === 1 ? "cl-bande" : "cell" }, c); fx(c, 42, y + h - 16, i ? n : "active", "cl-p s-ink"); if (!i) fx(c, 42, y + h - 46, "couche", "cl-p s-ink"); });
        E("line", { x1: X(0), y1: 170, x2: X(0), y2: 620, class: "k-dim", "stroke-width": 3, "stroke-dasharray": "6 8" }, c); [-12, 0, 8].forEach((t) => fx(c, X(t), 156, fr(t), "cl-p s-ink", "middle"));
        E("path", { d: `M${X(-12)} 172 Q${X(-2.6)} 190 ${X(-2.2)} 270 Q${X(-1.6)} 420 ${X(0)} 530`, class: "k-ink nofill", "stroke-width": 6, "stroke-dasharray": "16 10" }, c); E("path", { d: `M${X(8)} 172 Q${X(0.4)} 196 ${X(-1)} 270 Q${X(-1.6)} 380 ${X(0)} 530 L${X(0.6)} 618`, class: "k-ink nofill", "stroke-width": 6 }, c);
        fx(c, 480, 120, "température (°C)", "cl-p s-ink", "end"); fx(c, 30, 120, "profondeur", "cl-p s-ink"); fleche(c, 36, 130, 36, 164, "ink", 4); E("line", { x1: 64, y1: 660, x2: 120, y2: 660, class: "k-ink", "stroke-width": 6, "stroke-dasharray": "16 10" }, c); fx(c, 132, 670, "hiver", "cl-p s-ink"); E("line", { x1: 270, y1: 660, x2: 326, y2: 660, class: "k-ink", "stroke-width": 6 }, c); fx(c, 338, 670, "été", "cl-p s-ink");
        [["2004", 200, 0.55], ["2016", 460, 1]].forEach(([a, y, k]) => { E("rect", { x: 560, y: y - 60, width: 400, height: 220, class: "cl-bande" }, c); E("path", { d: `M${760 - 130 * k} ${y + 50} q${30 * k} ${-100 * k} ${120 * k} ${-88 * k} q${130 * k} ${-14 * k} ${140 * k} ${76 * k} q${-20 * k} ${92 * k} ${-130 * k} ${76 * k} q${-110 * k} ${10 * k} ${-130 * k} ${-64 * k} Z`, class: "s-bg k-ink", "stroke-width": 5 }, c); fx(c, 580, y - 20, a, "cl-n s-ink"); }); fx(c, 760, 670, "en clair : sol dégelé", "cl-p s-ink", "middle"); }
      // l'Arctique, puis le schéma du document 4
      { const c = G("arct"), R = repere(c, { y0: 372, y1: 170, gx: [1940, 1960, 1980, 2000, 2020], gy: [0, 1, 2, 3], u: "variation de la température, Arctique (°C)" }); ligne(c, ARCTIQUE, R);
        E("rect", { x: 30, y: 450, width: 560, height: 240, class: "cell" }, c); E("rect", { x: 590, y: 450, width: 380, height: 240, class: "cl-eau" }, c); fx(c, 50, 672, "sol dégelé, sans dioxygène", "cl-p s-ink"); fx(c, 950, 672, "eau, avec dioxygène", "cl-p s-ink", "end"); [[364, "CH₄ vers l’air"], [746, "CO₂ vers l’air"]].forEach(([x, t]) => { fx(c, x, 484, t, "cl-n s-ink", "middle"); fleche(c, x, 546, x, 498, "ink", 5); });
        const b = (x, y, w, t, n) => { E("rect", { x: x - w / 2, y: y - 42, width: w, height: 84, rx: 8, class: "s-bg k-ink", "stroke-width": 4 }, c); bloc(c, x, y, t, n, "cl-p s-ink", "middle", 34); };
        b(132, 590, 180, "matière organique", 10); fleche(c, 226, 590, 258, 590, "ink", 5); b(364, 590, 206, "bactérie méthanogène", 12); fleche(c, 470, 590, 504, 590, "ink", 5); fx(c, 546, 600, "CH₄", "cl-n s-ink", "middle"); fleche(c, 590, 590, 622, 590, "ink", 5); b(746, 590, 240, "bactérie méthanotrophe", 13); }
      // trois prévisions
      { const c = G("proj"); [["sol", "a."], ["co2", "b."], ["ch4", "c."]].forEach(([k, l], i) => { const D = PERGELISOL[k], y0 = 262 + i * 196, y1 = y0 - 118, x0 = 470, x1 = 830, X = (v) => x0 + ((x1 - x0) * (v - 2020)) / 80, Y = (v) => y0 - ((y0 - y1) * v) / D.max;
          fx(c, 40, y0 - 78, `${l} ${D.nom}`, "cl-n s-ink"); fx(c, 40, y0 - 38, D.u, "cl-p s-dim"); E("line", { x1: x0, y1: y0, x2: x1 + 10, y2: y0, class: "k-ink", "stroke-width": 4 }, c); E("line", { x1: x0, y1: y0, x2: x0, y2: y1 - 6, class: "k-ink", "stroke-width": 4 }, c); ligne(c, lisse(D.pts), { X, Y });
          const n = (j) => fr(D.pts[j][1], 3); fx(c, x0 - 14, Y(D.pts[0][1]) + 10, n(0), "cl-n s-ink", "end"); fx(c, x1 + 18, Y(D.pts[4][1]) + 10, n(4), "cl-n s-ink"); if (i === 2) { fx(c, x0, y0 + 40, "2020", "cl-p s-ink", "middle"); fx(c, x1, y0 + 40, "2100", "cl-p s-ink", "middle"); } }); }
    },
    render() { const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0); },
  });

  /* ============================== table ============================== */
  const NC = 4, NR = 8, NL = 3;
  scene("table", {
    p: { T: "rizieres", hr: [], hl: 0, nu: 0 },
    build(g) {
      this.Tt = titre(g);
      this.L = Array.from({ length: NR + 1 }, () => { const gg = E("g", {}, g); return { gg, r: E("rect", { x: 30, width: 940, class: "cell" }, gg), h: E("rect", { x: 30, width: 940, class: "cl-hl" }, gg), cs: Array.from({ length: NC }, () => Array.from({ length: NL }, () => fx(gg, 0, 0, "", "cl-p s-ink", "middle"))) }; });
    },
    render() {
      const p = this.p, T = TABLES[p.T]; if (!T) return;
      this.Tt.set(p.nu ? "" : T.ti, p.nu ? "" : T.su);   // `nu` : le cadre serré de la réponse écrite couperait le titre en deux
      const nc = T.cols.length, n = T.rows.length + 1, H = Math.min(112, 590 / n), y0 = 108 + Math.max(0, (590 - H * n) / 2 - 30);
      const long = Math.max(...T.rows.map((r) => r.l.length)), wl = clamp(long * 16.5 + 36, 120, 330), w = (940 - wl) / (nc - 1);
      this.L.forEach((R, i) => {
        const r = i === 0 ? { l: T.cols[0], c: T.cols.slice(1), tete: 1 } : T.rows[i - 1];
        show(R.gg, r ? 1 : 0); if (!r) return;
        const y = y0 + i * H;
        [R.r, R.h].forEach((x) => { x.setAttribute("y", f1(y)); x.setAttribute("height", f1(H)); });
        show(R.h, !r.tete && p.hr.includes(i - 1) ? p.hl : 0); R.r.style.fill = r.tete ? "var(--st-rule)" : "";
        R.cs.forEach((c, j) => {
          const txt = j === 0 ? r.l : r.c[j - 1], larg = j === 0 ? wl : w, M = txt == null ? [] : coupe(txt, Math.max(8, Math.floor((larg - 20) / (r.tete ? 16.5 : 15.5)))), gauche = j === 0 || nc === 2;
          c.forEach((t, m) => {
            setFx(t, M[m] || ""); if (M[m] == null) return;
            t.setAttribute("text-anchor", gauche ? "start" : "middle"); t.setAttribute("x", f1(j === 0 ? 48 : gauche ? 48 + wl : 30 + wl + w * (j - 0.5)));
            t.setAttribute("y", f1(y + H / 2 + 11 + (m - (M.length - 1) / 2) * 34));
            t.style.fontWeight = r.tete || (j > 0 && nc > 2) ? "700" : "400";
          });
        });
      });
    },
  });

  /* ============================== bac ============================== */
  const BACS = [["av", "avantages", 175], ["da", "dangers", 500], ["ho", "ne répond pas", 825]];
  scene("bac", {
    p: { jeu: "copie", n: 0, av: 0, da: 0, ho: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {};
      const C = (this.G.copie = E("g", {}, g)); E("rect", { x: 70, y: 110, width: 860, height: 590, class: "s-bg k-dim", "stroke-width": 4 }, C); E("line", { x1: 730, y1: 110, x2: 730, y2: 700, class: "k-a", "stroke-width": 3 }, C);
      this.cp = COPIE.map(([v, d, pt], i) => { const gg = E("g", {}, C), y = 162 + i * 112; fx(gg, 100, y, v, "cl-n s-ink"); fx(gg, 100, y + 40, d, "cl-p s-dim"); fx(gg, 830, y + 24, pt, "cl-g s-a", "middle"); return gg; });
      const L = (this.G.relier = E("g", {}, g));
      this.li = PAIRES.map((q, i) => { const y = 140 + i * 186, A = { x: 30, y, width: 400, height: 150, rx: 10 }; E("rect", { ...A, class: "cell", "stroke-width": 4 }, L); const on = E("rect", { ...A, class: "k-a nofill", "stroke-width": 6 }, L);
        bloc(L, 230, y + 75, q.cause, 21); const d = E("g", {}, L); fleche(d, 440, y + 75, 552, y + 75, "ink", 6); E("rect", { x: 562, y, width: 408, height: 150, rx: 10, class: "s-bg k-ink", "stroke-width": 4 }, d); bloc(d, 766, y + 75, q.mesure, 22); return { on, d }; });
      const B = (this.G.balance = E("g", {}, g)); this.ca = {};
      BACS.forEach(([k, t, x]) => { E("rect", { x: x - 155, y: 130, width: 310, height: 540, rx: 12, class: "cell", "stroke-width": 4 }, B); fx(B, x, 178, t, "cl-n s-ink", "middle"); E("line", { x1: x - 135, y1: 200, x2: x + 135, y2: 200, class: "k-ink", "stroke-width": 3 }, B);
        this.ca[k] = CARTES.filter((c) => c.bac === k).map((c, i) => { const gg = E("g", {}, B); bloc(gg, x, 272 + i * 146, c.court, 18); return gg; }); });
      const V = (this.G.vide = E("g", {}, g)); E("rect", { x: 170, y: 130, width: 660, height: 520, class: "s-bg k-dim", "stroke-width": 4 }, V); E("line", { x1: 700, y1: 130, x2: 700, y2: 650, class: "k-a", "stroke-width": 3 }, V); fx(V, 200, 200, "II.", "cl-g s-ink"); fx(V, 765, 200, "1", "cl-g s-a", "middle"); [["1.", 290], ["2.", 470]].forEach(([t, y]) => { fx(V, 200, y, t, "cl-g s-ink"); [0, 56, 112].forEach((d) => E("line", { x1: 260, y1: y + 8 + d, x2: 670, y2: y + 8 + d, class: "k-line", "stroke-width": 3 }, V)); });
    },
    render() {
      const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0);
      this.cp.forEach((x, i) => show(x, clamp(p.n - i, 0, 1))); this.li.forEach((x, i) => { show(x.d, clamp(p.n - i, 0, 1)); show(x.on, Math.round(p.n) === i ? 1 : 0); });
      for (const k in this.ca) this.ca[k].forEach((x, i) => show(x, clamp(p[k] - i, 0, 1)));
    },
  });

  /* ============================== end ============================== */
  scene("end", {
    p: { n: 0 },
    build(g) {
      this.tt = fx(g, 80, 90, "Ce que tu as compris", "cl-ti s-ink", "start");
      this.items = FIN.map(([a, b], i) => { const gg = E("g", {}, g), y = 190 + i * 128; fx(gg, 80, y, String(i + 1), "cl-g s-ink"); fx(gg, 140, y - 4, a, "cl-n s-ink"); fx(gg, 140, y + 36, b, i === FIN.length - 1 ? "cl-p s-a" : "cl-p s-dim"); return gg; });
    },
    render() { show(this.tt, this.p.n * 2); this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); show(g, o); g.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
