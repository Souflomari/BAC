/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La seconde dose », deuxième partie :
 *   · `table` : un tableau (`T`) ; `res` : les cases cachées par « ? » ; `n` : les lignes déjà trouvées ;
 *   · `barres` : `lots` (2018 normale ; `r` : le lot B), `charge` (2019 normale) ;
 *   · `courbe` : `vih19` (`r` : les LT4 ; `ax` : leur axe), `allure` (`n` : les phases tracées), `tetanos`, `vih18`.
 * Copiées d'`immunite-reponse`, jeux nouveaux.
 */
import { TABLES, VIH19, VIH18, TETANOS, LOTS, CHARGE, uSem, uAn, clamp, fr } from "./immunite-aides-outils.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesB(ctx, O) {
  const { E, scene } = ctx;
  const { fx, setFx, titre, show, coupe } = O;

  /* ============================== table ============================== */
  const NC = 4, NR = 5;
  scene("table", {
    p: { T: "sang", res: 1, n: 0 },
    build(g) {
      this.Tt = titre(g);
      this.L = Array.from({ length: NR + 1 }, () => { const gg = E("g", {}, g); return { gg, r: E("rect", { x: 30, width: 940, class: "cell" }, gg), cs: Array.from({ length: NC }, () => [0, 1, 2].map(() => fx(gg, 0, 0, "", "im-p s-ink", "middle"))) }; });
    },
    render() {
      const p = this.p, T = TABLES[p.T]; if (!T) return; this.Tt.set(T.ti, T.su);
      const nc = T.cols.length, long = Math.max(...T.rows.map((r) => Math.min(r.l.length, 24)), Math.min(T.cols[0].length, 12)), wl = clamp(long * 17 + 36, 120, nc === 2 ? 470 : 340), w = (940 - wl) / (nc - 1), lig = (t, l) => coupe(t, Math.max(8, Math.floor((l - 24) / 16)));
      let y = T.su ? 108 : 78;
      this.L.forEach((R, i) => {
        const r = i === 0 ? { l: T.cols[0], c: T.cols.slice(1), tete: 1 } : T.rows[i - 1]; show(R.gg, r ? 1 : 0); if (!r) return;
        const vu = !r.cache || p.res >= 0.5 || p.n >= i - 0.5, tx = [r.l, ...r.c], C = tx.map((t, j) => lig(j && !vu && (T === TABLES.comparer || j === tx.length - 1) ? "?" : t, j ? w : wl)), H = 40 + 36 * Math.max(...C.map((x) => x.length));
        R.r.setAttribute("y", f1(y)); R.r.setAttribute("height", f1(H));
        R.cs.forEach((c, j) => { const M = C[j] || []; c.forEach((t, m) => { setFx(t, M[m] || ""); if (M[m] == null) return; t.setAttribute("text-anchor", j ? "middle" : "start"); t.setAttribute("x", f1(j ? 30 + wl + w * (j - 0.5) : 48)); t.setAttribute("y", f1(y + H / 2 + 11 + (m - (M.length - 1) / 2) * 36)); t.style.fontWeight = r.tete || j === tx.length - 1 ? "700" : "400"; }); });
        y += H;
      });
    },
  });

  /* ============================== barres ============================== */
  scene("barres", {
    p: { jeu: "lots", r: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      let G = J("lots"); const Y0 = 480, Y = (v) => Y0 - (v * 330) / 1000; [0, 250, 500, 750, 1000].forEach((v) => { E("line", { x1: 120, y1: Y(v), x2: 960, y2: Y(v), class: v ? "k-line" : "k-ink", "stroke-width": v ? 3 : 5 }, G); fx(G, 108, Y(v) + 10, String(v), "im-p s-ink", "end"); }); fx(G, 40, 112, "plasmocytes au plus haut (milliers)", "im-p s-ink", "start");
      this.lq = E("g", {}, G); this.lr = E("g", {}, G);
      [[330, LOTS.a2, G, ["lot A", "mouton, puis mouton"]], [750, LOTS.b2, this.lr, ["lot B", "mouton, puis lapin"]]].forEach(([x, v, H, L]) => { E("rect", { x: x - 85, y: f1(Y(v)), width: 170, height: f1(Y0 - Y(v)), class: "im-barre", "stroke-width": 5 }, H); fx(H, x, Y(v) - 14, String(v), "im-n s-ink", "middle"); fx(G, x, Y0 + 44, L[0], "im-n s-ink", "middle"); fx(G, x, Y0 + 84, L[1], "im-p s-ink", "middle"); }); fx(this.lq, 750, Y0 - 40, "?", "im-g s-dim", "middle");
      fx(G, 330, 616, "contre le mouton", "im-p s-dim", "middle"); fx(G, 750, 616, "contre le lapin", "im-p s-dim", "middle"); fx(this.lr, 500, 680, `lot A, à la 1ʳᵉ injection : ${LOTS.a1}`, "im-p s-a", "middle");
      /* 2019 : la charge virale, large et basse */
      G = J("charge"); const Z0 = 380, Z = (v) => Z0 - (v * 230) / 55; [0, 20, 40].forEach((v) => { E("line", { x1: 120, y1: Z(v), x2: 960, y2: Z(v), class: v ? "k-line" : "k-ink", "stroke-width": v ? 3 : 5 }, G); fx(G, 108, Z(v) + 10, String(v), "im-p s-ink", "end"); }); fx(G, 40, 112, "charge virale (×10⁴ copies/mL)", "im-p s-ink", "start");
      [[330, 0, "8 semaines"], [740, 1, "24 semaines"]].forEach(([x, i, t]) => { [[CHARGE.vaccines[i], -85, "im-vais k-ink"], [CHARGE.non[i], 85, "s-bg k-ink"]].forEach(([v, d, cl]) => { E("rect", { x: x + d - 65, y: f1(Z(v)), width: 130, height: f1(Z0 - Z(v)), class: cl, "stroke-width": 5 }, G); fx(G, x + d, Z(v) - 12, `≈ ${fr(v)}`, "im-n s-ink", "middle"); }); fx(G, x, Z0 + 42, t, "im-n s-ink", "middle"); });
      [[150, "im-vais k-ink", "vaccinés"], [480, "s-bg k-ink", "non vaccinés"]].forEach(([x, cl, t]) => { E("rect", { x, y: 452, width: 40, height: 28, class: cl, "stroke-width": 4 }, G); fx(G, x + 54, 477, t, "im-p s-ink", "start"); });
    },
    render() { const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0); show(this.lq, 1 - p.r * 2); show(this.lr, p.r * 2 - 1); },
  });

  /* ============================== courbe ============================== */
  scene("courbe", {
    p: { jeu: "vih19", r: 0, ax: 0, n: 0, nu: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      const lig = (G, a, b, c, d, cls = "k-ink", w = 4, dash) => E("line", { x1: f1(a), y1: f1(b), x2: f1(c), y2: f1(d), class: cls, "stroke-width": w, ...(dash ? { "stroke-dasharray": dash } : {}) }, G);
      const trait = (G, D, X, Y, cls, dash, w = 7) => { const S = [[]]; D.forEach((q) => (q ? S[S.length - 1].push(q) : S.push([]))); S.forEach((L) => E("polyline", { points: L.map(([a, v]) => `${f1(X(a))},${f1(Y(v))}`).join(" "), class: `${cls} nofill`, "stroke-width": w, "stroke-linejoin": "round", ...(dash ? { "stroke-dasharray": dash } : {}) }, G)); };
      const cle = (G, x, y, t, cls, dash) => { lig(G, x, y - 10, x + 62, y - 10, cls, 7, dash); fx(G, x + 74, y, t, "im-p s-ink", "start"); };
      const EXP = ["10²", "10³", "10⁴", "10⁵", "10⁶", "10⁷"], TIR = "14 9";
      /* 2019 normale : deux axes, une abscisse coupée */
      let G = J("vih19"), X0 = 110, X1 = 895, Y0 = 390, Y1 = 145; let X = (u) => X0 + u * 2.5, L4 = (v) => Y0 - ((Y0 - Y1) * v) / 1200, V = (e) => Y0 - ((Y0 - Y1) * (e - 2)) / 5.6;
      lig(G, X0, Y0, X(94), Y0); lig(G, X(99), Y0, X1, Y0); [94, 99].forEach((u) => lig(G, X(u) - 6, Y0 + 14, X(u) + 6, Y0 - 14)); lig(G, X1, Y0, X1, Y1 - 12); EXP.forEach((t, i) => { lig(G, X1, V(i + 2), X1 + 10, V(i + 2)); fx(G, X1 + 16, V(i + 2) + 10, t, "im-p s-ink", "start"); }); fx(G, 978, 108, "VIH (copies/mL)", "im-p s-a", "end");
      this.vx = E("g", {}, G); lig(this.vx, X0, Y0, X0, Y1 - 12); [0, 400, 800, 1200].forEach((v) => { lig(this.vx, X0 - 10, L4(v), X0, L4(v)); fx(this.vx, X0 - 14, L4(v) + 10, String(v), "im-p s-ink", "end"); }); fx(this.vx, 108, 108, "LT4 (par µL)", "im-p s-ink", "middle");
      [0, 6, 12].forEach((s) => { lig(G, X(uSem(s)), Y0, X(uSem(s)), Y0 + 10); fx(G, X(uSem(s)), Y0 + 42, String(s), "im-p s-ink", "middle"); }); [2, 4, 6, 8, 10, 12].forEach((a) => { lig(G, X(uAn(a)), Y0, X(uAn(a)), Y0 + 10); fx(G, X(uAn(a)), Y0 + 42, String(a), "im-p s-ink", "middle"); }); fx(G, X(37), Y0 + 78, "semaines", "im-p s-ink", "middle"); fx(G, X(212), Y0 + 78, "années", "im-p s-ink", "middle");
      trait(G, VIH19.virus, X, V, "k-a", null, 8); this.v4 = E("g", {}, G); trait(this.v4, VIH19.lt4, X, L4, "k-ink", TIR); cle(G, 170, 520, "charge virale", "k-a"); this.vk = E("g", {}, G); cle(this.vk, 560, 520, "nombre de LT4", "k-ink", TIR);
      /* l'allure, sans valeurs : quatre phases que l'élève trace */
      G = J("allure"); lig(G, 60, Y0, 940, Y0); lig(G, 60, Y0, 60, Y1 - 12); const B = [-1, 46, 95, 235, 290], AX = (u) => 60 + (u < 95 ? u * 4 : 380 + (u - 95) * 2.55), PH = ["semaines", "3 mois", "des années", "la fin"], couper = (D, a, b) => { const S = D.filter(Boolean), I = S.filter(([u]) => u >= a && u <= b), i = S.indexOf(I[0]); if (i > 0) I.unshift([a, S[i - 1][1] + ((S[i][1] - S[i - 1][1]) * (a - S[i - 1][0])) / (S[i][0] - S[i - 1][0] || 1)]); const j = S.indexOf(I[I.length - 1]); if (j < S.length - 1) I.push([b, S[j][1] + ((S[j + 1][1] - S[j][1]) * (b - S[j][0])) / (S[j + 1][0] - S[j][0] || 1)]); return I; };
      this.al = PH.map((t, i) => { const a = i ? B[i] : 0, b = B[i + 1] > 289 ? 289 : B[i + 1], gg = E("g", {}, G); if (i) lig(G, AX(a), Y0, AX(a), Y1 - 12, "k-line", 3); fx(G, (AX(a) + AX(b)) / 2, Y0 + 42, t, "im-p s-ink", "middle"); trait(gg, couper(VIH19.virus, a, b), AX, V, "k-a", null, 8); trait(gg, couper(VIH19.lt4, a, b), AX, L4, "k-ink", TIR); return gg; }); this.aq = PH.map((t, i) => { const a = i ? B[i] : 0; return fx(G, (AX(a) + AX(Math.min(B[i + 1], 289))) / 2, 275, "?", "im-g s-dim", "middle"); }); cle(G, 170, 490, "charge virale", "k-a"); cle(G, 560, 490, "nombre de LT4", "k-ink", TIR);
      /* 2018 normale : deux personnes, le même axe en puissances de 10 */
      G = J("tetanos"); [[95, "personne non vaccinée", TETANOS.non], [595, "personne vaccinée", TETANOS.vacc]].forEach(([x0, t, D]) => { const x = (j) => x0 + j * 12.6, y = (e) => 400 - (e + 0.85) * 51; lig(G, x0, 400, x0 + 370, 400); lig(G, x0, 400, x0, 140); ["1", "10", "10²", "10³", "10⁴"].forEach((q, i) => { lig(G, x0, y(i), x0 + 370, y(i), "k-line", 2); fx(G, x0 - 10, y(i) + 10, q, "im-p s-ink", "end"); }); [0, 7, 14, 21, 28].forEach((j) => { lig(G, x(j), 400, x(j), 410); fx(G, x(j), 442, String(j), "im-p s-ink", "middle"); }); fx(G, x0 + 185, 112, t, "im-n s-ink", "middle"); trait(G, D, x, y, "k-a", null, 8); }); fx(G, 500, 486, "anticorps (UA) selon les jours après la contamination", "im-p s-ink", "middle");
      /* 2018 rattrapage : la question à rédiger */
      G = J("vih18"); const K = (u) => X0 + u * 2.42, M4 = (v) => Y0 - ((Y0 - Y1) * v) / 1250, W = (e) => Y0 - ((Y0 - Y1) * (e - 2)) / 5.6; X1 = K(321) + 6;
      lig(G, X0, Y0, X1, Y0); lig(G, X0, Y0, X0, Y1 - 12); lig(G, X1, Y0, X1, Y1 - 12); [0, 400, 800, 1200].forEach((v) => { lig(G, X0 - 10, M4(v), X0, M4(v)); fx(G, X0 - 14, M4(v) + 10, String(v), "im-p s-ink", "end"); }); EXP.forEach((t, i) => { lig(G, X1, W(i + 2), X1 + 10, W(i + 2)); fx(G, X1 + 16, W(i + 2) + 10, t, "im-p s-ink", "start"); }); fx(G, 108, 108, "LT4 (par µL)", "im-p s-ink", "middle"); fx(G, 978, 108, "VIH (par mL)", "im-p s-a", "end");
      [74, 243].forEach((u) => lig(G, K(u), Y0, K(u), Y1 - 12, "k-dim", 3, "6 8")); [0, 6, 12].forEach((s) => { lig(G, K(uSem(s)), Y0, K(uSem(s)), Y0 + 10); fx(G, K(uSem(s)), Y0 + 42, String(s), "im-p s-ink", "middle"); }); [[37, "semaines"], [158, "4 à 10 ans"], [282, "1 à 3 ans"]].forEach(([u, t]) => fx(G, K(u), Y0 + 78, t, "im-p s-ink", "middle")); fx(G, K(158), Y0 + 42, "pas de symptômes", "im-p s-dim", "middle"); fx(G, K(282), Y0 + 42, "SIDA déclaré", "im-n s-ink", "middle");
      trait(G, VIH18.virus, K, W, "k-a", null, 8); trait(G, VIH18.lt4, K, M4, "k-ink", TIR); fx(G, X0, Y0 + 118, "semaine 6 : apparition d’anticorps spécifiques", "im-p s-ink", "start"); cle(G, 210, 552, "VIH", "k-a"); cle(G, 520, 552, "LT4", "k-ink", TIR);
    },
    render() { const p = this.p; this.T.set(p.nu ? "" : p.ti, p.nu ? "" : p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0); show(this.v4, p.r); show(this.vk, p.r); show(this.vx, p.ax); this.al.forEach((x, i) => { const t = clamp(p.n - i, 0, 1); show(x, t * 2 - 1); show(this.aq[i], 1 - t * 2); }); },
  });
}
