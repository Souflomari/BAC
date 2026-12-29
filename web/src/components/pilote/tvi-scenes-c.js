/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le théorème des valeurs intermédiaires », dernière partie : `quiz` (les trois copies fautives du
 * bilan : la copie s'affiche, la correction paraît après la réponse) et `end` (ce que tu as compris). Copies
 * adaptées de celles de la leçon « Les limites ». Aucune couleur écrite en dur : les classes de pilote.css
 * seulement.
 */
export function scenesC(ctx, O, COPIES) {
const { E, clamp, show, scene } = ctx;
const { fx, setFx } = O;

/* ---------- trois copies ---------- */
scene("quiz", {
  p: { qi: 0, rv: 0 },
  build(g) {
    // quatre lignes courtes pour la copie : au téléphone, la copie se lit à 17 px (tvi.css, .tv-quiz)
    g = E("g", { class: "tv-quiz" }, g);
    this.tag = fx(g, 500, 180, "", "t-sous", "middle");
    this.big = [0, 1, 2, 3].map((i) => fx(g, 500, 250 + i * 56, "", "t-big2 s-ink", "middle"));
    this.ls = [0, 1, 2].map((i) => fx(g, 500, 490 + i * 54, "", "t-lab2 s-a", "middle"));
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
    const I = [["Continue sur un intervalle : une courbe d’un seul trait.", "Les fonctions usuelles et leurs opérations le sont."],
      ["*f* continue sur [*a* ; *b*] : toute valeur entre *f*(*a*) et *f*(*b*) est prise", "au moins une fois, dans un ordre ou dans l’autre."],
      ["Hors de ces valeurs, le théorème ne garantit rien.", "Elles peuvent être prises, rien ne l’impose."],
      ["Strictement monotone : une seule fois.", "Le théorème donne l’existence, la monotonie l’unicité."],
      ["L’image : [*f*(*a*) ; *f*(*b*)] ou [*f*(*b*) ; *f*(*a*)] selon le sens.", "Sans monotonie : minimum et maximum ; bornes ouvertes : limites."],
      ["*f*(*x*) = *x* : on étudie *f*(*x*) − *x*.", "Le signe de part et d’autre de α suit le sens de variation."],
      ["En SM, la dichotomie garde la moitié où le signe change.", "Chaque coupe divise la largeur par 2."]];
    this.items = I.map((l, i) => { const gg = E("g", {}, g), y = 160 + i * 74; E("text", { x: 90, y: y + 8, class: "t-cle s-a", text: String(i + 1) }, gg); fx(gg, 140, y, l[0], "t-lab2 s-ink"); fx(gg, 140, y + 30, l[1], "t-lab s-dim"); return gg; });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
