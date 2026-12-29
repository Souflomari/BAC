/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Mouvement plan : le projectile », troisième partie : `quiz` (les copies fautives du bilan) et `end`
 * (ce que l'élève a compris, six lignes), copiées telles quelles de « Les lois de Newton » : seuls les contenus changent.
 */
export function scenesC(ctx, O, QUIZ, FIN) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;

  scene("quiz", {
    p: { qi: 0, rv: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      this.big = lab(g, 500, 290, "", "nw-g s-ink", "middle", 34);
      this.sub = lab(g, 500, 350, "", "nw-l s-ink", "middle", 28);
      this.r1 = lab(g, 500, 465, "", "nw-l s-ink", "middle", 26);
      this.r2 = lab(g, 500, 518, "", "nw-l s-a", "middle", 26);
    },
    render() {
      const i = clamp(Math.round(this.p.qi), 0, QUIZ.length - 1), q = QUIZ[i];
      this.ti.set(q.titre, q.tag);
      setFx(this.big, q.big); setFx(this.sub, q.sub); setFx(this.r1, q.r1); setFx(this.r2, q.r2);
      show(this.r1, this.p.rv); show(this.r2, clamp(this.p.rv * 2 - 1, 0, 1));
    },
  });

  scene("end", {
    p: { n: 0 },
    build(g) {
      titre(g, "Ce que tu as compris", "");
      this.items = FIN.map((l, i) => {
        const gg = E("g", {}, g), y = 150 + i * 84;
        lab(gg, 56, y + 8, String(i + 1), "nw-g s-ink", "start", 30);
        lab(gg, 100, y, l[0], "nw-l s-ink", "start", 24);
        lab(gg, 100, y + 32, l[1], "nw-s s-c", "start", 22);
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
