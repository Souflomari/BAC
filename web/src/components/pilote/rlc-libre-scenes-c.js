/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le circuit RLC série : oscillations libres », troisième partie : `quiz` (les pièges des copies, copie
 * telle quelle de la leçon sur le dipôle RL : seul le contenu change) et `end` (ce que l'élève a compris, six lignes).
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
      ["Chacun garde ce qu’il a : *u*_{C} et *i* sont continues.", "Condensateur vide, la bobine recharge à l’envers."],
      ["*i* = 0 quand *u*_{C} est extrémale, et l’inverse.", "*u*_{C} et *i* sont en quadrature : quand l’une est au sommet, l’autre est nulle."],
      ["*T*_{0} = 2π√(*LC*) : ni *U*_{0}, ni *R*.", "*u*_{C} = *U*_{0} cos(2π*t*/*T*_{0} + *φ*) vérifie l’équation sans résistance."],
      ["*E*_{t} = ½ *C* *u*_{C}^{2} + ½ *L* *i*^{2}.", "Constante sans résistance ; *E*_{e} a pour période *T*_{0}/2."],
      ["d*E*_{t}/d*t* = −(*R* + *r*) *i*^{2}.", "Trois régimes : périodique, pseudo-périodique, apériodique."],
      ["Entretien : *u*_{G} = *k* *i*, avec *k* = *R* + *r*.", "Le générateur rend l’énergie dissipée ; il ne fixe pas le rythme."],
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
