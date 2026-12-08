/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Nombres complexes, deuxième partie », troisième partie : les trois copies du bilan (`quiz`) et ce que
 * l'élève a compris (`end`). Copies de complexes-scenes-c.js (première partie), contenus changés. Aucune couleur
 * écrite en dur : les classes de pilote.css seulement.
 */
export function scenesC(ctx, O, PIEGES) {
const { E, clamp, show, scene } = ctx;
const { fx, setFx } = O;

/* ---------- trois copies à corriger ---------- */
scene("quiz", {
  p: { qi: 0, rv: 0 },
  build(g) {
    g = E("g", { class: "c2-quiz" }, g);
    this.tag = fx(g, 500, 210, "", "t-sous", "middle");
    this.big = fx(g, 500, 330, "", "t-big2 s-ink", "middle");
    this.r1 = fx(g, 500, 430, "", "t-lab2 s-ink", "middle");
    this.r2 = fx(g, 500, 484, "", "t-lab2 s-ink", "middle");
  },
  render() {
    const q = PIEGES[Math.round(this.p.qi)];
    setFx(this.tag, q.tag); setFx(this.big, q.big); setFx(this.r1, q.r1); setFx(this.r2, q.r2);
    show(this.r1, this.p.rv); show(this.r2, clamp(this.p.rv * 2 - 1, 0, 1));
  },
});

/* ---------- ce que tu sais maintenant ---------- */
scene("end", {
  p: { n: 0 },
  build(g) {
    g = E("g", { class: "c2-fin" }, g);
    fx(g, 90, 96, "Ce que tu as compris", "t-titre s-ink");
    const I = [["Un argument se lit sur cos θ et sin θ.", "*z* = *r*(cos θ + *i* sin θ) = *re*^{*i*θ}, avec *r* > 0."],
      ["Un produit tourne et agrandit.", "Les modules se multiplient, les arguments s’ajoutent : pas pour une somme."],
      ["Une puissance : module à la puissance *n*, argument fois *n*.", "Moivre : (*re*^{*i*θ})^{*n*} = *r*^{*n*}*e*^{*in*θ}."],
      ["Rotation, homothétie, translation.", "*z*′ − ω = *e*^{*i*θ}(*z* − ω), *z*′ − ω = *k*(*z* − ω), *z*′ = *z* + *b*."],
      ["Un quotient lit un angle et un rapport.", "(*c* − *a*)/(*b* − *a*) : l’angle de AB à AC, et le rapport AC/AB."]];
    this.items = I.map((l, i) => { const gg = E("g", {}, g), y = 176 + i * 108; E("text", { x: 90, y: y + 8, class: "t-cle s-a", text: String(i + 1) }, gg); fx(gg, 140, y, l[0], "t-lab2 s-ink"); fx(gg, 140, y + 44, l[1], "t-lab s-dim"); return gg; });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
