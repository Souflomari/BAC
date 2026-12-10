/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les ondes mécaniques progressives », troisième partie : `quiz` (les pièges des copies, copie de la scène du
 * même nom de la leçon sur le circuit RLC : seul le contenu change) et `end` (ce que l'élève a compris).
 */
export function scenesC(ctx, O, QUIZ, FIN) {
const { E, clamp, show, scene } = ctx;
const { titre, lab, setFx } = O;

/* ---------- les copies : jusqu'à quatre lignes, puis la correction (rv) ---------- */
scene("quiz", {
  p: { qi: 0, rv: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    this.L = [0, 1, 2, 3].map((i) => lab(g, 500, 235 + i * 52, "", "op-g s-ink", "middle", 32));
    this.r1 = lab(g, 500, 485, "", "op-l s-ink", "middle", 26);
    this.r2 = lab(g, 500, 535, "", "op-l s-a", "middle", 26);
  },
  render() {
    const i = clamp(Math.round(this.p.qi), 0, QUIZ.length - 1), q = QUIZ[i];
    this.ti.set(q.titre, q.tag);
    this.L.forEach((t, k) => setFx(t, q.lignes[k] || ""));
    setFx(this.r1, q.r1); setFx(this.r2, q.r2);
    show(this.r1, this.p.rv); show(this.r2, clamp(this.p.rv * 2 - 1, 0, 1));
  },
});

/* ---------- ce que l'élève a compris ---------- */
scene("end", {
  p: { n: 0 },
  build(g) {
    titre(g, "Ce que tu as compris", "");
    let y = 140;
    this.items = FIN.map((lignes) => {
      const gg = E("g", {}, g);
      lignes.forEach((l, k) => { lab(gg, 70, y + k * 29, l, k === 0 || lignes.length > 3 ? "op-l s-ink" : "op-s s-c", "start", k === 0 || lignes.length > 3 ? 26 : 22); });
      y += lignes.length * 29 + 14;
      return gg;
    });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
