/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L'information génétique : mitose, ADN, réplication », troisième partie :
 *   · `table`   : un document de la leçon (une algue, des souris, un extrait, un virus, un colorant, des chromosomes),
 *     en lignes courtes révélées une à une, la colonne « ce qu'on voit » cachée jusqu'à la réponse ;
 *   · `nucleo`  : le nucléotide et les quatre bases (copie de la scène du pilote `expression-genetique`) ;
 *   · `replic`  : une molécule d'ADN, un brin complémentaire, la copie (deux ADN polymérases), les trois modèles ;
 *   · `densite` : la bande de lecture de la densité de l'ADN, une rangée par génération (Meselson et Stahl).
 * Les positions sont calculées ; les nombres sortent de mitose-adn-outils.js. Aucune couleur écrite en dur.
 */
import { DOCS, SEQ, NSEQ, comp, bandes, posBande, clamp } from "./mitose-adn-outils";

const lerp = (a, b, t) => a + (b - a) * t;
const f1 = (v) => Number(v).toFixed(1);
const pentagone = (cx, cy, r) => { let d = ""; for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5; d += (k ? "L" : "M") + (cx + r * Math.cos(a)).toFixed(1) + " " + (cy + r * Math.sin(a)).toFixed(1); } return d + "Z"; };

/** Les trois modèles de copie, dessinés en barres : la molécule mère à gauche, les deux filles à droite. Rend les groupes. */
export function dessinerModele(E, parent, modele, { x = 60, y = 380, w = 220, h = 16, pas = 26, ecartF = 110, petit = false } = {}) {
  const bar = (x0, y0, ww, k) => E("rect", { x: f1(x0), y: f1(y0 - h / 2), width: f1(ww), height: h, rx: 3, class: k }, parent);
  const A = "s-ink", B = "s-a";
  const molecule = (xx, yy, a, b) => { // a, b : une liste de classes par segment, pour chaque brin
    [a, b].forEach((segs, j) => segs.forEach((k, i) => bar(xx + (w * i) / segs.length, yy + (j ? pas / 2 : -pas / 2), w / segs.length, k)));
  };
  if (!petit) molecule(x, y, [A], [A]);
  const xf = petit ? x : x + w + ecartF, yf = petit ? y : y;
  const d1 = petit ? y - 3 * pas / 2 : y - ecartF - 20, d2 = petit ? y + 3 * pas / 2 : y + ecartF + 20;
  if (modele === "conservatif") { molecule(xf, d1, [A], [A]); molecule(xf, d2, [B], [B]); }
  else if (modele === "semi") { molecule(xf, d1, [A], [B]); molecule(xf, d2, [B], [A]); }
  else { molecule(xf, d1, [A, B, A, B], [B, A, B, A]); molecule(xf, d2, [B, A, B, A], [A, B, A, B]); }
}

