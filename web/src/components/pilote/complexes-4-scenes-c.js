/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Nombres complexes : compléments SM », fin : les copies du bilan (`quiz`) et ce que l'élève a compris (`end`).
 * Copies de complexes-3-scenes-c.js, contenus changés. Aucune couleur écrite en dur : les classes de pilote.css.
 */
export function scenesC(ctx, O, COPIES, FIN) {
const { E, clamp, show, scene } = ctx;
const { fx, setFx } = O;

/* ---------- les copies à corriger ---------- */
scene("quiz", {
  p: { qi: 0, rv: 0 },
  build(g) {
    g = E("g", { class: "c4-quiz" }, g);
    this.tag = fx(g, 500, 190, "", "t-sous", "middle");
    this.big = fx(g, 500, 318, "", "t-big2 s-ink", "middle");
    this.r1 = fx(g, 500, 430, "", "t-lab2 s-ink", "middle");
    this.r2 = fx(g, 500, 484, "", "t-lab2 s-ink", "middle");
  },
  render() {
    const q = COPIES[Math.round(this.p.qi)];
    setFx(this.tag, q.tag); setFx(this.big, q.big); setFx(this.r1, q.r1); setFx(this.r2, q.r2);
    show(this.r1, this.p.rv); show(this.r2, clamp(this.p.rv * 2 - 1, 0, 1));
  },
});

/* ---------- ce que tu sais maintenant ---------- */
scene("end", {
  p: { n: 0 },
  build(g) {
    g = E("g", { class: "c4-fin" }, g);
    fx(g, 90, 92, "Ce que tu as compris", "t-titre s-ink");
    // un texte SVG ne revient pas à la ligne : on coupe chaque item en lignes d'au plus 50 signes (balisage *x* exclu)
    const long = (t) => t.replace(/[*_^{}]/g, "").length;
    const coupe = (t) => { const out = []; let cur = ""; t.split(" ").forEach((w) => { if (cur && long(cur + " " + w) > 50) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }); if (cur) out.push(cur); return out; };
    let y = 150;
    this.items = FIN.map((l, i) => { const gg = E("g", {}, g), y0 = y, tl = coupe(l[0]); y += 82 + 34 * (tl.length - 1) + 30 * (l[1].length - 1); E("text", { x: 90, y: y0 + 8, class: "t-cle s-a", text: String(i + 1) }, gg); tl.forEach((t, j) => fx(gg, 140, y0 + j * 34, t, "t-lab2 s-ink")); l[1].forEach((t, j) => fx(gg, 140, y0 + 38 + 34 * (tl.length - 1) + j * 30, t, "t-lab s-dim")); return gg; });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
