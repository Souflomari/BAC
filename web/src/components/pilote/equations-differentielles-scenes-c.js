/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Équations différentielles », deuxième partie : `quiz` (Newton 1701, puis trois copies
 * fautives du bilan) et `end`. Copie adaptée de derivation-scenes-c.js.
 */
export function scenesC(ctx, O, PIEGES) {
  const { E, clamp, show, scene } = ctx;
  const { fx, setFx } = O;

  scene("quiz", {
    p: { qi: 0, rv: 0 },
    build(g) {
      this.tag = fx(g, 500, 190, "", "t-sous", "middle");
      this.big = fx(g, 500, 300, "", "t-big2 s-ink", "middle");
      this.ls = [0, 1, 2].map((i) => fx(g, 500, 390 + i * 50, "", i === 2 ? "t-lab s-dim" : "t-lab2 s-ink", "middle"));
    },
    render() {
      const q = PIEGES[Math.round(this.p.qi)];
      setFx(this.tag, q.tag); setFx(this.big, q.big);
      this.ls.forEach((t, i) => {
        setFx(t, q.lignes[i] || "");
        show(t, q.lignes[i] ? clamp(this.p.rv - i, 0, 1) : 0);
      });
    },
  });

  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 90, 96, "Ce que tu as compris", "t-titre s-ink");
      const I = [
        ["*y*′ = *ay* a pour solutions *y*(*x*) = *C**e*^{*ax*} (*C* ∈ ℝ).", "Une équation différentielle donne une famille ; une condition fixe *C*."],
        ["*y*′ = *ay* + *b* (*a* ≠ 0) : solutions *y*(*x*) = *C**e*^{*ax*} − *b*/*a*.", "Le palier vaut −*b*/*a*, jamais *b* seul."],
        ["*y*″ + *ω*^{2}*y* = 0 (*ω* > 0) : *A* cos(*ωx*) + *B* sin(*ωx*).", "Deux conditions initiales : *A* = *y*(0) et *B* = *y*′(0)/*ω*."],
        ["*y*″ + *ay*′ + *by* = 0 : équation caractéristique *r*^{2} + *ar* + *b* = 0.", "Δ > 0 : *Ae*^{*r*_{1}*x*} + *Be*^{*r*_{2}*x*} ; Δ = 0 : (*Ax* + *B*)*e*^{*r*_{0}*x*}."],
        ["Δ < 0 (*r* = α ± *i*β) : *e*^{α*x*}(*A* cos β*x* + *B* sin β*x*).", "En *x* = 0 : *A* = *y*(0) et *y*′(0) = α*A* + β*B*."],
        ["En SM, un changement de fonction *z* = *y* − *g* ramène au cours.", "Et en physique, on reconnaît les équations RC, RL et LC."],
      ];
      this.items = I.map((l, i) => {
        const gg = E("g", {}, g), y = 170 + i * 84;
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
