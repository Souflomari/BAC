/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le génie génétique », première partie : l'aperçu (ce qu'il faut savoir), les trois niveaux
 * de la galle et de la plante régénérée (`levels`), la cellule de plante et la bactérie (`cellule`).
 *
 * Copiées de `expression-genetique-scenes-a.js` (`apercu`, `cell`) et `-c.js` (`levels`), puis adaptées :
 * aucun type de scène nouveau. Chaque scène est un jeu de paramètres numériques interpolés par le noyau.
 * Règles tenues : un titre `t-titre` (18) et un sous-titre `t-sous` (16), trois tailles de texte au plus,
 * 40 unités de marge dans le cadre 1000 × 720, aucune couleur écrite à la main (classes seulement).
 */
import { BRIN_SAVOIR, compl, bouts, PLASMIDE, PLASMIDE_TI } from "./genie-genetique-outils";

export function scenesA(ctx) {
  const { E, lerp, clamp, ty, show, scene } = ctx;
  const txt = (parent, x, y, str, cls, anchor) => E("text", { x, y, class: cls, "text-anchor": anchor || "start", text: ty(str) }, parent);
  const at = (g, x, y, s = 1) => g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})${s === 1 ? "" : ` scale(${s.toFixed(3)})`}`);
  const titre = (g, t, s) => { txt(g, 500, 66, t, "t-titre s-ink", "middle"); if (s) txt(g, 500, 96, s, "t-sous", "middle"); };
  const ring = (parent, cx, cy, r, cls = "k-ink", w = 2.5) => E("circle", { cx, cy, r, class: cls + " nofill", "stroke-width": w }, parent);
  const arc = (cx, cy, R, f0, f1) => {
    // arc de cercle entre deux fractions de tour (0 = haut, sens horaire)
    const a = (f) => [cx + R * Math.sin(2 * Math.PI * f), cy - R * Math.cos(2 * Math.PI * f)];
    const [x0, y0] = a(f0), [x1, y1] = a(f1);
    return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 ${f1 - f0 > 0.5 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  };
  const wav = (x0, x1, y, amp = 0, per = 16) => {
    let d = "";
    for (let x = x0; x <= x1; x += 4) d += (x > x0 ? "L" : "M") + x + " " + (y + amp * Math.sin((x - x0) / per)).toFixed(1);
    return d;
  };

  /* ---------- 0. l'aperçu : les quatre idées, dont la double hélice de la question ---------- */
  const SAV = BRIN_SAVOIR;
  scene("apercu", {
    p: { n: 4, bar: 0 },
    build(g) {
      this.it = [];
      const boite = (x, y, w, h) => { const b = E("g", {}, g); E("rect", { x, y, width: w, height: h, rx: 6, class: "cell" }, b); this.it.push(b); return b; };
      const lab = (b, cx, y, l1, l2) => { txt(b, cx, y, l1, "t-titre s-ink", "middle"); if (l2) txt(b, cx, y + 28, l2, "t-sous", "middle"); };
      // 1. l'ADN : deux brins, un brin donné, l'autre à trouver
      let b = boite(40, 120, 440, 230);
      const X = (i) => 140 + i * 56;
      txt(b, 60, 196, "5′", "t-sous"); txt(b, 420, 196, "3′", "t-sous");
      txt(b, 60, 296, "3′", "t-sous"); txt(b, 420, 296, "5′", "t-sous");
      [...SAV].forEach((c, i) => E("text", { x: X(i), y: 206, class: "mono t-mid s-ink", "text-anchor": "middle", text: c }, b));
      this.sb = E("g", {}, b);
      [...SAV].forEach((c, i) => { E("line", { x1: X(i), x2: X(i), y1: 218, y2: 266, class: "k-line", "stroke-width": 2 }, this.sb); E("text", { x: X(i), y: 306, class: "mono t-mid s-a", "text-anchor": "middle", text: compl(c) }, this.sb); });
      lab(b, 260, 336, "ADN : deux brins");
      // 2. le gène : un segment d'ADN
      b = boite(520, 120, 440, 230);
      E("rect", { x: 560, y: 205, width: 360, height: 40, rx: 4, class: "cell" }, b);
      E("rect", { x: 660, y: 205, width: 120, height: 40, class: "reg f-a" }, b);
      E("rect", { x: 660, y: 205, width: 120, height: 40, class: "k-a nofill", "stroke-width": 2.5 }, b);
      lab(b, 740, 290, "gène : un segment d’ADN");
      // 3. le code : une table, la même chez tous les êtres vivants
      b = boite(40, 380, 440, 270);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) E("rect", { x: 200 + c * 40, y: 410 + r * 34, width: 36, height: 30, class: "cell" }, b);
      lab(b, 260, 592, "code : le même", "chez les êtres vivants");
      // 4. l'enzyme : une action précise
      b = boite(520, 380, 440, 270);
      E("path", { d: wav(580, 900, 480, 0), class: "k-ink nofill", "stroke-width": 3 }, b);
      E("ellipse", { cx: 740, cy: 462, rx: 56, ry: 34, class: "gg-enz" }, b);
      E("line", { x1: 740, x2: 740, y1: 480, y2: 500, class: "k-a", "stroke-width": 3 }, b);
      lab(b, 740, 592, "enzyme : une action", "précise");
    },
    render() { this.it.forEach((g, i) => show(g, clamp(this.p.n - i, 0, 1))); show(this.sb, this.p.bar); },
  });

  /* ---------- 1. la galle (m = 0) ou la plante régénérée (m = 1) : trois colonnes ---------- */
  const CX3 = [170, 500, 830];
  scene("levels", {
    p: { m: 0, seg: 0, chil: 0, tous: 0 },
    build(g) {
      this.top = [txt(g, 500, 66, "Une galle sur une tige", "t-titre s-ink", "middle"), txt(g, 500, 66, "D’une cellule à une plante", "t-titre s-ink", "middle")];
      this.sub = [txt(g, 500, 96, "schéma, pas à l’échelle", "t-sous", "middle"), txt(g, 500, 96, "schéma, pas à l’échelle", "t-sous", "middle")];
      CX3.forEach((cx) => E("rect", { x: cx - 140, y: 140, width: 280, height: 360, rx: 6, class: "cell" }, g));
      // une cellule : un disque, son noyau, l'ADN ; le segment n'est dessiné que s'il est demandé
      const cellule = (parent, cx, cy, R) => {
        E("circle", { cx, cy, r: R, class: "reg f-c" }, parent); ring(parent, cx, cy, R, "k-ink", 2.5);
        E("circle", { cx, cy, r: R * 0.5, class: "reg f-b" }, parent); ring(parent, cx, cy, R * 0.5, "k-ink", 2);
        E("line", { x1: cx - R * 0.34, x2: cx + R * 0.34, y1: cy, y2: cy, class: "k-ink", "stroke-width": 3 }, parent);
        const s = E("line", { x1: cx - R * 0.1, x2: cx + R * 0.22, y1: cy, y2: cy, class: "k-a", "stroke-width": Math.max(5, R * 0.1) }, parent);
        return s;
      };
      // --- galle
      this.gal = E("g", {}, g);
      const p1 = E("g", {}, this.gal);
      E("line", { x1: 60, x2: 280, y1: 470, y2: 470, class: "k-line", "stroke-width": 2 }, p1);
      E("rect", { x: 158, y: 250, width: 24, height: 220, class: "reg f-c" }, p1);
      E("ellipse", { cx: 112, cy: 290, rx: 52, ry: 20, class: "reg f-c" }, p1); E("ellipse", { cx: 228, cy: 330, rx: 52, ry: 20, class: "reg f-c" }, p1);
      E("circle", { cx: 170, cy: 432, r: 38, class: "reg f-b" }, p1); ring(p1, 170, 432, 38, "k-ink", 2.5);
      const p2 = E("g", {}, this.gal);
      [[-52, -60], [0, -60], [52, -60], [-78, -4], [-26, -4], [26, -4], [78, -4], [-52, 52], [0, 52], [52, 52]].forEach(([dx, dy]) => {
        E("circle", { cx: 500 + dx, cy: 320 + dy, r: 25, class: "cell" }, p2); E("circle", { cx: 500 + dx, cy: 320 + dy, r: 7, class: "s-ink" }, p2); });
      const p3 = E("g", {}, this.gal);
      this.segG = cellule(p3, 830, 320, 112);
      txt(p3, 830, 262, "noyau", "t-sous", "middle");
      [[208, 432, 360, 400], [640, 320, 690, 320]].forEach(([a, b, c, d]) => E("line", { x1: a, y1: b, x2: c, y2: d, class: "k-dim", "stroke-dasharray": "5 6", "stroke-width": 1.6 }, this.gal));
      [["la plante", 170], ["les cellules de la galle", 500], ["une cellule de la galle", 830]].forEach(([t, cx]) => txt(this.gal, cx, 546, t, "t-sous", "middle"));
      this.chil = txt(g, 500, 640, "1977 · Mary-Dell Chilton", "t-titre s-a", "middle");
      // --- plante régénérée
      this.reg = E("g", {}, g);
      const q1 = E("g", {}, this.reg);
      this.segR = cellule(q1, 170, 320, 100);
      const q2 = E("g", {}, this.reg);
      E("line", { x1: 380, x2: 620, y1: 470, y2: 470, class: "k-line", "stroke-width": 2 }, q2);
      E("rect", { x: 488, y: 250, width: 24, height: 220, class: "reg f-c" }, q2);
      [[-54, 280], [54, 330], [-54, 380]].forEach(([dx, y]) => E("ellipse", { cx: 500 + dx, cy: y, rx: 52, ry: 20, class: "reg f-c" }, q2));
      const q3 = E("g", {}, this.reg);
      this.nuc = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
        const x = 760 + c * 70, y = 240 + r * 80;
        E("circle", { cx: x, cy: y, r: 30, class: "cell" }, q3); E("circle", { cx: x, cy: y, r: 13, class: "reg f-b" }, q3);
        E("line", { x1: x - 9, x2: x + 9, y1: y, y2: y, class: "k-ink", "stroke-width": 2 }, q3);
        this.nuc.push(E("line", { x1: x - 3, x2: x + 9, y1: y, y2: y, class: "k-a", "stroke-width": 5 }, q3));
      }
      [[320, 330, 440, 330], [560, 330, 690, 330]].forEach(([a, b, c, d]) => E("line", { x1: a, y1: b, x2: c, y2: d, class: "k-dim", "stroke-dasharray": "5 6", "stroke-width": 1.6, "marker-end": "url(#arw)" }, this.reg));
      [["une cellule transformée", 170], ["une plante", 500], ["les cellules de la plante", 830]].forEach(([t, cx]) => txt(this.reg, cx, 546, t, "t-sous", "middle"));
    },
    render() {
      const p = this.p, m = p.m;
      show(this.gal, 1 - m); show(this.reg, m);
      show(this.top[0], 1 - m); show(this.top[1], m); show(this.sub[0], 1 - m); show(this.sub[1], m);
      show(this.segG, p.seg); show(this.chil, (1 - m) * p.chil); show(this.segR, 1);
      this.nuc.forEach((n, i) => show(n, clamp(p.tous * 10 - i, 0, 1)));
    },
  });

  /* ---------- 2. la cellule de plante (m = 0) et la bactérie (m = 1) ---------- */
  const BX = 500, BY = 365;
  scene("cellule", {
    p: { m: 0, q: 0, int: 0, div: 0, pl: 0, ex: 0, en: 0, dv: 0, vir: 0, cutv: 0, nob: 0, rib: 0, prot: 0, zp: 0, open: 0, gal: 0, ins: 0 },
    build(g) {
      this.main = E("g", {}, g);
      // ============ la cellule de plante
      this.pl0 = E("g", {}, this.main);
      const P = this.pl0;
      this.mere = E("g", {}, P);
      E("rect", { x: 40, y: 250, width: 640, height: 360, rx: 36, class: "reg f-c" }, this.mere); E("rect", { x: 40, y: 250, width: 640, height: 360, rx: 36, class: "k-ink nofill", "stroke-width": 5 }, this.mere);
      E("circle", { cx: 220, cy: 440, r: 110, class: "reg f-b" }, this.mere); ring(this.mere, 220, 440, 110, "k-ink", 2.5).setAttribute("stroke-dasharray", "30 8");
      E("line", { x1: 150, x2: 290, y1: 440, y2: 440, class: "k-ink", "stroke-width": 3 }, this.mere);
      txt(this.mere, 220, 354, "noyau", "t-titre s-ink", "middle");
      txt(this.mere, 220, 508, "ADN de la cellule", "t-sous", "middle");
      txt(this.mere, 540, 580, "cellule de plante", "t-titre s-ink", "middle");
      this.qm = txt(this.mere, 220, 412, "?", "t-cle s-a", "middle");
      // les deux cellules filles
      this.filles = E("g", {}, P);
      [[40, 330], [345, 335]].forEach(([x, w]) => {
        E("rect", { x, y: 250, width: w, height: 360, rx: 30, class: "reg f-c" }, this.filles); E("rect", { x, y: 250, width: w, height: 360, rx: 30, class: "k-ink nofill", "stroke-width": 5 }, this.filles);
        const cx = x + w / 2;
        E("circle", { cx, cy: 430, r: 80, class: "reg f-b" }, this.filles); ring(this.filles, cx, 430, 80, "k-ink", 2.5).setAttribute("stroke-dasharray", "26 7");
        E("line", { x1: cx - 50, x2: cx + 50, y1: 430, y2: 430, class: "k-ink", "stroke-width": 3 }, this.filles);
        E("line", { x1: cx - 12, x2: cx + 30, y1: 430, y2: 430, class: "k-a", "stroke-width": 8 }, this.filles);
      });
      txt(this.filles, 360, 640, "deux cellules filles : elles ont le segment", "t-titre s-ink", "middle");
      // la bactérie collée à la paroi, son chromosome, le plasmide Ti
      this.bt = E("g", {}, P);
      E("rect", { x: 380, y: 130, width: 300, height: 120, rx: 60, class: "cell" }, this.bt);
      E("path", { d: "M430 190c0-40 60-50 90-30s60 40 30 60-100 20-120-30z", class: "k-ink nofill", "stroke-width": 3 }, this.bt);
      ring(this.bt, 616, 190, 26, "k-ink", 3);
      E("path", { d: arc(616, 190, 26, 0.55, 0.9), class: "k-a nofill", "stroke-width": 8 }, this.bt);
      txt(this.bt, 700, 168, "bactérie", "t-titre s-ink");
      txt(this.bt, 700, 204, "plasmide Ti", "t-sous");
      // le segment ADN-T, en route du plasmide vers l'ADN du noyau
      this.seg = E("g", {}, P);
      E("line", { x1: -26, x2: 26, y1: 0, y2: 0, class: "k-a", "stroke-width": 8 }, this.seg);
      this.segT = txt(this.seg, 0, -18, "ADN-T", "t-titre s-a", "middle");

      // ============ la bactérie
      this.ba = E("g", {}, this.main);
      const bact = (parent, cx, cy, k, pls) => {
        const gg = E("g", { transform: `translate(${cx} ${cy}) scale(${k})` }, parent);
        E("rect", { x: -350, y: -115, width: 700, height: 230, rx: 115, class: "cell" }, gg);
        E("rect", { x: -350, y: -115, width: 700, height: 230, rx: 115, class: "k-ink nofill", "stroke-width": 3.5 / k }, gg);
        E("path", { d: "M-230 20c-40-70 40-110 120-84s160 4 200-6 120 30 90 80-100 60-180 40-120 40-180 30-50-10-50-60z", class: "k-ink nofill", "stroke-width": 3 / k }, gg);
        pls.forEach(([x, y]) => ring(gg, x, y, 24, "k-ink", 3 / k));
        return gg;
      };
      this.mereB = bact(this.ba, BX, BY, 1, []);
      this.plas = [[-140, 78], [190, -66]].map(([x, y]) => ring(this.mereB, x, y, 24, "k-ink", 3));
      this.mereBL = E("g", {}, this.ba);
      txt(this.mereBL, 500, 556, "une bactérie : pas de noyau", "t-sous", "middle");
      txt(this.mereBL, 380, 262, "chromosome", "t-titre s-ink", "middle");
      this.plL = txt(this.mereBL, 355, 470, "plasmide", "t-titre s-ink", "middle");
      // la division : deux bactéries filles, chacune avec son chromosome et ses plasmides
      this.fillesB = E("g", {}, this.ba);
      [[290, 0], [710, 0]].forEach(([cx]) => {
        const gg = bact(this.fillesB, cx, BY, 0.56, [[-130, 76], [160, -62]]);
      });
      txt(this.fillesB, 500, 556, "deux bactéries : chacune a ses plasmides", "t-sous", "middle");
      // le virus, son ADN, les ciseaux
      this.vi = E("g", {}, this.ba);
      const vx = 100, vy = 220;
      E("path", { d: `M${vx} ${vy - 34}l30 17v34l-30 17l-30-17v-34z`, class: "cell" }, this.vi);
      E("path", { d: `M${vx} ${vy - 34}l30 17v34l-30 17l-30-17v-34z`, class: "k-ink nofill", "stroke-width": 2.5 }, this.vi);
      E("line", { x1: vx + 14, y1: vy + 30, x2: 170, y2: 330, class: "k-ink", "stroke-width": 3 }, this.vi);
      txt(this.vi, vx - 4, vy - 54, "virus", "t-titre s-ink", "middle");
      this.dnaV = E("g", {}, this.ba);
      this.vseg = [];
      const cuts = [170, 230, 290, 350, 410];
      for (let i = 0; i < 4; i++) this.vseg.push(E("path", { d: wav(cuts[i] + 4, cuts[i + 1] - 4, 330, 7, 11), class: "k-a nofill", "stroke-width": 4 }, this.dnaV));
      this.enz = [230, 290, 350].map((x) => E("ellipse", { cx: x, cy: 330, rx: 15, ry: 22, class: "gg-enz" }, this.ba));
      this.nobT = txt(this.ba, 500, 640, "1978 · prix Nobel · Arber, Nathans, Smith", "t-titre s-ink", "middle");
      // le plasmide recombiné, qui entre dans la bactérie
      this.rec = E("g", {}, this.ba);
      ring(this.rec, 0, 0, 30, "k-ink", 3.5);
      E("path", { d: arc(0, 0, 30, 0.1, 0.42), class: "k-a nofill", "stroke-width": 9 }, this.rec);
      this.recT = txt(this.rec, 0, -50, "plasmide recombiné", "t-sous", "middle");
      // les ribosomes et la chaîne qui en sort
      this.rb = E("g", {}, this.ba);
      [[330, 420], [560, 430], [640, 330], [450, 310]].forEach(([x, y]) => { E("ellipse", { cx: x, cy: y - 8, rx: 22, ry: 12, class: "gg-bd" }, this.rb); E("ellipse", { cx: x, cy: y + 8, rx: 17, ry: 9, class: "gg-bd" }, this.rb); });
      txt(this.rb, 450, 540, "ribosomes", "t-sous", "middle");
      this.ch = E("g", {}, this.ba);
      this.chb = [];
      const pts = [[690, 300], [725, 270], [760, 300], [795, 270], [830, 300], [865, 270]];
      pts.forEach(([x, y], i) => { if (i) E("line", { x1: pts[i - 1][0], y1: pts[i - 1][1], x2: x, y2: y, class: "k-ink", "stroke-width": 2.5 }, this.ch); });
      pts.forEach(([x, y]) => this.chb.push(E("circle", { cx: x, cy: y, r: 14, class: "gg-bd gg-bd-x" }, this.ch)));
      this.chT = txt(this.ch, 780, 236, "insuline humaine", "t-titre s-a", "middle");

      // ============ l'anneau agrandi : plasmide de la bactérie (m = 1) ou plasmide Ti (m = 0)
      this.zg = E("g", {}, g);
      this.zr = { cx: 500, cy: 330, R: 150 };
      const { cx, cy, R } = this.zr;
      this.ringP = E("path", { class: "k-ink nofill", "stroke-width": 7, "stroke-linecap": "round" }, this.zg);
      // plasmide de la bactérie
      this.zb = E("g", {}, this.zg);
      this.resis = E("path", { d: arc(cx, cy, R, PLASMIDE.resistance[0], PLASMIDE.resistance[1]), class: "k-line nofill", "stroke-width": 18 }, this.zb);
      const pt = (f, k) => [cx + (R + k) * Math.sin(2 * Math.PI * f), cy - (R + k) * Math.cos(2 * Math.PI * f)];
      const fe = PLASMIDE.sites.EcoRI;
      const [e1x, e1y] = pt(fe, -22), [e2x, e2y] = pt(fe, 22);
      this.siteE = E("line", { x1: e1x, y1: e1y, x2: e2x, y2: e2y, class: "k-a", "stroke-width": 4 }, this.zb);
      this.siteET = txt(this.zb, ...pt(fe, 58), "site EcoRI", "t-titre s-a", "middle");
      const fb = PLASMIDE.sites.BamHI;
      const [b1x, b1y] = pt(fb, -22), [b2x, b2y] = pt(fb, 22);
      E("line", { x1: b1x, y1: b1y, x2: b2x, y2: b2y, class: "k-ink", "stroke-width": 4 }, this.zb);
      txt(this.zb, ...pt(fb, 60), "site BamHI", "t-titre s-ink", "middle");
      const [rx, ry] = pt((PLASMIDE.resistance[0] + PLASMIDE.resistance[1]) / 2, 70);
      txt(this.zb, rx, ry, "gène de résistance", "t-sous", "middle");
      txt(this.zb, rx, ry + 26, "à un antibiotique", "t-sous", "middle");
      const B = bouts("EcoRI");
      this.bG = txt(this.zb, ...pt(fe, 0), `5′-${B}`, "mono t-mid s-a", "end");
      this.bD = txt(this.zb, ...pt(fe, 0), `${B}-5′`, "mono t-mid s-a", "start");
      // plasmide Ti
      this.zt = E("g", {}, this.zg);
      this.adnT = E("path", { d: arc(cx, cy, R, PLASMIDE_TI.adnT[0], PLASMIDE_TI.adnT[1]), class: "k-line nofill", "stroke-width": 18 }, this.zt);
      this.galle = E("path", { d: arc(cx, cy, R, PLASMIDE_TI.galle[0], PLASMIDE_TI.galle[1]), class: "k-ink nofill", "stroke-width": 18 }, this.zt);
      this.utile = E("path", { d: arc(cx, cy, R, PLASMIDE_TI.galle[0] + 0.04, PLASMIDE_TI.galle[1] - 0.04), class: "k-a nofill", "stroke-width": 18 }, this.zt);
      const [tx, ty_] = pt(0.71, 74);
      this.tiT = txt(this.zt, tx + 40, ty_ - 14, "segment ADN-T", "t-titre s-ink", "middle");
      const [gx, gy] = pt(0.58, 62);
      this.galT = txt(this.zt, gx - 10, gy + 6, "gènes de la galle", "t-titre s-ink", "end");
      this.utT = txt(this.zt, gx - 10, gy + 6, "gène utile", "t-titre s-a", "end");
      txt(this.zg, cx, cy + 6, "plasmide", "t-titre s-ink", "middle");
      this.zNom = txt(this.zg, cx, cy + 38, "", "t-sous", "middle");
    },
    render() {
      const p = this.p, m = p.m, zp = p.zp, bact = m === 1;
      show(this.main, 1 - zp); show(this.zg, zp);
      show(this.pl0, bact ? 0 : 1); show(this.ba, bact ? 1 : 0);
      // --- plante
      show(this.mere, 1 - p.div); show(this.filles, p.div);
      show(this.qm, p.q * (1 - p.int));
      show(this.bt, 1 - p.div);
      const A = [616, 190], Bp = [220, 440], s = clamp(p.int, 0, 1);
      // la route du segment : du plasmide vers l'enveloppe, puis dans le noyau
      const mid = [460, 330], u = s < 0.5 ? s / 0.5 : (s - 0.5) / 0.5, a = s < 0.5 ? A : mid, b = s < 0.5 ? mid : [Bp[0] + 20, Bp[1]];
      this.seg.setAttribute("transform", `translate(${lerp(a[0], b[0], u).toFixed(1)} ${lerp(a[1], b[1], u).toFixed(1)})`);
      show(this.seg, p.m === 0 ? clamp(p.int * 20, 0, 1) * (1 - p.div) : 0);
      this.segT.style.opacity = s > 0.97 ? 0 : 1;
      // --- bactérie
      const d = clamp(p.dv, 0, 1);
      show(this.mereB, 1 - d); show(this.mereBL, 1 - d); show(this.fillesB, d);
      this.plas.forEach((r, i) => show(r, clamp(p.pl * 2 - i, 0, 1)));
      show(this.plL, p.pl);
      show(this.vi, p.vir); show(this.dnaV, p.vir);
      this.vseg.forEach((e, i) => { e.setAttribute("transform", `translate(${((i - 1.5) * 14 * p.cutv).toFixed(1)} 0)`); });
      this.enz.forEach((e) => show(e, p.cutv)); show(this.nobT, p.nob);
      // le plasmide recombiné : hors de la bactérie, puis dedans
      const R0 = [830, 150], R1 = [BX + 90, BY + 54];
      this.rec.setAttribute("transform", `translate(${lerp(R0[0], R1[0], p.en).toFixed(1)} ${lerp(R0[1], R1[1], p.en).toFixed(1)})`);
      show(this.rec, p.ex); this.recT.style.opacity = p.en > 0.3 ? 0 : 1;
      show(this.rb, p.rib); show(this.ch, p.prot);
      this.chb.forEach((c, i) => show(c, clamp(p.prot * 6 - i, 0, 1)));
      // --- l'anneau agrandi : ouvert en un point pour le plasmide de la bactérie
      const { cx, cy, R } = this.zr, o = clamp(p.open, 0, 1);
      show(this.zb, bact ? 1 : 0); show(this.zt, bact ? 0 : 1);
      const fe = PLASMIDE.sites.EcoRI, w = 0.012 + 0.03 * o;
      this.ringP.setAttribute("d", bact ? arc(cx, cy, R, fe + w, fe + 1 - w) : arc(cx, cy, R, 0.0, 0.9999));
      show(this.siteE, 1 - o);
      show(this.bG, o); show(this.bD, o);
      const pt = (f, k) => [cx + (R + k) * Math.sin(2 * Math.PI * f), cy - (R + k) * Math.cos(2 * Math.PI * f)];
      const [gx, gy] = pt(fe - w, 20), [dx, dy] = pt(fe + w, 20);
      this.bG.setAttribute("x", gx - 6); this.bG.setAttribute("y", gy - 10); this.bD.setAttribute("x", dx + 6); this.bD.setAttribute("y", dy - 10);
      this.zNom.textContent = bact ? "de la bactérie" : "Ti d’Agrobacterium";
      show(this.galle, bact ? 0 : 1 - p.gal); show(this.galT, 1 - p.gal);
      show(this.utile, p.ins); show(this.utT, p.ins);
    },
  });
}
