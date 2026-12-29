/* eslint-disable */
// @ts-nocheck
/**
 * Scène de « Génétique des populations » : `rencontre`, l'échiquier de la population. Copie ADAPTÉE de la scène
 * du même nom de « Les lois statistiques de la transmission des caractères » (transmission-scenes-d.js) : les
 * gamètes glissent des bords vers la case, le génotype naît de leur rencontre, le bilan se remplit.
 * Ce qui change dans la copie (plan §3.2) : les données viennent de `ECH` (genetique-populations-outils.js) ; la
 * fraction d'une case ne s'écrit que dans les cases REMPLIES ; la barre du bilan est pondérée par le poids des
 * cases ; trois classes (B//B, B//b, b//b) ou deux ([B], [b]) ; quand les cases sont vides (`gen1`), la barre lit
 * ses parts dans `ECH.gen1.barre` (la génération précédente).
 *
 * Paramètres :
 *   cas   « mendel » (B//b × B//b : ¼ par case), « pop » (p², pq, pq, q²) ou « gen1 » (les cases restent vides :
 *         la génération suivante)
 *   h0, h1, hq   l'opacité de la couche d'en-têtes : ½ (mendel), p et q (ou p' et q' en gen1), « ? »
 *   fill, c0…c3  le remplissage dans l'ordre (fill = 3,5 : la quatrième case à mi-course), ou une case à part ;
 *                man 1 : une case déjà remplie par l'élève (`manual`) compte pour née
 *   wl    1 : le poids de chaque case remplie ; phe 1 : la barre du bilan ; ph2 1 : la barre en deux classes
 *   cls   un génotype : ses cases s'allument, les autres se grisent
 *   ti, su   le titre et le sous-titre
 * Chaque case a sa progression t, de 0 à 1 : 0 → 0,62 les gamètes glissent ; 0,62 → 0,78 ils se rapprochent,
 * sans se recouvrir ; 0,72 → 0,84 ils s'effacent ; 0,84 → 1 le génotype naît. Ce que la scène cache jusqu'à la réponse : le génotype et le poids d'une case non
 * remplie, les poids (`wl` 0), la barre (`phe` 0), les en-têtes de la génération suivante (`hq`).
 * Couleurs : des classes seulement ; le rouge n'est donné qu'au gamète en route et à l'en-tête qui le porte.
 */
import { ECH, GEN, fl } from "./genetique-populations-outils";

