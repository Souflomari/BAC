/* eslint-disable */
// @ts-nocheck
/**
 * Scène de « La biométrie » (V3), fin de leçon : `end`, le bilan en cinq lignes (copie de `end` de la leçon
 * sur la génétique humaine). Le texte vient de `FIN` (biometrie-outils.js n'a aucun nombre à y mettre).
 */
export const FIN = [
  ["La variable dit comment la représenter.", "Par sauts : valeur par valeur. Sans sauts : en classes."],
  ["Le polygone relie les centres des classes.", "Le point d’une classe est à son milieu."],
  ["Un lot : où il se tient, combien il s’étale.", "x̄ = Σfᵢxᵢ / Σfᵢ ; σ = √V."],
  ["Deux sommets : courbe bimodale, population hétérogène.", "Un seul sommet : unimodale, homogène."],
  ["La sélection n’agit que sur ce qui s’hérite.", "Règle de la leçon : un décalage petit devant σ ne compte pas."],
];

export function scenesC(ctx, O) {
  const { E, clamp, scene } = ctx;
  const { fx } = O;

  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 90, 96, "Ce que tu as compris", "t-titre s-ink", "start");
      this.items = FIN.map((l, i) => {
        const gg = E("g", {}, g), y = 190 + i * 100;
        E("text", { x: 90, y: y + 14, class: "t-cle s-ink", text: String(i + 1) }, gg);
        fx(gg, 140, y, l[0], i === FIN.length - 1 ? "t-lab2 s-a" : "t-lab2 s-ink", "start"); fx(gg, 140, y + 32, l[1], "t-lab2 s-dim bi-fin2", "start");
        return gg;
      });
    },
    render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
