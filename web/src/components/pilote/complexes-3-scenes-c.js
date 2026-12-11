/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Nombres complexes, troisième partie », fin : les copies du bilan (`quiz`) et ce que l'élève a compris
 * (`end`). Copies de complexes-2-scenes-c.js, contenus changés. Aucune couleur écrite en dur : les classes de pilote.css.
 */
export function scenesC(ctx, O, COPIES) {
const { E, clamp, show, scene } = ctx;
const { fx, setFx } = O;

/* ---------- les copies à corriger ---------- */
scene("quiz", {
  p: { qi: 0, rv: 0 },
  build(g) {
    g = E("g", { class: "c3-quiz" }, g);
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
    g = E("g", { class: "c3-fin" }, g);
    fx(g, 90, 92, "Ce que tu as compris", "t-titre s-ink");
    const I = [["Un nombre et son miroir : leur somme est réelle.", ["*e*^{*ix*} + *e*^{−*ix*} = 2cos *x*, *e*^{*ix*} − *e*^{−*ix*} = 2*i* sin *x*."]],
      ["Linéariser : remplacer, développer, regrouper.", ["Puis vérifier en une valeur où les deux membres se calculent."]],
      ["cos^{2}*x* = ½ + ½cos 2*x* et sin^{2}*x* = ½ − ½cos 2*x*.", ["cos^{3}*x* = ¼cos 3*x* + ¾cos *x* : une puissance devient une somme."]],
      ["|*z* − *a*| = |*z* − *b*| : la médiatrice de [AB].", ["|*kz* − *w*| = *r* : mettre *k* en facteur, puis diviser le rayon."]],
      ["Deux écritures d’un même nombre : on identifie.", ["Parties réelles, parties imaginaires, sans oublier le module."]]];
    let y = 166;
    this.items = I.map((l, i) => { const gg = E("g", {}, g), y0 = y; y += 98 + 34 * (l[1].length - 1); E("text", { x: 90, y: y0 + 8, class: "t-cle s-a", text: String(i + 1) }, gg); fx(gg, 140, y0, l[0], "t-lab2 s-ink"); l[1].forEach((t, j) => fx(gg, 140, y0 + 44 + j * 34, t, "t-lab s-dim")); return gg; });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
