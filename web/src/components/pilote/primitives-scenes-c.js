/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Primitives et calcul intégral », dernière partie : `quiz` (les trois copies fautives du bilan :
 * la copie s'affiche, la correction paraît après la réponse) et `end` (ce que tu as compris). Copiées de
 * celles de la leçon « Le théorème des valeurs intermédiaires ». Aucune couleur écrite en dur : les classes de
 * pilote.css seulement.
 */
export function scenesC(ctx, O, COPIES) {
const { E, clamp, show, scene } = ctx;
const { fx, setFx } = O;

/* ---------- trois copies ---------- */
scene("quiz", {
  p: { qi: 0, rv: 0 },
  build(g) {
    this.tag = fx(g, 500, 190, "", "t-sous", "middle");
    this.big = [0, 1, 2, 3].map((i) => fx(g, 500, 252 + i * 44, "", "t-big2 s-ink", "middle"));
    this.ls = [0, 1, 2].map((i) => fx(g, 500, 470 + i * 46, "", "t-lab2 s-a", "middle"));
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
    const I = [["Une primitive de *f* a pour dérivée *f* ; on la vérifie en la dérivant.", "Deux primitives sur un intervalle diffèrent d’une constante, qu’une condition fixe."],
      ["Les formules : une dérivée lue à l’envers, la constante ajustée.", "*u*′*u*^{*n*}, *u*′/*u*, *u*′e^{*u*}, avec ln|*u*| sur un intervalle où *u* ne s’annule pas."],
      ["∫_{*a*}^{*b*} *f* = *F*(*b*) − *F*(*a*), pour n’importe quelle primitive.", "La constante s’annule dans la différence."],
      ["Sous l’axe, l’intégrale est négative ; l’aire est son opposée.", "On découpe là où *f* change de signe."],
      ["Linéarité, Chasles, positivité et ordre, bornes dans le bon sens.", "Jamais de règle du produit : ∫*fg* ≠ ∫*f* × ∫*g*."],
      ["Entre deux courbes : celle du dessus moins celle du dessous.", "L’aire se donne en unités d’aire, puis en cm² avec ‖*i*‖ × ‖*j*‖."],
      ["Archimède : 4/3 pour tout segment, en deux lignes.", "Deux primitives remplacent une infinité de triangles."]];
    this.items = I.map((l, i) => { const gg = E("g", {}, g), y = 160 + i * 74; E("text", { x: 90, y: y + 8, class: "t-cle s-a", text: String(i + 1) }, gg); fx(gg, 140, y, l[0], "t-lab2 s-ink"); fx(gg, 140, y + 30, l[1], "t-lab s-dim"); return gg; });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
