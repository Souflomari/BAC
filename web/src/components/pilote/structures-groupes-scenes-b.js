/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Lois et groupes », seconde partie : `copie` (une preuve qui s'écrit ligne à ligne, chaque ligne avec sa raison,
 * d'après `bac` de « Transformations non totales »), `quiz` et `end` (d'après complexes-4-scenes-c.js).
 *
 * `copie` : c (la clé d'une copie de structures-groupes-outils.js), n (le nombre de lignes écrites), rv (la ligne attendue : 0, un
 * « ? » ; 1, la ligne). L'image est une fonction pure des paramètres. Garde (M9) : avant la réponse, `rv` vaut 0 et `n` s'arrête à
 * la ligne attendue.
 */
import { COPIES } from "./structures-groupes-outils";

export function scenesB(ctx, O, QUIZ, FIN) {
const { E, clamp, show, scene } = ctx;
const { titre, tx, setFx } = O;
const nu = (s) => String(s).replace(/[*_^{}~]/g, "").length;

/** une rangée de matrices 2 × 2 et de signes, à partir de x ; rend l'abscisse de fin */
function rangee(g, x, y, M) {
  M.forEach((m) => {
    if (!Array.isArray(m)) { tx(g, x + 6, y + 11, m, 32, "s-ink sg-f"); x += nu(m) * 17 + 26; return; }
    const w = [0, 1].map((c) => Math.max(nu(m[c]), nu(m[c + 2])) * 16 + 26), L = w[0] + w[1], x1 = x + 12 + L;
    E("path", { d: `M${x + 12} ${y - 50} Q${x - 6} ${y} ${x + 12} ${y + 50}`, class: "k-ink nofill", "stroke-width": 3 }, g);
    E("path", { d: `M${x1} ${y - 50} Q${x1 + 18} ${y} ${x1} ${y + 50}`, class: "k-ink nofill", "stroke-width": 3 }, g);
    m.forEach((t, i) => tx(g, x + 12 + (i % 2 ? w[0] + w[1] / 2 : w[0] / 2), y - 15 + (i > 1 ? 52 : 0), t, 32, t === "?" ? "s-a sg-f" : "s-ink", "middle"));
    x = x1 + 24;
  });
  return x;
}
scene("copie", {
  p: { c: "test", n: 0, rv: 0 },
  build(g) {
    this.C = {};
    Object.entries(COPIES).forEach(([k, K]) => {
      const G = E("g", {}, g); titre(G, K.ti, K.su || "");
      const H = K.l.map((l) => (l.m ? 104 : 34) + (l.r ? 38 : 0)), pas = clamp((560 - H.reduce((a, b) => a + b, 0)) / Math.max(1, K.l.length), 18, 44);
      let y = 142;
      E("line", { x1: 46, x2: 46, y1: 116, y2: y + H.reduce((a, b) => a + b + pas, 0) - pas + 6, class: "k-dim", "stroke-width": 2 }, G);
      const L = K.l.map((l, i) => {
        const q = E("g", {}, G), t = E("g", {}, q); let b = y;
        if (l.m) { rangee(t, 74, y + 40, l.m); b = y + 104 - 34; } else tx(t, 74, y + 8, l.t, 32, "s-ink sg-f");
        if (l.r) tx(t, 74, b + 46, l.r, 28.4, "s-dim");
        const qm = l.q ? tx(q, 74, y + 8, "?", 36, "s-a sg-f") : null;
        y += H[i] + pas; return { q, t, qm };
      });
      this.C[k] = { G, L };
    });
  },
  render() {
    const p = this.p;
    Object.entries(this.C).forEach(([k, { G, L }]) => {
      const ici = k === p.c; G.style.display = ici ? "" : "none"; if (!ici) return;
      L.forEach(({ q, t, qm }, i) => { const o = clamp(p.n - i, 0, 1); q.style.opacity = o; q.setAttribute("transform", `translate(${((1 - o) * -14).toFixed(1)} 0)`); if (qm) { show(qm, 1 - clamp(p.rv * 2, 0, 1)); show(t, clamp(p.rv * 2 - 1, 0, 1)); } });
    });
  },
});

/* ---------- la copie à corriger ---------- */
scene("quiz", {
  p: { rv: 0 },
  build(g) {
    tx(g, 500, 190, QUIZ.tag, 28.4, "s-dim", "middle");
    QUIZ.big.forEach((t, i) => tx(g, 500, 270 + i * 52, t, 36, "s-ink sg-f", "middle"));
    this.r = QUIZ.r.map((t, i) => tx(g, 500, 450 + i * 50, t, 32, i ? "s-ink" : "s-ink sg-f", "middle"));
  },
  render() { this.r.forEach((t, i) => show(t, clamp(this.p.rv * 2 - i, 0, 1))); },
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