export function scenesC(ctx, O) {
  const { E, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const txt = (parent, x, y, str, cls, anchor) => E("text", { x, y, class: cls, "text-anchor": anchor || "start", text: ctx.ty(str) }, parent);

  /* ---------- un document : des lignes courtes, la colonne de droite cachée jusqu'à la réponse ---------- */
  const YR = (i) => 242 + i * 92;
  scene("table", {
    p: { doc: "acet", rows: 1, rv: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      this.tb = E("g", { class: "tb" }, g);
      this.ha = fx(this.tb, 70, 176, "", "ma-tb-h", "start");
      this.hb = fx(this.tb, 560, 176, "", "ma-tb-h", "start");
      E("line", { x1: 50, x2: 950, y1: 194, y2: 194, class: "k-ink", "stroke-width": 1.5 }, this.tb);
      this.row = [0, 1, 2, 3, 4].map((i) => {
        const rg = E("g", {}, this.tb), y = YR(i);
        E("line", { x1: 50, x2: 950, y1: y + 48, y2: y + 48, class: "k-line", "stroke-width": 1 }, rg);
        return { rg, a: [0, 1].map((j) => fx(rg, 70, y + 30 * j, "", "ma-tb-b", "start")), b: [0, 1].map((j) => fx(rg, 560, y + 30 * j, "", "ma-tb-b", "start")) };
      });
      /* le document « chromosomes » : une cellule mère, deux cellules filles */
      this.kg = E("g", {}, g);
      const H = [96, 96, 76, 76, 56, 56], cell = (x, y, titreC) => {
        E("rect", { x, y, width: 270, height: 170, rx: 28, class: "cell" }, this.kg);
        H.forEach((h, i) => E("line", { x1: x + 40 + i * 38, x2: x + 40 + i * 38, y1: y + 85 - h / 2, y2: y + 85 + h / 2, class: i % 2 ? "k-ink" : "k-a", "stroke-width": 12, "stroke-linecap": "round" }, this.kg));
        fx(this.kg, x + 135, y - 14, titreC, "t-lab s-ink", "middle");
      };
      cell(365, 150, "cellule mère"); cell(140, 410, "fille 1"); cell(590, 410, "fille 2");
      [[430, 322, 330, 372], [570, 322, 670, 372]].forEach(([x1, y1, x2, y2]) => E("line", { x1, y1, x2, y2, class: "k-dim", "stroke-width": 2.5, "marker-end": "url(#arw)" }, this.kg));
    },
    render() {
      const p = this.p, kar = p.doc === "caryo", D = DOCS[p.doc];
      show(this.kg, kar ? 1 : 0); show(this.tb, kar ? 0 : 1);
      if (kar) { this.ti.set("Les chromosomes d’une cellule de pointe de racine", "schéma : document type"); return; }
      this.ti.set(D.titre, D.sous);
      setFx(this.ha, D.ha); setFx(this.hb, D.hb);
      this.row.forEach((r, i) => {
        const x = D.rows[i];
        r.rg.style.opacity = x ? clamp(p.rows - i, 0, 1) : 0;
        if (!x) return;
        [0, 1].forEach((j) => { setFx(r.a[j], x.a[j] || ""); });
        const vu = p.rv > i;
        [0, 1].forEach((j) => { setFx(r.b[j], vu ? x.b[j] || "" : j ? "" : "?"); r.b[j].setAttribute("class", `ma-tb-b ${vu ? "s-ink" : "s-a"}`); });
      });
    },
  });

  /* ---------- le nucléotide et les quatre bases ---------- */
  scene("nucleo", {
    p: { nu: 0, n: 0, pr: 0 },
    build(g) {
      txt(g, 500, 100, "L’ADN : une suite de nucléotides", "t-titre s-ink", "middle");
      this.nuG = E("g", {}, g);
      E("rect", { x: 60, y: 170, width: 340, height: 220, rx: 6, class: "cell" }, this.nuG);
      E("circle", { cx: 112, cy: 270, r: 28, class: "ma-trna" }, this.nuG); E("text", { x: 112, y: 279, class: "t-cle s-ink", "text-anchor": "middle", text: "P" }, this.nuG);
      E("line", { x1: 140, x2: 172, y1: 270, y2: 270, class: "k-ink", "stroke-width": 2.5 }, this.nuG);
      E("path", { d: pentagone(212, 272, 40), class: "ma-trna" }, this.nuG);
      E("line", { x1: 252, x2: 282, y1: 270, y2: 270, class: "k-ink", "stroke-width": 2.5 }, this.nuG);
      E("rect", { x: 282, y: 236, width: 84, height: 68, rx: 4, class: "cell" }, this.nuG); E("rect", { x: 282, y: 236, width: 84, height: 68, rx: 4, class: "k-ink nofill", "stroke-width": 2 }, this.nuG);
      E("text", { x: 324, y: 280, class: "t-cle s-ink", "text-anchor": "middle", text: "A" }, this.nuG);
      txt(this.nuG, 128, 342, "phosphate", "t-sous", "middle"); txt(this.nuG, 212, 376, "sucre", "t-sous", "middle"); txt(this.nuG, 324, 342, "base", "t-sous", "middle");
      E("path", { d: "M76 410v10H384v-10", class: "k-a nofill", "stroke-width": 2.5 }, this.nuG);
      txt(this.nuG, 230, 452, "un nucléotide", "t-titre s-a", "middle");
      const T = [["A", "adénine", 500], ["T", "thymine", 620], ["G", "guanine", 740], ["C", "cytosine", 860]];
      this.tiles = T.map(([l, n, cx]) => {
        const tg = E("g", {}, g);
        E("rect", { x: cx - 50, y: 200, width: 100, height: 110, rx: 4, class: "cell" }, tg); E("rect", { x: cx - 50, y: 200, width: 100, height: 110, rx: 4, class: "k-ink nofill", "stroke-width": 1.5 }, tg);
        E("text", { x: cx, y: 266, class: "t-cle s-ink", "text-anchor": "middle", text: l }, tg);
        txt(tg, cx, 342, n, "t-sous", "middle"); return tg;
      });
      this.basesT = txt(g, 680, 170, "4 bases : les « lettres » de l’ADN", "t-titre s-ink", "middle");
      this.pairs = [[500, 620, "A avec T"], [740, 860, "G avec C"]].map(([a, b, t]) => {
        const pg = E("g", {}, g);
        E("path", { d: `M${a} 366v14H${b}v-14`, class: "k-ink nofill", "stroke-width": 2.5 }, pg);
        txt(pg, (a + b) / 2, 414, t, "t-titre s-ink", "middle"); return pg;
      });
      this.prT = txt(g, 680, 452, "les bases vont par paires, d’un brin à l’autre", "t-sous", "middle");
    },
    render() {
      const p = this.p;
      show(this.nuG, p.nu); show(this.basesT, clamp(p.n, 0, 1));
      this.tiles.forEach((tg, i) => { const o = clamp(p.n - i, 0, 1); tg.style.opacity = o; tg.setAttribute("transform", `translate(0 ${((1 - o) * 14).toFixed(1)})`); });
      this.pairs.forEach((pg, i) => show(pg, clamp(p.pr - i, 0, 1))); show(this.prT, clamp(p.pr - 1, 0, 1));
    },
  });

  /* ---------- la molécule, sa copie, les trois modèles ---------- */
  scene("replic", {
    p: { nb: 6, cmp: 0, open: 0, n: 0, two: 0, bars: 0, mod: 0, enz: 1 },
    build(g) {
      this.ti = titre(g, "Une molécule d’ADN", "");
      /* l'échelle de bases : quatre brins (l'ancien du haut, son neuf, le neuf de l'ancien du bas, l'ancien du bas) */
      this.L = E("g", {}, g);
      const mkL = (cls) => Array.from({ length: NSEQ }, () => E("text", { class: `ma-let ${cls}`, "text-anchor": "middle" }, this.L));
      this.oT = mkL("s-ink"); this.oB = mkL("s-ink"); this.n1 = mkL("s-a"); this.n2 = mkL("s-a");
      this.rungs = Array.from({ length: NSEQ }, () => [0, 1, 2].map(() => E("line", { class: "k-line", "stroke-width": 2 }, this.L)));
      this.frames = [0, 1].map(() => E("rect", { rx: 10, class: "k-dim nofill", "stroke-width": 2, "stroke-dasharray": "6 6" }, this.L));
      this.fl = [fx(this.L, 0, 0, "molécule fille 1", "t-sous", "start"), fx(this.L, 0, 0, "molécule fille 2", "t-sous", "start")];
      this.enz = [0, 1].map(() => { const eg = E("g", {}, this.L); const r = E("rect", { x: -44, width: 88, rx: 30, class: "ma-enz" }, eg); return { eg, r }; });
      this.enzT = [fx(this.L, 0, 0, "ADN polymérase", "t-lab s-a", "middle"), fx(this.L, 0, 0, "ADN polymérase", "t-lab s-a", "middle")];
      this.leg = E("g", {}, this.L);
      E("rect", { x: 520, y: 108, width: 34, height: 12, rx: 3, class: "s-ink" }, this.leg); fx(this.leg, 564, 120, "brin ancien", "t-sous", "start");
      E("rect", { x: 730, y: 108, width: 34, height: 12, rx: 3, class: "s-a" }, this.leg); fx(this.leg, 774, 120, "brin neuf", "t-sous", "start");
      /* les trois modèles, en barres */
      this.Bg = E("g", {}, g);
      this.mods = ["conservatif", "semi", "dispersif"].map((m) => { const mg = E("g", {}, this.Bg); dessinerModele(E, mg, m, { x: 70, y: 380, w: 260, ecartF: 140 }); return mg; });
      this.arrows = [[340, 372, 462, 262], [340, 388, 462, 498]].map(([x1, y1, x2, y2]) => E("line", { x1, y1, x2, y2, class: "k-dim", "stroke-width": 2.5, "marker-end": "url(#arw)" }, this.Bg));
      this.noms = ["conservatif", "semi-conservatif", "dispersif"].map((n) => fx(this.Bg, 500, 160, `modèle ${n}`, "t-cle s-ink", "middle"));
      fx(this.Bg, 70, 450, "molécule mère", "t-sous", "start");
      E("rect", { x: 70, y: 600, width: 34, height: 12, rx: 3, class: "s-ink" }, this.Bg); fx(this.Bg, 114, 612, "brin ancien", "t-sous", "start");
      E("rect", { x: 330, y: 600, width: 34, height: 12, rx: 3, class: "s-a" }, this.Bg); fx(this.Bg, 374, 612, "brin neuf", "t-sous", "start");
    },
    render() {
      const p = this.p, o = clamp(p.open, 0, 1), two = clamp(p.two, 0, 1), bars = clamp(p.bars, 0, 1);
      show(this.L, 1 - bars); show(this.Bg, bars);
      this.ti.set(bars > 0.5 ? "Comment copier une molécule ?" : o > 0.5 ? "La copie de l’ADN" : p.cmp > 0.5 ? "Une molécule d’ADN" : "Un brin d’ADN", bars > 0.5 ? "trois modèles possibles" : "");
      /* les modèles : un seul visible à la fois, fondu entre deux */
      this.mods.forEach((mg, k) => (mg.style.opacity = clamp(1 - Math.abs(p.mod - k) * 2, 0, 1)));
      this.noms.forEach((t, k) => (t.style.opacity = clamp(1 - Math.abs(p.mod - k) * 2, 0, 1)));
      this.arrows.forEach((a) => (a.style.opacity = 1));
      /* l'échelle */
      const nb = clamp(p.nb, 0, NSEQ), sp = 64, X = (i) => 500 + (i - (Math.min(NSEQ, Math.ceil(nb)) - 1) / 2) * sp;
      const yT = lerp(300, 200, o), yB = lerp(384, 540, o), yN1 = yT + 100 - 14 * two, yN2 = yB - 100 + 14 * two;
      const cmp = clamp(p.cmp, 0, 1);
      for (let i = 0; i < NSEQ; i++) {
        const a = clamp(nb - i, 0, 1), x = f1(X(i)), cop = clamp(p.n - i, 0, 1);
        const set = (t, y, s, op) => { t.setAttribute("x", x); t.setAttribute("y", f1(y + 10)); if (t.__c !== s) { t.__c = s; t.textContent = s; } t.style.opacity = op; };
        set(this.oT[i], yT, SEQ[i], a);
        set(this.oB[i], yB, comp(SEQ[i]), a * cmp);
        set(this.n1[i], yN1, comp(SEQ[i]), a * cop * o);
        set(this.n2[i], yN2, SEQ[i], a * cop * o);
        // les barreaux : entre le brin du haut et celui du bas fermé ; après la copie, un par molécule fille
        const [r0, r1, r2] = this.rungs[i];
        const r = (el, ya, yb, op) => { el.setAttribute("x1", x); el.setAttribute("x2", x); el.setAttribute("y1", f1(ya)); el.setAttribute("y2", f1(yb)); el.style.opacity = op; };
        r(r0, yT + 18, yB - 24, a * cmp * (1 - o));
        r(r1, yT + 18, yN1 - 24, a * two * o); r(r2, yN2 + 18, yB - 24, a * two * o);
      }
      /* les enzymes : une par molécule fille, au front de la copie */
      const front = X(Math.min(NSEQ - 1, Math.max(0, p.n - 0.5))), eo = clamp(p.enz, 0, 1) * clamp(o * 2 - 1, 0, 1) * (1 - two) * clamp(1 - (p.n - NSEQ + 0.5) * 2, 0, 1);
      [[yT, yN1], [yN2, yB]].forEach(([ya, yb], j) => {
        const e = this.enz[j], c = (ya + yb) / 2, h = (yb - ya) * 0.6;
        e.r.setAttribute("y", f1(c - h / 2)); e.r.setAttribute("height", f1(h)); e.eg.setAttribute("transform", `translate(${f1(front)} 0)`); e.eg.style.opacity = eo;
        const t = this.enzT[j]; t.setAttribute("x", f1(Math.max(160, Math.min(840, front)))); t.setAttribute("y", f1(j ? yb + 54 : ya - 36)); t.style.opacity = eo;
      });
      /* les deux molécules filles, encadrées */
      this.frames.forEach((f, j) => {
        const ya = j ? yN2 : yT, yb = j ? yB : yN1;
        f.setAttribute("x", f1(X(0) - 44)); f.setAttribute("width", f1(X(NSEQ - 1) - X(0) + 88)); f.setAttribute("y", f1(ya - 26)); f.setAttribute("height", f1(yb - ya + 64)); f.style.opacity = two * o;
        this.fl[j].setAttribute("x", f1(X(0) - 44)); this.fl[j].setAttribute("y", f1(j ? yb + 72 : ya - 40)); this.fl[j].style.opacity = two * o;
      });
      show(this.leg, o);
    },
  });

  /* ---------- la densité de l'ADN : une rangée par génération ---------- */
  const X0 = 270, WS = 670, YD = (i) => 250 + i * 104;
  scene("densite", {
    p: { g: 0 },
    build(g) {
      this.ti = titre(g, "La densité de l’ADN", "une rangée de bandes par génération");
      [[0, "léger", "^{14}N"], [0.5, "intermédiaire", ""], [1, "lourd", "^{15}N"]].forEach(([pos, a, b]) => {
        const x = posBande(pos, X0, WS);
        fx(g, x, 150, a, "t-lab s-ink", "middle"); if (b) fx(g, x, 180, b, "t-lab s-ink", "middle");
        E("line", { x1: x, x2: x, y1: 196, y2: 590, class: "k-line", "stroke-width": 1.2, "stroke-dasharray": "3 6" }, g);
      });
      this.rows = [0, 1, 2, 3].map((i) => {
        const rg = E("g", {}, g), y = YD(i);
        E("rect", { x: X0, y: y - 36, width: WS, height: 72, rx: 6, class: "cell" }, rg);
        fx(rg, 60, y + 8, `génération ${i}`, "t-lab s-ink", "start");
        const bs = [0, 1].map(() => E("rect", { rx: 3 }, rg));
        return { rg, bs, i };
      });
    },
    render() {
      const p = this.p;
      this.rows.forEach(({ rg, bs, i }) => {
        rg.style.opacity = clamp(p.g - i + 1, 0, 1);
        const B = bandes(i, "semi");
        bs.forEach((r, k) => {
          const b = B[k];
          if (!b) { r.style.opacity = 0; return; }
          const h = 12 + 50 * b.part, w = 56;
          r.setAttribute("x", f1(posBande(b.pos, X0, WS) - w / 2)); r.setAttribute("y", f1(YD(i) - h / 2)); r.setAttribute("width", w); r.setAttribute("height", f1(h));
          r.setAttribute("class", b.pos === 1 ? "s-ink" : b.pos === 0.5 ? "s-a" : "s-dim"); r.style.opacity = 1;
        });
      });
    },
  });
}
