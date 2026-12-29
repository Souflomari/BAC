/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Ce qui fait varier une population », seconde partie. Copies ADAPTÉES, aucun type nouveau :
 *   · `barres` (climat-scenes-c.js) : six allèles d'un gène, avant et après le goulot (`ap` : les barres d'après, cachées avant la réponse) ;
 *   · `chaine` (eaux-scenes-c.js) : des maillons de texte, de haut en bas ; `n` : combien sont écrits ; `vide` : le maillon à trouver ;
 *   · `table` (climat-scenes-c.js) : les tableaux de TABLES ; une case « ¤ » reste « ? » tant que `rev` vaut 0 ;
 *   · `end` : les cinq phrases du bilan.
 */
import { ALLELES, APRES, TABLES, clamp, fr } from "./evolution-populations-outils.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesB(ctx, O, { FIN, CHAINES }) {
  const { E, scene } = ctx;
  const { fx, setFx, titre, show, fleche, coupe, bloc } = O;

  /* ============================== barres ============================== */
  scene("barres", {
    p: { ap: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.ap = [];
      const cadre = (y0, L, t, cache) => {
        const gg = E("g", {}, g), dans = cache ? E("g", {}, gg) : gg; bloc(gg, 30, y0 - 96, t, 15, "ep-p s-ink", "start");
        E("line", { x1: 310, y1: y0, x2: 970, y2: y0, class: "k-ink", "stroke-width": 4 }, gg);
        L.forEach((v, i) => { const x = 330 + i * 107, h = v * 330; fx(gg, x + 40, y0 + 38, ALLELES[i][0], "ep-p s-ink", "middle"); if (v > 0) E("rect", { x, y: y0 - h, width: 80, height: h, class: "ep-barre", "stroke-width": 4 }, dans); fx(dans, x + 40, y0 - h - 14, v ? fr(v) : "perdu", v ? "ep-n s-ink" : "ep-n s-a", "middle"); });
        if (cache) { this.ap = dans; this.q = fx(gg, 640, y0 - 70, "?", "ep-g s-dim", "middle"); }
      };
      cadre(320, ALLELES.map((a) => a[1]), "20 000 individus, avant", 0);
      cadre(630, APRES, "20 000 individus, bien plus tard", 1);
    },
    render() { const p = this.p; this.T.set(p.ti, p.su); show(this.ap, p.ap * 2 - 1); show(this.q, 1 - p.ap * 2); },
  });

  /* ============================== chaine ============================== */
  scene("chaine", {
    p: { jeu: "clairs", n: 0, plein: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {};
      for (const k in CHAINES) {
        const C = CHAINES[k], n = C.M.length, H = n > 4 ? 88 : 126, pas = (600 - H) / (n - 1), gg = (this.G[k] = E("g", {}, g));
        gg.__m = C.M.map((t, i) => { const y = 108 + i * pas, f = i ? fleche(gg, 500, y - (pas - H) + 4, 500, y - 4, "ink", 6) : null; E("rect", { x: 60, y, width: 880, height: H, rx: 12, class: "cell", "stroke-width": 4 }, gg);
          const v = i === C.vide, dans = E("g", {}, gg); if (v) E("rect", { x: 60, y, width: 880, height: H, rx: 12, class: "k-a nofill", "stroke-width": 6 }, dans); bloc(dans, 500, y + H / 2, t, 50, v ? "ep-n s-ink" : "ep-p s-ink"); return { dans, f, v, q: fx(gg, 500, y + H / 2 + 14, "?", "ep-g s-dim", "middle") }; });
      }
    },
    render() {
      const p = this.p; this.T.set(p.ti, p.su);
      for (const k in this.G) { const on = k === p.jeu; show(this.G[k], on ? 1 : 0); if (on) this.G[k].__m.forEach((m, i) => { const o = m.v ? p.plein : clamp(p.n - i, 0, 1); show(m.dans, o * 2 - 1); show(m.q, 1 - o * 2); }); }
    },
  });

  /* ============================== table ============================== */
  const NC = 4, NR = 4, NL = 3;
  scene("table", {
    p: { T: "enigme", rev: 0, nu: 0 },
    build(g) {
      this.Tt = titre(g);
      this.L = Array.from({ length: NR + 1 }, () => { const gg = E("g", {}, g); return { gg, r: E("rect", { x: 30, width: 940, class: "cell" }, gg), cs: Array.from({ length: NC }, () => ({ t: Array.from({ length: NL }, () => fx(gg, 0, 0, "", "ep-p s-ink", "middle")), q: fx(gg, 0, 0, "?", "ep-g s-dim", "middle") })) }; });
    },
    render() {
      const p = this.p, T = TABLES[p.T]; if (!T) return;
      this.Tt.set(p.nu ? "" : T.ti, p.nu ? "" : T.su);
      const nc = T.cols.length, n = T.rows.length + 1, H = Math.min(124, 590 / n), y0 = 120 + Math.max(0, (560 - H * n) / 2 - 40);
      const net = (s) => String(s).replace("¤", ""), long = Math.max(...T.rows.map((r) => net(r.l).length)), wl = clamp(long * 16.5 + 36, 170, nc === 2 ? 390 : 330), w = (940 - wl) / (nc - 1);
      this.L.forEach((R, i) => {
        const r = i === 0 ? { l: T.cols[0], c: T.cols.slice(1), tete: 1 } : T.rows[i - 1];
        show(R.gg, r ? 1 : 0); if (!r) return;
        const y = y0 + i * H; R.r.setAttribute("y", f1(y)); R.r.setAttribute("height", f1(H)); R.r.style.fill = r.tete ? "var(--st-rule)" : "";
        R.cs.forEach((c, j) => {
          const brut = j === 0 ? r.l : r.c[j - 1], cache = brut != null && String(brut)[0] === "¤", txt = brut == null ? null : net(brut), larg = j === 0 ? wl : w, M = txt == null ? [] : coupe(txt, Math.max(8, Math.floor((larg - 20) / (r.tete ? 16.5 : 15.2)))), gauche = j === 0 || nc === 2;
          const x = j === 0 ? 48 : gauche ? 48 + wl : 30 + wl + w * (j - 0.5);
          show(c.q, cache ? 1 - p.rev * 2 : 0); c.q.setAttribute("x", f1(gauche ? x + 10 : x)); c.q.setAttribute("y", f1(y + H / 2 + 15));
          c.t.forEach((t, m) => {
            setFx(t, M[m] || ""); if (M[m] == null) return;
            t.setAttribute("text-anchor", gauche ? "start" : "middle"); t.setAttribute("x", f1(x)); t.setAttribute("y", f1(y + H / 2 + 11 + (m - (M.length - 1) / 2) * 34));
            t.setAttribute("class", `ep-p ${cache ? "s-a" : "s-ink"}`); t.style.fontWeight = r.tete || cache || (j > 0 && nc > 2) ? "700" : "400"; show(t, cache ? p.rev * 2 - 1 : 1);
          });
        });
      });
    },
  });

  /* ============================== end ============================== */
  scene("end", {
    p: { n: 0 },
    build(g) {
      this.tt = fx(g, 80, 80, "Ce que tu as compris", "ep-ti s-ink");
      this.items = FIN.map(([a, b], i) => { const gg = E("g", {}, g), y = 170 + i * 112; fx(gg, 80, y, String(i + 1), "ep-g s-ink"); fx(gg, 140, y - 6, a, "ep-n s-ink"); fx(gg, 140, y + 34, b, "ep-p s-dim"); return gg; });
    },
    render() { show(this.tt, this.p.n * 2); this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); show(g, o); g.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
