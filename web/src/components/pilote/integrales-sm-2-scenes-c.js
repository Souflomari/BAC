/* eslint-disable */
// @ts-nocheck
/**
 * Scènes du bilan de « Sommes de Riemann et suites d'intégrales » : `quiz` (une copie, sa correction après la réponse) et
 * `end` (ce que tu as compris). Reprises de integrales-sm-scenes-c.js. Couleurs : classes de pilote.css seulement.
 */
export function scenesC(ctx, O, COPIES, FIN) {
const { E, clamp, show, scene } = ctx;
const { fx, setFx } = O;

scene("quiz", {
  p: { pas: 0, qi: 0, rv: 0 },
  build(g) {
    this.tag = fx(g, 500, 190, "", "t-sous", "middle");
    this.big = [0, 1, 2].map((i) => fx(g, 500, 270 + i * 60, "", "t-big2 s-ink", "middle"));
    this.ls = [0, 1].map((i) => fx(g, 500, 470 + i * 56, "", "t-lab2 s-a", "middle"));
  },
  render() {
    const q = COPIES[Math.round(this.p.qi)];
    setFx(this.tag, q.tag);
    this.big.forEach((t, i) => setFx(t, q.copie[i] || ""));
    this.ls.forEach((t, i) => { setFx(t, q.lignes[i] || ""); show(t, q.lignes[i] ? clamp(this.p.rv - i, 0, 1) : 0); });
  },
});

scene("end", {
  p: { n: 0 },
  build(g) {
    fx(g, 90, 110, "Ce que tu as compris", "t-titre s-ink rs-fin-item");
    this.items = FIN.map((l, i) => { const gg = E("g", { class: "rs-fin-item" }, g), y = 200 + i * 96; E("text", { x: 90, y: y + 8, class: "t-cle s-a", text: String(i + 1) }, gg); fx(gg, 140, y, l[0], "t-lab2 s-ink"); fx(gg, 140, y + 32, l[1], "t-lab s-dim"); return gg; });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