export function scenesA(ctx, O) {
  const { E, lerp, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const lisse = (t) => t * t * (3 - 2 * t);
  const f1 = (v) => v.toFixed(1);
  const GX = 270, GY = 235, CW = 270, CH = 150;                // la grille : son coin, la taille d'une case
  const HX = 255;                                              // la colonne des en-têtes de lignes (ancrés à droite)
  const BX = GX, BY = 592, BW = CW * 2, BH = 36;               // la barre du bilan
  const YG = 210;                                              // la ligne des gamètes en tête de colonne
  const cxOf = (ci) => GX + ci * CW + CW / 2, cyOf = (ri) => GY + ri * CH + CH / 2;
  const L = ECH.lettres, gam = (i) => `${L[i]}/`;
  const CAS = { mendel: ECH.mendel, pop: ECH.pop, gen1: ECH.gen1 };
  const CLR = ["reg f-b", "reg f-c", "reg f-a"];

  scene("rencontre", {
    p: { cas: "pop", h0: 0, h1: 1, hq: 0, fill: 0, c0: 0, c1: 0, c2: 0, c3: 0, man: 0, phe: 0, ph2: 0, wl: 0, cls: "", ti: "L’échiquier de la population", su: "génération 0 → génération 1" },
    manual: new Set(), onCell: null,
    build(g) {
      this.t = titre(g, "", "");
      // les en-têtes : trois couches de proportions (½ ; p et q ; « ? »), puis le gamète
      const couche = (x, y, anchor) => [0, 1, 2].map(() => fx(g, x, y, "", "t-lab2 s-c", anchor, 28));
      this.colH = [0, 1].map((ci) => ({ a: couche(cxOf(ci), 170, "middle"), b: fx(g, cxOf(ci), YG, gam(ci), "t-big2 s-ink", "middle", 34) }));
      this.rowH = [0, 1].map((ri) => ({ a: couche(HX, cyOf(ri) - 2, "end"), b: fx(g, HX, cyOf(ri) + 34, gam(ri), "t-big2 s-ink", "end", 34) }));
      // les cases
      this.cells = ECH.pop.cells.map((x, i) => {
        const cg = E("g", { style: "cursor:pointer" }, g);
        const r = E("rect", { x: f1(GX + x.ci * CW + 2), y: f1(GY + x.ri * CH + 2), width: CW - 4, height: CH - 4, rx: 6, class: "cell" }, cg);
        cg.addEventListener("click", () => { this.onCell && this.onCell(i); });
        const cx = cxOf(x.ci);
        return { g: cg, r, geno: fx(cg, cx, 0, "", "t-big2 s-ink", "middle", 34), w: fx(cg, cx, 0, "", "t-lab2 s-ink", "middle", 28) };
      });
      // la barre du bilan : trois segments ; le contour par-dessus ; deux lignes d'étiquette sous chaque segment
      this.bar = E("g", {}, g);
      this.seg = [0, 1, 2].map((k) => E("rect", { y: BY, height: BH, class: CLR[k] }, this.bar));
      this.sep = [0, 1].map(() => E("line", { y1: BY, y2: BY + BH, class: "k-ink", "stroke-width": 1.5 }, this.bar));
      E("rect", { x: BX, y: BY, width: BW, height: BH, class: "k-ink nofill", "stroke-width": 2 }, this.bar);
      this.cl = [0, 1, 2].map(() => ({ a: fx(this.bar, 0, BY + BH + 36, "", "t-lab2 s-ink", "middle", 28), b: fx(this.bar, 0, BY + BH + 70, "", "t-lab2 s-ink", "middle", 28) }));
      // les gamètes en route, par-dessus tout : celui de la colonne, celui de la ligne
      this.fl = ECH.pop.cells.map((x) => ({ c: fx(g, cxOf(x.ci), YG, gam(x.ci), "t-big2 s-a", "middle", 34), r: fx(g, HX - 20, cyOf(x.ri) + 34, gam(x.ri), "t-big2 s-a", "middle", 34) }));
    },
    render() {
      const p = this.p, ph = clamp(p.phe, 0, 1), wl = clamp(p.wl, 0, 1), man = clamp(p.man, 0, 1), vide = p.cas === "gen1";
      const D = vide ? ECH.pop : CAS[p.cas] || ECH.pop;
      this.t.set(p.ti, p.su);
      const prog = D.cells.map((_, i) => (vide ? 0 : Math.max(clamp(p.fill - i, 0, 1), clamp(p["c" + i], 0, 1), this.manual.has(i) ? man : 0)));
      const actCol = new Set(), actRow = new Set();
      const x3 = [0, 0, 0], fait = [0, 0, 0], tot = [0, 0, 0];
      D.cells.forEach((x, i) => {
        const t = prog[i], c = this.cells[i], f = this.fl[i];
        const glide = lisse(clamp(t / 0.62, 0, 1)), merge = lisse(clamp((t - 0.62) / 0.16, 0, 1)), fond = lisse(clamp((t - 0.72) / 0.12, 0, 1)), born = lisse(clamp((t - 0.84) / 0.16, 0, 1));
        const cx = cxOf(x.ci), cy = cyOf(x.ri);
        const nee = t > 0.9, hl = !!p.cls && x.geno === p.cls && nee;
        c.r.setAttribute("class", `cell${hl ? " hl-a" : ""}`);
        c.g.style.opacity = p.cls && !hl && nee ? 0.6 : 1;
        // les gamètes : de leurs en-têtes jusqu'au-dessus et en dessous du centre, puis l'un contre l'autre
        const yc = lerp(lerp(YG, cy - 30, glide), cy - 10, merge), yr = lerp(cy + 34, cy + 28, merge), xr = lerp(HX - 20, cx, glide);
        // en route vers la seconde colonne ou la seconde ligne, le gamète contourne le contenu de la case traversée
        const arc = Math.sin(Math.PI * glide);
        f.c.setAttribute("x", f1(cx + (x.ri ? 80 * arc : 0))); f.c.setAttribute("y", f1(yc));
        f.r.setAttribute("x", f1(xr)); f.r.setAttribute("y", f1(yr + (x.ci ? 30 * arc : 0)));
        const vol = t > 0.001 ? 1 - fond : 0;
        show(f.c, vol); show(f.r, vol);
        if (t > 0.001 && t < 0.85) { actCol.add(x.ci); actRow.add(x.ri); }
        // le génotype naît de la rencontre ; le poids se pose dessous, seulement dans une case remplie
        const nl = 1 + wl, y0 = (j) => cy + (j - (nl - 1) / 2) * 44 + 10;
        setFx(c.geno, t > 0.001 ? x.geno : "", 34); setFx(c.w, t > 0.001 ? x.wl : "", 28);
        c.geno.setAttribute("y", f1(y0(0))); c.w.setAttribute("y", f1(y0(1)));
        show(c.geno, born); show(c.w, born * wl);
        x3[x.k] += x.w * born; tot[x.k] += 1; if (born > 0.99) fait[x.k] += 1;
      });
      // les en-têtes : trois couches ; la couche des proportions de la génération suivante dit p' et q' quand elle est dévoilée
      const op = [p.h0, p.h1, p.hq].map((v) => clamp(v, 0, 1));
      const txt = (ci) => [ECH.mendel.entetes[ci], (vide ? ECH.gen1 : ECH.pop).entetes[ci], ECH.hdQ[ci]];
      [this.colH, this.rowH].forEach((H) => H.forEach((h, ci) => {
        h.a.forEach((t, k) => { setFx(t, txt(ci)[k], 28); show(t, op[k]); });
        h.b.setAttribute("class", `t-big2 ${(H === this.colH ? actCol : actRow).has(ci) ? "s-a" : "s-ink"}`);
      }));
      // la barre du bilan : les parts des cases nées (ou, cases vides, celles de la génération précédente)
      const part = vide ? ECH.gen1.barre : x3, ok = vide ? [1, 1, 1] : fait.map((n, k) => (tot[k] > 0 && n >= tot[k] ? 1 : 0));
      const deux = clamp(p.ph2, 0, 1) > 0.5;
      const w = part.map((v) => v * BW * ph);
      let x = BX;
      this.seg.forEach((r, k) => {
        r.setAttribute("x", f1(x)); r.setAttribute("width", f1(w[k])); x += w[k];
        r.setAttribute("class", deux && k === 1 ? CLR[0] : CLR[k]);
      });
      // les traits qui séparent les classes (celui qui sépare B//B de B//b disparaît quand les deux ne font plus qu'[B])
      this.sep.forEach((l, k) => { const xk = BX + w.slice(0, k + 1).reduce((a, b) => a + b, 0); l.setAttribute("x1", f1(xk)); l.setAttribute("x2", f1(xk)); show(l, (k === 0 && deux ? 0 : 1) * (w[k] > 1 && w[k + 1] > 1 ? 1 : 0)); });
      show(this.bar, ph);
      const lab = deux
        ? [{ k0: 0, k1: 1, a: "[B]", v: part[0] + part[1], ok: ok[0] && ok[1], hl: "B//B" }, null, { k0: 2, k1: 2, a: "[b]", v: part[2], ok: ok[2], hl: "b//b" }]
        : [0, 1, 2].map((k) => ({ k0: k, k1: k, a: GEN[k], v: part[k], ok: ok[k], hl: GEN[k] }));
      lab.forEach((l, s) => {
        const c = this.cl[s];
        if (!l) { show(c.a, 0); show(c.b, 0); return; }
        const x0 = BX + w.slice(0, l.k0).reduce((a, b) => a + b, 0), x1 = x0 + w.slice(l.k0, l.k1 + 1).reduce((a, b) => a + b, 0);
        const cl = `t-lab2 ${p.cls && (l.hl === p.cls || (deux && p.cls === "b//b" && s === 2)) ? "s-a" : "s-ink"}`;
        setFx(c.a, l.a, 28); setFx(c.b, fl(l.v), 28);
        [c.a, c.b].forEach((t) => { t.setAttribute("x", f1((x0 + x1) / 2)); t.setAttribute("class", cl); });
        show(c.a, ph * l.ok); show(c.b, ph * l.ok);
      });
    },
  });
}
