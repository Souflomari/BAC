/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Satellites et planètes », deuxième partie : `droite` (T² en fonction de r³, grille copiée de celle des
 * « Lois de Newton »), `quiz` (les copies fautives du bilan) et `end` (ce que l'élève a compris, sept lignes), copiées
 * telles quelles de « La particule chargée » : seuls les contenus changent.
 */
import { PENTE, POINTS, fr } from "./satellites-outils";
import { outilsDessin } from "./mouvement-plan-dessin";

export function scenesB(ctx, O, QUIZ, FIN) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;
  const { L, setL } = outilsDessin(ctx);

  /* cinq satellites de la Terre : r³ en 10²⁰ m³, T² en 10⁷ s² */
  scene("droite", {
    p: { line: 0 },
    build(g) {
      const X0 = 150, X1 = 900, Y0 = 570, Y1 = 170, X = (v) => X0 + (v / 12) * (X1 - X0), Y = (v) => Y0 - (v / 12) * (Y0 - Y1);
      titre(g, "Cinq satellites de la Terre", "chaque point : un satellite");
      for (let i = 1; i <= 12; i++) { L(g, "k-dim", 1.3, X(i), Y0, X(i), Y1).style.opacity = 0.4; L(g, "k-dim", 1.3, X0, Y(i), X1, Y(i)).style.opacity = 0.4; }
      L(g, "k-ink", 3, X0, Y0, X1 + 14, Y0); L(g, "k-ink", 3, X0, Y0, X0, Y1 - 14);
      for (let i = 0; i <= 12; i += 4) { lab(g, X(i), Y0 + 34, fr(i, 0), "nw-s s-ink", "middle"); if (i) lab(g, X0 - 14, Y(i) + 9, fr(i, 0), "nw-s s-ink", "end"); }
      lab(g, X1 + 14, Y0 + 72, "*r*³ (10^{20} m³)", "nw-l s-ink", "end"); lab(g, X0 - 60, Y1 - 34, "*T*² (10^{7} s²)", "nw-l s-ink");
      this.l = L(g, "k-a", 4, X(0), Y(0), X(0), Y(0)); this.fin = [X, Y];
      POINTS.forEach(([a, b]) => E("circle", { cx: X(a), cy: Y(b), r: 10, class: "s-ink" }, g));
    },
    render() { const [X, Y] = this.fin, u = 11.6 * this.p.line; setL(this.l, X(0), Y(0), X(u), Y(u * PENTE * 1e13)); this.l.style.opacity = u > 0 ? 1 : 0; },
  });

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
        const gg = E("g", {}, g), y = 134 + i * 76;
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
