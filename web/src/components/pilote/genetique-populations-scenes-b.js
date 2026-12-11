/* eslint-disable */
// @ts-nocheck
/**
 * Scène de « Génétique des populations » : `effectifs`, un tableau de nombres que l'élève lit, puis complète.
 * Copie ADAPTÉE de la scène `table` de « La méiose, la fécondation et les brassages » (meiose-scenes-b.js) :
 * lignes = génotypes (ou classes, ou populations), colonnes nommées ; une colonne se dévoile après l'autre, une
 * ligne après l'autre ; une ligne peut être encadrée. Tout nombre est lu dans `TAB[...]`
 * (genetique-populations-outils.js) : rien n'est écrit ici.
 *
 * Paramètres :
 *   tab    la clé de `TAB` ; cols : la liste des colonnes de l'étape (dans l'ordre) ; nc : le nombre de colonnes
 *          de la mise en page (animé : les colonnes glissent d'une étape à l'autre)
 *   vis    le nombre de colonnes visibles (colonne par colonne, fondu) ; rows : le nombre de lignes visibles
 *   hot    les lignes encadrées ; hl : l'opacité du cadre ; ft : l'opacité de la ligne de pied (`TAB[tab].foot`)
 *   ti, su, src   le titre, le sous-titre, la ligne de source (« population d'étude, inventée »)
 * Ce que la scène cache jusqu'à la réponse : toute colonne hors `vis`, toute ligne hors `rows`, tout écart.
 * Couleurs : des classes seulement.
 */
import { TAB } from "./genetique-populations-outils";

export function scenesB(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const MAXC = 3, MAXR = 6;
  const LX = 60;                       // le libellé d'une ligne : son bord gauche
  const X0 = 400, X1 = 960;            // la zone des colonnes
  const Y0 = 266, DY = 70;             // le centre de la première ligne, le pas
  const f1 = (v) => Number(v).toFixed(1);

  scene("effectifs", {
    p: { tab: "vide", cols: [], nc: 1, vis: 0, rows: 0, hot: null, hl: 0, ft: 0, ti: "", su: "", src: "" },
    build(g) {
      this.t = titre(g, "", "");
      this.srcT = fx(g, 500, 124, "", "t-sous", "middle");
      this.cadres = Array.from({ length: MAXR }, (_, i) => E("rect", { x: 40, y: Y0 - 38 + i * DY, width: 920, height: 64, rx: 4, class: "reg f-a" }, g));
      this.rule = E("line", { x1: 40, x2: 960, y1: 212, y2: 212, class: "k-ink", "stroke-width": 1.5 }, g);
      this.seps = Array.from({ length: MAXR }, (_, i) => E("line", { x1: 40, x2: 960, y1: Y0 + 30 + i * DY, y2: Y0 + 30 + i * DY, class: "k-line", "stroke-width": 1 }, g));
      this.hd = Array.from({ length: MAXC }, () => [fx(g, 0, 172, "", "t-lab2 s-c", "middle", 24), fx(g, 0, 200, "", "t-lab2 s-c", "middle", 24)]);
      this.rl = Array.from({ length: MAXR }, (_, i) => fx(g, LX, Y0 + 10 + i * DY, "", "t-big s-ink", "start", 30));
      this.cell = Array.from({ length: MAXR }, (_, i) => Array.from({ length: MAXC }, () => fx(g, 0, Y0 + 10 + i * DY, "", "t-big2 s-ink", "middle", 30)));
      this.foot = fx(g, 500, 690, "", "t-lab2 s-a", "middle", 28);
    },
    render() {
      const p = this.p, T = TAB[p.tab] || TAB.vide, cols = p.cols || [], vis = Math.max(0, p.vis);
      this.t.set(p.ti, p.su);
      setFx(this.srcT, p.src || "");
      const nc = Math.max(1, p.nc), w = (X1 - X0) / nc, cx = (j) => X0 + (j + 0.5) * w;
      this.hd.forEach(([a, b], j) => {
        const h = T.cols[cols[j]] || [];
        setFx(a, h[0] || "", 24); setFx(b, h[1] || "", 24);
        [a, b].forEach((t) => t.setAttribute("x", f1(cx(j))));
        const o = clamp(vis - j, 0, 1);
        show(a, o); show(b, o);
      });
      show(this.rule, cols.length ? clamp(p.rows, 0, 1) : 0);
      for (let i = 0; i < MAXR; i++) {
        const r = T.rows[i], o = r ? clamp(p.rows - i, 0, 1) : 0;
        setFx(this.rl[i], r ? r.l : "", 30);
        show(this.rl[i], o);
        show(this.seps[i], o);
        this.cell[i].forEach((t, j) => {
          const k = cols[j];
          setFx(t, r && k && r[k] != null ? r[k] : "", 30);
          t.setAttribute("x", f1(cx(j)));
          show(t, o * clamp(vis - j, 0, 1));
        });
        show(this.cadres[i], Array.isArray(p.hot) && p.hot.includes(i) ? clamp(p.hl, 0, 1) * o : 0);
      }
      setFx(this.foot, T.foot || "", 28);
      show(this.foot, clamp(p.ft, 0, 1));
    },
  });
}
