/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Ondes électromagnétiques et modulation d'amplitude », troisième partie : `quiz` (les copies du bilan : copie telle
 * quelle de la leçon sur le circuit RLC, seul le contenu change) et `end` (ce que l'élève a compris, six lignes).
 */
export function scenesC(ctx, O, QUIZ) {
const { E, clamp, show, scene } = ctx;
const { titre, lab, setFx } = O;

/* ---------- les copies du bilan ---------- */
scene("quiz", {
  p: { qi: 0, rv: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    this.big = lab(g, 500, 290, "", "rl-g s-ink", "middle", 34);
    this.sub = lab(g, 500, 350, "", "rl-l s-c", "middle", 26);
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
      ["Moduler en amplitude : *u*_{s} = *A*[1 + *m* cos(2π*f*_{s}*t*)] cos(2π*F*_{p}*t*).", "*A* = *kP*_{m}*U*_{0} ; *m* = *S*_{m}/*U*_{0} = (*U*_{max} − *U*_{min})/(*U*_{max} + *U*_{min})."],
      ["Bonne qualité : *m* < 1 et *F*_{p} ≫ *f*_{s}.", "Sinon l’enveloppe se replie, ou ne dessine plus *s*(*t*)."],
      ["Le spectre : *F*_{p} − *f*_{s}, *F*_{p}, *F*_{p} + *f*_{s}.", "Chaque station occupe une bande de largeur 2*f*_{s}."],
      ["Le circuit bouchon sélectionne : *N*_{0} = 1/(2π√(*LC*)).", "On accorde en changeant *C*."],
      ["La diode et *RC* détectent l’enveloppe : *T*_{p} ≪ *RC* < *T*_{s}.", "Aussi *T*_{p} ≪ *RC* ≪ *T*_{s}. Le condensateur en série ôte la continue."],
      ["Une onde électromagnétique : sans milieu, *c* = 3,00 × 10^{8} m·s^{−1}.", "Énergie sans matière ; même fréquence d’une antenne à l’autre."],
    ];
    this.items = I.map((l, i) => {
      const gg = E("g", {}, g), y = 150 + i * 90;
      lab(gg, 70, y + 12, String(i + 1), "rl-g s-ink", "start", 36);
      lab(gg, 125, y, l[0], "rl-l fin-l s-ink", "start", 26, 28);
      lab(gg, 125, y + 34, l[1], "rl-s fin-s s-c", "start", 22, 25);
      return gg;
    });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
