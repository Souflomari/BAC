/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le circuit RLC série : le régime sinusoïdal forcé », troisième partie : `quiz` (les pièges des copies,
 * copie telle quelle de la leçon sur les oscillations libres : seul le contenu change) et `end` (ce que l'élève a
 * compris, six lignes).
 */
export function scenesC(ctx, O, QUIZ) {
const { E, clamp, show, scene } = ctx;
const { titre, lab, setFx } = O;

/* ---------- les pièges des copies ---------- */
scene("quiz", {
  p: { qi: 0, rv: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    this.big = lab(g, 500, 300, "", "rl-g s-ink", "middle", 36);
    this.sub = lab(g, 500, 356, "", "rl-l s-c", "middle", 26);
    this.r1 = lab(g, 500, 470, "", "rl-l s-ink", "middle", 26);
    this.r2 = lab(g, 500, 520, "", "rl-l s-a", "middle", 26);
  },
  render() {
    const i = clamp(Math.round(this.p.qi), 0, QUIZ.length - 1), q = QUIZ[i];
    this.ti.set(q.titre, q.tag);
    setFx(this.big, q.big); setFx(this.sub, q.sub); setFx(this.r1, q.r1); setFx(this.r2, q.r2);
    show(this.r1, this.p.rv); show(this.r2, clamp(this.p.rv * 2 - 1, 0, 1));
  },
});

/* ---------- ce que l'élève a compris ---------- */
scene("end", {
  p: { n: 0 },
  build(g) {
    titre(g, "Ce que tu as compris", "");
    const I = [
      ["Forcées : le circuit prend la fréquence de l’excitateur.", "Libres et entretenues : sa fréquence propre *N*_{0}."],
      ["*U* = *U*_{m}/√2 et *Z* = *U*/*I*, en ohms.", "Ne mêle jamais une valeur maximale et une valeur efficace."],
      ["|*φ*| = 2π*τ*/*T*, avec *τ* le décalage horaire.", "À *N*_{0}, *u* et *i* sont en phase : *τ* = 0."],
      ["Résonance à *N*_{0} = 1/(2π√(*LC*)) : *I* = *I*_{0}.", "*R* ne déplace pas *N*_{0} ; *Z*_{0} = *R* + *r*."],
      ["Bande passante à *I*_{0}/√2 ; *Q* = *N*_{0}/Δ*N*.", "*R* grande : *Q* petit, résonance floue."],
      ["*P* = *U*·*I*·cos *φ*, le facteur de puissance est cos *φ*.", "À la résonance, *P* = (*R* + *r*)·*I*^{2}."],
    ];
    this.items = I.map((l, i) => {
      const gg = E("g", {}, g), y = 150 + i * 86;
      lab(gg, 70, y + 12, String(i + 1), "rl-g s-ink", "start", 36);
      lab(gg, 125, y, l[0], "rl-l s-ink", "start", 26);
      lab(gg, 125, y + 34, l[1], "rl-s s-c", "start", 22);
      return gg;
    });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
