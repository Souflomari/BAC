/* eslint-disable */
// @ts-nocheck
/**
 * Scène de « La biométrie » (V3), deuxième partie : `table`, le tableau d'un lot (copié de `table` de
 * dosage-scenes-c.js : grille, cases révélées une à une, une ligne surlignée).
 *
 * Colonnes : xᵢ, fᵢ, fᵢxᵢ, (xᵢ − x̄)², fᵢ(xᵢ − x̄)² ; ligne Σ. Tout vient de biometrie-outils.js.
 *   jeu    le jeu du tableau
 *   cols   0 → 5 : les colonnes arrivent une à une
 *   sum    0 → 3 : la ligne Σ arrive case par case (Σfᵢ, puis Σfᵢxᵢ, puis Σfᵢ(xᵢ − x̄)²)
 *   res    0 → 3 : x̄, puis V, puis σ, écrits sous le tableau
 *   fx     la ligne surlignée (−1 : aucune)
 *   src    la ligne de provenance sous le titre (« lot d'étude, données inventées »)
 */
import { JEU, ST, fr, ent, frT, xb, sg, vr } from "./biometrie-outils.js";

const BORD = [40, 158, 276, 453, 677, 960];
const CX = BORD.slice(0, 5).map((a, i) => (a + BORD[i + 1]) / 2);
const Y0 = 140, HH = 52, RH = 44;

export function scenesB(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;

  scene("table", {
    p: { jeu: "D", cols: 2, sum: 0, res: 0, fx: -1, src: "", tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      this.cols = [];
      this.tg = E("g", {}, g);
      const tete = ["*x*_{i}", "*f*_{i}", "*f*_{i}*x*_{i}", "(*x*_{i} − *x̄*)^{2}", "*f*_{i}(*x*_{i} − *x̄*)^{2}"];
      for (let c = 0; c < 5; c++) {
        const gg = E("g", {}, this.tg);
        E("rect", { x: BORD[c], y: Y0, width: BORD[c + 1] - BORD[c], height: HH, class: "cell" }, gg);
        fx(gg, CX[c], Y0 + 34, tete[c], "t-lab2 s-ink bi-tab", "middle");
        const cel = [];
        for (let r = 0; r < 8; r++) {
          const y = Y0 + HH + r * RH, rect = E("rect", { x: BORD[c], y, width: BORD[c + 1] - BORD[c], height: RH, class: "cell" }, gg);
          cel.push({ rect, t: fx(gg, CX[c], y + 30, "", "t-lab s-ink bi-tab", "middle") });
        }
        const rs = E("rect", { x: BORD[c], y: 0, width: BORD[c + 1] - BORD[c], height: RH, class: "cell" }, gg), st = fx(gg, CX[c], 0, "", "t-lab2 s-a bi-tab", "middle");
        this.cols.push({ g: gg, cel, rs, st });
      }
      this.res = [0, 1, 2].map(() => fx(g, 100, 0, "", "t-lab2 s-ink bi-tab", "start"));
      this.srcT = fx(g, 500, 116, "", "t-sous", "middle");
    },
    render() {
      const p = this.p, J = JEU[p.jeu], S = ST[p.jeu], n = J.P.length;
      this.ti.set(p.tit, p.sub);
      // le tableau reste centré : ses colonnes visibles se partagent la largeur, la bordure droite suit `cols`
      const nc = clamp(p.cols, 0, 5), k = Math.min(4, Math.floor(nc)), droite = BORD[k] + (nc - k) * (BORD[k + 1] - BORD[k]), dx = 500 - (BORD[0] + Math.max(droite, BORD[1])) / 2;
      this.tg.setAttribute("transform", `translate(${dx.toFixed(1)} 0)`);
      const yS = Y0 + HH + n * RH;
      const cellule = (c, [x, e]) => [ent(x), ent(e), ent(x * e), frT((x - S.xbar) ** 2), frT(e * (x - S.xbar) ** 2)][c];
      const sigma = [null, ent(S.N), ent(S.S1), null, frT(S.SC)], rang = [-1, 0, 1, -1, 2];
      this.cols.forEach((C, c) => {
        show(C.g, clamp(p.cols - c, 0, 1));
        C.cel.forEach((x, r) => {
          const ok = r < n;
          show(x.rect, ok ? 1 : 0); show(x.t, ok ? 1 : 0);
          if (!ok) return;
          setFx(x.t, cellule(c, J.P[r])); x.rect.setAttribute("class", r === Math.round(p.fx) ? "cell hl-a" : "cell");
        });
        C.rs.setAttribute("y", yS); C.st.setAttribute("y", yS + 31);
        const o = c === 0 ? clamp(p.sum, 0, 1) : sigma[c] != null ? clamp(p.sum - rang[c], 0, 1) : clamp(p.sum - 2, 0, 1) * 0;
        setFx(C.st, c === 0 ? "Σ" : sigma[c] || ""); show(C.rs, c === 0 ? clamp(p.sum, 0, 1) : c === 3 ? clamp(p.sum - 2, 0, 1) : o); show(C.st, o);
      });
      const L = [
        `*x̄* = ${ent(S.S1)} / ${ent(S.N)} = ${xb(p.jeu)}`,
        `*V* = ${frT(S.SC)} / ${ent(S.N)} = ${vr(p.jeu)}`,
        `σ = √*V* ≈ ${sg(p.jeu)}`,
      ];
      this.res.forEach((t, i) => { setFx(t, L[i]); t.setAttribute("x", (BORD[0] + dx).toFixed(1)); t.setAttribute("y", yS + RH + 38 + i * 40); show(t, clamp(p.res - i, 0, 1)); });
      setFx(this.srcT, p.src || ""); show(this.srcT, p.src ? 1 : 0);
    },
  });
}
