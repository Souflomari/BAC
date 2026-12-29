/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La fonction logarithme népérien : étude et limites », dernière partie : `quiz` (les trois copies
 * fautives du bilan : la copie s'affiche, la correction paraît après la réponse) et `end` (ce que tu as compris).
 * Copies de `tvi-scenes-c.js`. Aucune couleur écrite en dur : les classes de pilote.css seulement.
 */
export function scenesC(ctx, O, COPIES) {
const { E, clamp, show, scene } = ctx;
const { fx, setFx } = O;

/* ---------- trois copies ---------- */
scene("quiz", {
  p: { qi: 0, rv: 0 },
  build(g) {
    this.tag = fx(g, 500, 190, "", "t-sous", "middle");
    this.big = [0, 1, 2].map((i) => fx(g, 500, 262 + i * 46, "", "t-big2 s-ink", "middle"));
    this.ls = [0, 1, 2].map((i) => fx(g, 500, 440 + i * 46, "", "t-lab2 s-a", "middle"));
  },
  render() {
    const q = COPIES[Math.round(this.p.qi)];
    setFx(this.tag, q.tag);
    this.big.forEach((t, i) => setFx(t, q.copie[i] || ""));
    this.ls.forEach((t, i) => { setFx(t, q.lignes[i] || ""); show(t, q.lignes[i] ? clamp(this.p.rv - i, 0, 1) : 0); });
  },
});

/* ---------- ce que tu sais maintenant ---------- */
scene("end", {
  p: { n: 0 },
  build(g) {
    fx(g, 90, 96, "Ce que tu as compris", "t-titre s-ink");
    const I = [["lim ln *x* = +∞ en +∞ et −∞ en 0⁺ : asymptote *x* = 0.", "ln va de −∞ à +∞ sur ]0,+∞[, strictement croissante."],
      ["ln *x* ≤ *x* − 1 : la courbe est sous sa tangente en 1.", "Elle se prouve par le signe de la dérivée de *x* − 1 − ln *x*."],
      ["ln(1 + *x*)/*x* → 1 en 0 : le taux d’accroissement de ln en 1.", "À savoir redémontrer."],
      ["ln *x* / *x*^{*n*} → 0 en +∞ et *x*^{*n*} ln *x* → 0 en 0⁺.", "Toute puissance de *x* l’emporte sur ln *x*."],
      ["En +∞, branche parabolique de direction l’axe des abscisses.", "ln monte sans fin, plus lentement que toute droite."],
      ["(ln *u*)′ = *u*′/*u*, et ln *u* varie comme *u*.", "On étudie : domaine, limites, dérivée, tableau, signe."]];
    this.items = I.map((l, i) => { const gg = E("g", {}, g), y = 170 + i * 76; E("text", { x: 90, y: y + 8, class: "t-cle s-a", text: String(i + 1) }, gg); fx(gg, 140, y, l[0], "t-lab2 s-ink"); fx(gg, 140, y + 30, l[1], "t-lab s-dim"); return gg; });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
