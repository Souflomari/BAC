/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Diviser, Bézout, Gauss », seconde partie : des lignes qui s'écrivent.
 *
 *   `lignes`  des lignes centrées, dévoilées une à une (copie adaptée de `table`, suites-scenes-b.js).
 *   `copie`   la copie de l'élève : une marge, des lignes alignées à gauche (copie adaptée de `bac`,
 *             transformations-non-totales-scenes-d.js).
 *   `end`     denombrement-scenes-b.js.
 * L : les lignes ; n : combien sont écrites (il glisse, elles paraissent l'une après l'autre) ; une ligne qui commence par « ! »
 * est mise en valeur ; barre : le rang de la ligne à barrer, ba : le trait. Avant une réponse, n s'arrête avant la ligne cherchée.
 */
const RANGS = 7;
export function scenesB(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => v.toFixed(1), u01 = (v) => clamp(v, 0, 1);

  const feuille = (copie) => ({
    p: { L: [], n: 0, barre: -1, ba: 0, ti: "", su: "" },
    build(g) {
      this.T = copie ? titre(g, "", "", 122, "start") : titre(g, "", "");
      if (copie) this.M = E("line", { x1: 96, x2: 96, y1: 140, y2: 560, class: "k-a", "stroke-width": 2.5 }, g);
      this.L = Array.from({ length: RANGS }, () => fx(g, copie ? 122 : 500, 0, "", "s-ink ab-f", copie ? "start" : "middle", 36));
      this.B = E("line", { class: "k-a", "stroke-width": 5, "stroke-linecap": "round" }, g);
    },
    render() {
      const p = this.p, N = p.L.length, pas = copie ? 72 : 80, y0 = copie ? 186 : Math.max(180, 326 - ((Math.max(N, 3) - 1) * pas) / 2);
      this.T.set(p.ti, p.su);
      if (copie) this.M.setAttribute("y2", y0 + (Math.max(N, 4) - 1) * pas + 34);
      this.L.forEach((t, i) => {
        const s = p.L[i] || "", o = u01(p.n - i), fort = s[0] === "!";
        t.setAttribute("y", f1(y0 + i * pas)); t.setAttribute("class", `${fort ? "s-a" : "s-ink"} ab-f`); setFx(t, fort ? s.slice(1) : s);
        show(t, o); t.setAttribute("transform", `translate(${f1((1 - o) * -14)} 0)`);
      });
      const r = Math.round(p.barre), on = r >= 0 && p.ba > 0.02; show(this.B, on ? 1 : 0);
      if (on) { const b = this.L[r].getBBox(), y = y0 + r * pas - 11; this.B.setAttribute("x1", f1(b.x)); this.B.setAttribute("x2", f1(b.x + b.width * u01(p.ba))); this.B.setAttribute("y1", y); this.B.setAttribute("y2", y); }
    },
  });
  scene("lignes", feuille(false));
  scene("copie", feuille(true));

  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 70, 92, "Ce que tu sais faire", "s-ink ab-f", "start", 38);
      const I = [["Garder un reste", "même reste : *a* ≡ *b* [*n*]"], ["Remonter Euclide", "*au* + *bv* = *a* ∧ *b* : d’où l’inverse, et Gauss"],
        ["Résoudre *ax* + *by* = *c*", "une solution, on soustrait, Gauss, réciproque"], ["Écrire une preuve", "on suppose, or, donc, réciproquement"]];
      this.it = I.map(([a, b], i) => { const G = E("g", {}, g), y = 172 + i * 108; fx(G, 70, y, String(i + 1), "s-a ab-f", "start", 40); fx(G, 124, y, a, "s-ink ab-f", "start", 36); fx(G, 124, y + 42, b, "s-dim ab-p", "start", 31); return G; });
    },
    render() { this.it.forEach((G, i) => { const o = u01(this.p.n - i); G.style.opacity = o; G.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
