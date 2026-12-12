/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Fonction réciproque, Rolle et accroissements finis », dernière partie : `quiz` (trois copies à
 * juger : la copie s'affiche, la correction paraît après la réponse) et `end` (ce que tu as compris). Copies de
 * derivation-scenes-c.js. Aucune couleur écrite en dur : les classes de pilote.css seulement.
 */
export function scenesC(ctx, O, COPIES, FIN) {
const { E, clamp, show, scene } = ctx;
const { fx, setFx } = O;

scene("quiz", {
  p: { qi: 0, rv: 0 },
  build(g) {
    this.tag = fx(g, 500, 190, "", "t-sous", "middle");
    this.big = [0, 1, 2].map((i) => fx(g, 500, 262 + i * 46, "", "t-big2 s-ink", "middle"));
    this.ls = [0, 1, 2].map((i) => fx(g, 500, 450 + i * 46, "", "t-lab2 s-a", "middle"));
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
    fx(g, 90, 96, "Ce que tu as compris", "t-titre s-ink rc-fin-item");
    this.items = FIN.map((l, i) => {
      const gg = E("g", { class: "rc-fin-item" }, g), y = 170 + i * 84;
      E("text", { x: 90, y: y + 8, class: "t-cle s-a", text: String(i + 1) }, gg);
      fx(gg, 140, y, l[0], "t-lab2 s-ink");
      fx(gg, 140, y + 30, l[1], "t-lab s-dim");
      return gg;
    });
  },
  render() {
    this.items.forEach((g, i) => {
      const o = clamp(this.p.n - i, 0, 1);
      g.style.opacity = o;
      g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`);
    });
  },
});
}
