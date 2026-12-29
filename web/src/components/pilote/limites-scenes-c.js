/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les limites », deuxième partie : `quiz` (copie de celle de la leçon exponentielle, une
 * entrée de plus : l'expérience de Berkeley, qui montre ses lectures l'une après l'autre ; puis les trois
 * pièges du bilan) et `end` (ce que tu as compris). Aucune couleur écrite en dur : les classes de
 * pilote.css seulement.
 */
export function scenesC(ctx, O, PIEGES) {
const { E, clamp, show, scene } = ctx;
const { fx, setFx } = O;

/* ---------- l'expérience de Berkeley, puis trois pièges des copies ---------- */
scene("quiz", {
  p: { qi: 0, rv: 0 },
  // la question est dans le panneau : la scène ne montre que l'objet, puis ce que l'expérience donne
  build(g) {
    this.tag = fx(g, 500, 190, "", "t-sous", "middle");
    this.big = fx(g, 500, 300, "", "t-big2 s-ink", "middle");
    this.ls = [0, 1, 2, 3, 4].map((i) => fx(g, 500, 384 + i * 46, "", i === 4 ? "t-lab s-dim" : "t-lab2 s-ink", "middle"));
  },
  render() {
    const q = PIEGES[Math.round(this.p.qi)];
    setFx(this.tag, q.tag); setFx(this.big, q.big);
    this.ls.forEach((t, i) => { setFx(t, q.lignes[i] || ""); show(t, q.lignes[i] ? clamp(this.p.rv - i, 0, 1) : 0); });
  },
});

/* ---------- ce que tu sais maintenant ---------- */
scene("end", {
  p: { n: 0 },
  build(g) {
    fx(g, 90, 96, "Ce que tu as compris", "t-titre s-ink");
    const I = [["Une limite dit où va *f*(*x*).", "Elle peut être une valeur prise, ou non."],
      ["Quatre formes indéterminées ; ailleurs, les règles décident.", "« +∞ − ∞ », « 0 × ∞ », « ∞/∞ », « 0/0 »."],
      ["À l’infini, le terme de plus haut degré l’emporte.", "Pour un polynôme, et pour un quotient de polynômes."],
      ["En *a*, avec des polynômes, « 0/0 » cache un facteur (*x* − *a*).", "Avec une racine, le conjugué le fait paraître."],
      ["Non nul sur 0⁺ ou 0⁻ : un infini, avec un signe.", "La droite *x* = *a* est une asymptote verticale."],
      ["Continue en *a* : *f*(*x*) tend vers *f*(*a*) quand *x* tend vers *a*.", "La limite existe des deux côtés et vaut *f*(*a*)."]];
    this.items = I.map((l, i) => { const gg = E("g", {}, g), y = 170 + i * 84; E("text", { x: 90, y: y + 8, class: "t-cle s-a", text: String(i + 1) }, gg); fx(gg, 140, y, l[0], "t-lab2 s-ink"); fx(gg, 140, y + 30, l[1], "t-lab s-dim"); return gg; });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
