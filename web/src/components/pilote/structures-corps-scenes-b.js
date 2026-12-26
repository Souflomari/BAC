/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Anneaux, corps, espaces vectoriels », seconde partie : `copie` (une preuve qui s'écrit ligne à ligne, chaque ligne avec sa raison,
 * reprise de « Lois et groupes »), `quiz` et `end` (d'après complexes-4-scenes-c.js).
 *
 * `copie` : c (la clé d'une copie de structures-corps-outils.js), n (le nombre de lignes écrites), rv (la ligne attendue : 0, un
 * « ? » ; 1, la ligne). L'image est une fonction pure des paramètres. Garde (M9) : avant la réponse, `rv` vaut 0 et `n` s'arrête à
 * la ligne attendue.
 */
import { COPIES, dispo } from "./structures-corps-outils";

export function scenesB(ctx, O, QUIZ, FIN) {
const { E, clamp, show, scene } = ctx;
const { tx } = O;
const nu = (s) => String(s).replace(/[*_^{}~]/g, "").length;

/** une rangée de matrices 2 × 2 et de signes, à partir de x, à l'échelle k ; « ?|5 » : un « ? », puis la valeur. Rend ces paires. */
function rangee(g, x, y, M, k) {
  const P = [];
  M.forEach((m) => {
    if (!Array.isArray(m)) { tx(g, x + 6, y + 11 * k, m, 32 * k, "s-ink sg-f"); x += (nu(m) * 17 + 26) * k; return; }
    const V = m.map((t) => t.split("|")), l = V.map((v) => nu(v[v.length - 1]));
    const w = [0, 1].map((c) => (Math.max(l[c], l[c + 2]) * 16 + 26) * k), L = w[0] + w[1], x1 = x + 12 + L, h = 50 * k;
    E("path", { d: `M${x + 12} ${y - h} Q${x - 6} ${y} ${x + 12} ${y + h}`, class: "k-ink nofill", "stroke-width": 3 }, g);
    E("path", { d: `M${x1} ${y - h} Q${x1 + 18} ${y} ${x1} ${y + h}`, class: "k-ink nofill", "stroke-width": 3 }, g);
    V.forEach((v, i) => {
      const t = v.map((s) => tx(g, x + 12 + (i % 2 ? w[0] + w[1] / 2 : w[0] / 2), y + (-15 + (i > 1 ? 52 : 0)) * k, s, 32 * k, s === "?" ? "s-a sg-f" : "s-ink", "middle"));
      if (v.length > 1) P.push(t);
    });
    x = x1 + 24;
  });
  return P;
}
scene("copie", {
  p: { c: "test", n: 0, rv: 0 },
  build(g) {
    this.C = {};
    Object.entries(COPIES).forEach(([c, K]) => {
      const G = E("g", {}, g), { k, y: Y, bas } = dispo(c), P = []; tx(G, 46, 64, K.ti, 30, "s-dim sg-f");
      E("line", { x1: 46, x2: 46, y1: Y[0] - 28 * k, y2: bas, class: "k-dim", "stroke-width": 2 }, G);
      const L = K.l.map((l, i) => {
        const q = E("g", {}, G), t = E("g", {}, q), y = Y[i];
        if (l.m) P.push(...rangee(t, 74, y + 30 * k, l.m, k)); else tx(t, 74, y, l.t, 32 * k, "s-ink sg-f");
        if (l.r) tx(t, 74, y + (l.m ? 118 : 46) * k, l.r, 28.4 * k, "s-dim");
        return { q, t, qm: l.q ? tx(q, 74, y, "?", 36 * k, "s-a sg-f") : null };
      });
      this.C[c] = { G, L, P, q: K.va || K.l.some((l) => l.q) };
    });
  },
  render() {
    const p = this.p;
    Object.entries(this.C).forEach(([k, { G, L, P, q: ouvre }]) => {
      const ici = k === p.c; G.style.display = ici ? "" : "none"; if (!ici) return;
      const su = clamp(ouvre ? p.rv : p.n - 1, 0, 1); P.forEach(([a, b]) => { show(a, 1 - clamp(su * 2, 0, 1)); show(b, clamp(su * 2 - 1, 0, 1)); });
      L.forEach(({ q, t, qm }, i) => { const o = clamp(p.n - i, 0, 1); q.style.opacity = o; q.setAttribute("transform", `translate(${((1 - o) * -14).toFixed(1)} 0)`); if (qm) { show(qm, 1 - clamp(p.rv * 2, 0, 1)); show(t, clamp(p.rv * 2 - 1, 0, 1)); } });
    });
  },
});

/* ---------- les copies à corriger ---------- */
scene("quiz", {
  p: { k: 0, rv: 0 },
  build(g) {
    this.Q = QUIZ.map((q) => {
      const G = E("g", {}, g); tx(G, 500, 190, q.tag, 28.4, "s-dim", "middle");
      q.big.forEach((t, i) => tx(G, 500, 270 + i * 52, t, 36, "s-ink sg-f", "middle"));
      return { G, r: q.r.map((t, i) => tx(G, 500, 430 + i * 48, t, 32, i ? "s-ink" : "s-ink sg-f", "middle")) };
    });
  },
  render() { this.Q.forEach((q, k) => { q.G.style.display = k === Math.round(this.p.k) ? "" : "none"; q.r.forEach((t, i) => show(t, clamp(this.p.rv * q.r.length - i, 0, 1))); }); },
});

/* ---------- ce que tu sais maintenant ---------- */
scene("end", {
  p: { n: 0 },
  build(g) {
    tx(g, 60, 84, "Ce que tu as compris", 38, "s-ink sg-f");
    let y = 156;
    this.items = FIN.map((l, i) => { const G = E("g", {}, g); tx(G, 60, y, String(i + 1), 36, "s-a sg-f"); tx(G, 108, y, l[0], 32, "s-ink sg-f"); tx(G, 108, y + 40, l[1], 28.4, "s-dim"); y += 106; return G; });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
