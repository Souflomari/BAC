/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L’électrolyse » (V3), première partie : le type `circuit`, copié de la leçon « Les piles » et adapté,
 * avec le jeu `cuve` en plus. Aucune scène n’est importée d’une autre leçon.
 *
 * `circuit`, paramètres :
 *   jeu : 'pile' (la pile zinc-cuivre de la leçon précédente, avec en haut une résistance ou un générateur),
 *         'cuve' (une cuve, deux électrodes, un générateur), 'serie' (trois cuves à la suite), 'schema' (trois montages),
 *         'vide' (le titre seul).
 *   pile : gen 0 → 1 le générateur remplace la résistance ; dz −1 → 1 la lame de zinc maigrit ou s’épaissit ;
 *          el les électrons ; u leur avance ; an le mot « anode » ; sg les signes du générateur.
 *   cuve : pos 'g' | 'd' le côté de la borne + ; sg les signes ; el, ci les électrons et le courant ; u l’avance ;
 *          io les ions de la solution ; im leur mouvement ; dep le dépôt, sur la cathode ; bu les bulles (anode),
 *          bc les bulles (cathode) ; nm anode et cathode ; e1 les noms E₁ et E₂ ; met le métal des électrodes ;
 *          sol la solution ; ion ('Sn' ou 'eau') ; cpt le compteur de charge ; gn le nombre d’électrons comptés ;
 *          fi deux flèches, le trajet des ions ; ut la tension du générateur ; rs une résistance dans le circuit ;
 *          mince 0 → 1 l’anode en cuivre maigrit et la cathode s’épaissit.
 * Les électrons restent dans les métaux, les ions dans la solution.
 */
export function scenesA(ctx, O) {
  const { E, clamp, lerp, show, scene, defs } = ctx;
  const { setFx, titre, lab } = O;
  [["elarw", "s-ink"], ["elarwA", "s-a"]].forEach(([id, c]) => {
    const mk = E("marker", { id, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "5", markerHeight: "5", orient: "auto-start-reverse" }, defs);
    E("path", { d: "M0 0L10 5L0 10z", class: c }, mk);
  });

  const line = (parent, x1, y1, x2, y2, cls = "k-ink", w = 4, extra = {}) => E("line", { x1, y1, x2, y2, class: cls, "stroke-width": w, "stroke-linecap": "round", ...extra }, parent);
  const path = (parent, d, cls = "k-ink nofill", w = 4) => E("path", { d, class: cls, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" }, parent);
  const fleche = (parent, x1, y1, x2, y2, accent) => line(parent, x1, y1, x2, y2, accent ? "k-a" : "k-ink", 5, { "marker-end": accent ? "url(#elarwA)" : "url(#elarw)" });
  const pose = (l, x1, x2) => { l.setAttribute("x1", x1); l.setAttribute("x2", x2); };
  const rond = (parent, x, y, r, cls) => E("circle", { cx: x, cy: y, r, class: cls, "stroke-width": 2.6 }, parent);

  /** une charge : un disque avec un + ou un − */
  function charge(parent, r = 14) {
    const g = E("g", {}, parent);
    rond(g, 0, 0, r, "s-bg k-ink");
    line(g, -r * 0.5, 0, r * 0.5, 0, "k-ink", 3);
    g.__v = line(g, 0, -r * 0.5, 0, r * 0.5, "k-ink", 3);
    g.poser = (x, y, plus) => { g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); show(g.__v, plus ? 1 : 0); };
    return g;
  }
  /** un récipient : le liquide, puis le contour */
  function cuve(parent, cx, y0, w, h, niveau = 0.2) {
    const x0 = cx - w / 2, x1 = cx + w / 2, y1 = y0 + h, yl = y0 + h * niveau;
    const liq = E("path", { d: `M${x0 + 2} ${yl} L${x0 + 2} ${y1 - 18} Q${x0 + 2} ${y1 - 2} ${x0 + 20} ${y1 - 2} L${x1 - 20} ${y1 - 2} Q${x1 - 2} ${y1 - 2} ${x1 - 2} ${y1 - 18} L${x1 - 2} ${yl} Z`, class: "f-b" }, parent);
    liq.style.opacity = 0.45;
    path(parent, `M${x0} ${y0} L${x0} ${y1 - 18} Q${x0} ${y1} ${x0 + 20} ${y1} L${x1 - 20} ${y1} Q${x1} ${y1} ${x1} ${y1 - 18} L${x1} ${y0}`);
    line(parent, x0 + 3, yl, x1 - 3, yl, "k-dim", 2);
    return liq;
  }
  /** un générateur : un rond marqué G, ses signes de part et d’autre */
  function generateur(parent, x, y, r = 40) {
    const g = E("g", {}, parent);
    rond(g, x, y, r, "s-bg k-ink");
    lab(g, x, y + 11, "G", "el-g s-ink", "middle", 28);
    const s = E("g", {}, parent);
    const a = lab(s, x - r - 24, y - 14, "+", "el-g s-ink", "middle", 30), b = lab(s, x + r + 24, y - 14, "−", "el-g s-ink", "middle", 30);
    return { g, signes: s, plus: a, moins: b, poser(posD) { a.setAttribute("x", posD ? x + r + 24 : x - r - 24); b.setAttribute("x", posD ? x - r - 24 : x + r + 24); } };
  }
  /** des points le long d’un chemin brisé : une fonction qui place le point d’abscisse curviligne s (0 → longueur) */
  function chemin(pts) {
    const segs = [], lon = pts.slice(1).reduce((s, p, i) => { const d = Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]); segs.push(d); return s + d; }, 0);
    return { lon, en(s) { let r = ((s % lon) + lon) % lon; for (let i = 0; i < segs.length; i++) { if (r <= segs[i]) { const t = r / segs[i], a = pts[i], b = pts[i + 1]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; } r -= segs[i]; } return pts[pts.length - 1]; } };
  }

  scene("circuit", {
    p: {
      jeu: "cuve", gen: 0, dz: 0, el: 0, u: 0, an: 0, sg: 1,
      pos: "g", ci: 0, io: 0, im: 0, dep: 0, bu: 0, bc: 0, nm: 0, e1: 0, met: "graphite", sol: "", ion: "Sn", cpt: "", gn: 0, gs: 0,
      mince: 0, sr: 0, fi: 0, ut: "", rs: 0, tit: "", sub: "",
    },
    build(g) {
      this.ti = titre(g, "", "");

      /* ===== la pile de la leçon précédente, avec une résistance ou un générateur ===== */
      const P = this.P = E("g", {}, g);
      const XG = 250, XD = 750, YF = 196, BY = 336, BH = 250, BW = 300, YP0 = 272, YP1 = 540, YL = BY + BH * 0.2;
      this.pg = { XG, XD, YF, YP0, YP1, YL };
      cuve(P, XG, BY, BW, BH); cuve(P, XD, BY, BW, BH);
      // le pont salin
      path(P, `M360 490 L360 322 Q360 300 384 300 L616 300 Q640 300 640 322 L640 490`, "k-ink nofill", 40);
      path(P, `M360 491 L360 322 Q360 300 384 300 L616 300 Q640 300 640 322 L640 491`, "nofill", 32).style.stroke = "var(--st-bg)";
      lab(P, 500, 372, "pont salin", "el-s s-c", "middle", 25);
      path(P, `M${XG} ${YP0} L${XG} ${YF} L${XD} ${YF} L${XD} ${YP0}`);
      const lame = (cx, nom) => {
        const gg = E("g", {}, P);
        const bas = E("rect", { y: YL, height: YP1 - YL, class: "f-c k-ink", "stroke-width": 3.5 }, gg);
        E("rect", { x: cx - 31, y: YP0, width: 62, height: YL - YP0 + 2, class: "s-bg k-ink", "stroke-width": 3.5 }, gg);
        lab(gg, cx, YP0 + 52, nom, "el-g s-ink", "middle", 28);
        return { bas, cx };
      };
      this.lz = lame(XG, "Zn"); this.lc = lame(XD, "Cu");
      lab(P, XG - 92, 500, "Zn^{2+}", "el-s s-ink", "middle", 26); lab(P, XD + 92, 500, "Cu^{2+}", "el-s s-ink", "middle", 26);
      this.pEls = Array.from({ length: 6 }, () => charge(P, 13));
      this.pRes = E("g", {}, P);
      E("rect", { x: 446, y: YF - 24, width: 108, height: 48, class: "s-bg k-ink", "stroke-width": 4 }, this.pRes);
      this.pResT = lab(this.pRes, 500, YF - 40, "résistance", "el-s s-c", "middle", 25);
      this.pGen = E("g", {}, P);
      this.pG = generateur(this.pGen, 500, YF, 42);
      this.pG.poser(true);                                   // la borne + du côté du cuivre
      this.pGenT = lab(this.pGen, 500, YF - 60, "générateur", "el-s s-c", "middle", 25);
      this.pElF = fleche(P, 330, YF - 40, 410, YF - 40);
      this.pElT = lab(P, 312, YF - 32, "e^{−}", "el-g s-ink", "end", 28);
      this.anG = E("g", {}, P);
      lab(this.anG, XD, 628, "oxydation", "el-s s-ink", "middle", 26);
      lab(this.anG, XD, 666, "anode", "el-g s-a", "middle", 30);
      this.zz = lab(P, XG, 628, "", "el-s s-a", "middle", 26);

      /* ===== la cuve ===== */
      const C = this.C = E("g", {}, g);
      const EG = 310, ED = 690, CY = 320, CH = 280, CW = 620;
      this.cg = { EG, ED };
      cuve(C, 500, CY, CW, CH, 0.16);
      path(C, `M${EG} 340 L${EG} 200 L458 200`); path(C, `M542 200 L${ED} 200 L${ED} 340`);
      // les électrodes : le graphite est plein, un métal est marqué de son nom
      this.elecs = [EG, ED].map((x) => E("rect", { x: x - 24, y: 330, width: 48, height: 220, class: "s-ink k-ink", "stroke-width": 3 }, C));
      this.depR = E("rect", { y: 392, height: 160, class: "f-a k-a", "stroke-width": 2.5 }, C);
      this.depT = lab(C, 0, 420, "", "el-g s-a", "middle", 28);
      this.mT = [lab(C, EG - 36, 300, "", "el-s s-ink", "end", 25), lab(C, ED + 36, 300, "", "el-s s-ink", "start", 25)];
      this.eT = [lab(C, EG - 46, 300, "E_{1}", "el-g s-ink", "end", 28), lab(C, ED + 46, 300, "E_{2}", "el-g s-ink", "start", 28)];
      this.G = generateur(C, 500, 200, 42);
      this.utT = lab(C, 500, 266, "", "el-g s-ink", "middle", 28);
      this.rsG = E("rect", { x: 580, y: 180, width: 76, height: 40, class: "s-bg k-ink", "stroke-width": 4 }, C);
      this.solT = lab(C, 500, 590, "", "el-s s-ink", "middle", 26);
      this.cptT = lab(C, 500, 304, "", "el-g s-a", "middle", 30);
      // les électrons : de l’anode à la cathode, par les fils et le générateur
      this.cEls = Array.from({ length: 6 }, () => charge(C, 13));
      this.cElF = fleche(C, 330, 162, 410, 162); this.cElT = lab(C, 312, 170, "e^{−}", "el-g s-ink", "end", 28);
      this.cCiF = fleche(C, 670, 162, 590, 162, true); this.cCiT = lab(C, 688, 170, "*I*", "el-g s-a", "start", 28);
      // les ions de la solution
      this.ions = ["cat", "cat", "cat", "an", "an", "an"].map((k, i) => ({ k, i, t: lab(C, 0, k === "cat" ? 432 + (i % 2) * 32 : 506 + (i % 2) * 34, "", k === "cat" ? "el-s s-a" : "el-s s-ink", "middle", 26) }));
      // la trace de leur trajet : elle reste une fois le mouvement fini
      this.fiC = fleche(C, 440, 383, 560, 383, true); this.fiA = fleche(C, 560, 568, 440, 568);
      // les bulles
      this.bul = [0, 1].map(() => Array.from({ length: 7 }, () => rond(C, 0, 0, 9, "s-bg k-ink")));
      this.bulT = [lab(C, 0, 352, "", "el-g s-ink", "middle", 28), lab(C, 0, 352, "", "el-g s-ink", "middle", 28)];
      this.nmG = [lab(C, EG, 646, "", "el-s s-ink", "middle", 26), lab(C, ED, 646, "", "el-s s-ink", "middle", 26)];
      this.nmB = [lab(C, EG, 686, "", "el-g s-a", "middle", 30), lab(C, ED, 686, "", "el-g s-a", "middle", 30)];
      // le compte : un rang d’électrons arrivés, un rang d’atomes formés
      this.cpG = E("g", {}, C);
      this.cpE = Array.from({ length: 12 }, (_, i) => charge(this.cpG, 14));
      this.cpA = Array.from({ length: 6 }, (_, i) => rond(this.cpG, 0, 0, 15, "f-a k-a"));
      this.cpTe = lab(this.cpG, 190, 652, "", "el-s s-ink", "start", 26);
      this.cpTa = lab(this.cpG, 190, 704, "", "el-s s-ink", "start", 26);

      /* ===== trois cuves à la suite ===== */
      const S = this.S = E("g", {}, g);
      const XS = [190, 500, 810];
      XS.forEach((x) => { cuve(S, x, 300, 230, 200, 0.2); line(S, x - 55, 240, x - 55, 440, "s-ink k-ink", 20); line(S, x + 55, 240, x + 55, 440, "s-ink k-ink", 20); });
      path(S, `M135 240 L135 180 L458 180`); path(S, `M245 240 L245 270 L445 270 L445 240`); path(S, `M555 240 L555 270 L755 270 L755 240`);
      path(S, `M865 240 L865 180 L542 180`);
      this.sG = generateur(S, 500, 180, 40);
      ["Ag^{+}", "Cu^{2+}", "Cr^{3+}"].forEach((n, i) => lab(S, XS[i], 540, n, "el-g s-ink", "middle", 30));
      this.sAt = XS.map((x, i) => {
        const nb = [6, 3, 2][i];
        const g2 = E("g", {}, S);
        const dots = Array.from({ length: nb }, (_, k) => rond(g2, x - 50 + (k % 3) * 50, 576 + Math.floor(k / 3) * 46, 17, "f-a k-a"));
        const t = lab(g2, x, 676, `${nb} ${["Ag", "Cu", "Cr"][i]}`, "el-g s-a", "middle", 30);
        return g2;
      });
      this.sTt = lab(S, 500, 712, "pour 6 électrons passés", "el-s s-c", "middle", 25);

      /* ===== trois montages à comparer ===== */
      const M = this.M = E("g", {}, g);
      this.sch = ["A", "B", "C"].map((n, i) => {
        const gg = E("g", {}, M), y = 130 + i * 200;
        cuve(gg, 500, y + 66, 380, 104, 0.3);
        path(gg, `M390 ${y + 90} L390 ${y + 28} L470 ${y + 28}`); path(gg, `M530 ${y + 28} L610 ${y + 28} L610 ${y + 90}`);
        rond(gg, 500, y + 28, 30, "s-bg k-ink"); lab(gg, 500, y + 38, "G", "el-g s-ink", "middle", 28);
        lab(gg, 440, y + 6, "+", "el-g s-ink", "middle", 28); lab(gg, 560, y + 6, "−", "el-g s-ink", "middle", 28);
        [390, 610].forEach((x) => E("rect", { x: x - 14, y: y + 82, width: 28, height: 76, class: "s-ink k-ink", "stroke-width": 2 }, gg));
        lab(gg, 140, y + 100, n, "el-t s-ink", "middle", 40);
        lab(gg, 270, y + 134, "Cl_{2}", "el-s s-ink", "middle", 28);
        lab(gg, 730, y + 134, "Sn", "el-s s-a", "middle", 28);
        const enA = i !== 1;                                  // le courant : dans B, la flèche est retournée
        fleche(gg, enA ? 385 : 315, y + 6, enA ? 315 : 385, y + 6, true);
        lab(gg, 292, y + 14, "*I*", "el-g s-a", "end", 28);
        if (i === 2) { [440, 500, 560].forEach((x) => { const e = charge(gg, 12); e.poser(x, y + 120, false); }); lab(gg, 500, y + 162, "e^{−}", "el-s s-ink", "middle", 26); }
        return gg;
      });
    },

    render() {
      const p = this.p, j = p.jeu;
      this.ti.set(p.tit, p.sub);
      show(this.P, j === "pile" ? 1 : 0); show(this.C, j === "cuve" ? 1 : 0); show(this.S, j === "serie" ? 1 : 0); show(this.M, j === "schema" ? 1 : 0);
      if (j === "pile") this.pile(); else if (j === "cuve") this.cuveR(); else if (j === "serie") this.serie();
    },

    pile() {
      const p = this.p, { XG, XD, YF } = this.pg;
      const gen = clamp(p.gen, 0, 1), dz = clamp(p.dz, -1, 1);
      show(this.pRes, 1 - gen); show(this.pGen, gen); show(this.pG.signes, clamp(p.sg, 0, 1));
      [[this.lz, dz], [this.lc, -dz]].forEach(([L, d]) => { const w = 62 + 34 * d; L.bas.setAttribute("x", (L.cx - w / 2).toFixed(1)); L.bas.setAttribute("width", w.toFixed(1)); });
      // la pile pousse les électrons de Zn vers Cu ; le générateur les pousse dans l’autre sens
      const sens = gen > 0.5 ? -1 : 1, D = (XD - XG) / 6;
      this.pEls.forEach((e, i) => {
        const a = (((i + 0.5 + sens * 6 * p.u) % 6) + 6) % 6, x = XG + a * D;
        e.poser(x, YF, false);
        show(e, p.el * (Math.abs(x - 500) < 74 ? 0 : clamp(Math.min(x - XG, XD - x) / 14, 0, 1)));
      });
      show(this.pElF, p.el); show(this.pElT, p.el);
      pose(this.pElF, sens > 0 ? 325 : 405, sens > 0 ? 405 : 325);
      show(this.anG, clamp(p.an, 0, 1));
      setFx(this.zz, dz > 0.5 ? "elle s’épaissit" : dz < -0.5 ? "elle maigrit" : "");
      show(this.zz, Math.abs(dz) > 0.5 ? 1 : 0);
    },

    cuveR() {
      const p = this.p, { EG, ED } = this.cg;
      const posD = p.pos === "d";                            // la borne + à droite
      this.G.poser(posD); show(this.G.signes, clamp(p.sg, 0, 1));
      const anX = posD ? ED : EG, caX = posD ? EG : ED;      // l’anode du côté de la borne +
      const mince = clamp(p.mince, 0, 1), cuivre = p.met === "cuivre";
      this.elecs.forEach((r, i) => {
        const x = i ? ED : EG, estAnode = x === anX, w = 48 + (cuivre ? (estAnode ? -28 : 30) * mince : 0);
        r.setAttribute("x", (x - w / 2).toFixed(1)); r.setAttribute("width", w.toFixed(1));
        r.setAttribute("class", `${cuivre || (p.met === "or" && i === 0) ? "f-a" : "s-ink"} k-ink`);
      });
      this.mT.forEach((t, i) => setFx(t, p.met === "or" ? ["plaque de cuivre", "graphite"][i] : cuivre ? ((i ? ED : EG) === anX ? "Cu impur" : "Cu") : p.met === "cle" && !i ? "clé" : ""));
      show(this.eT[0], p.e1); show(this.eT[1], p.e1);
      // le dépôt sur la cathode
      const dep = clamp(p.dep, 0, 1), dw = 48 + 56 * dep;
      this.depR.setAttribute("x", (caX - dw / 2).toFixed(1)); this.depR.setAttribute("width", dw.toFixed(1));
      show(this.depR, dep > 0.02 ? 1 : 0);
      this.depT.setAttribute("x", caX < 500 ? caX - dw / 2 - 12 : caX + dw / 2 + 12);
      this.depT.setAttribute("text-anchor", caX < 500 ? "end" : "start");
      setFx(this.depT, dep > 0.5 && ["Sn", "Au", "Ni"].includes(p.ion) ? p.ion : ""); show(this.depT, dep > 0.5 ? 1 : 0);
      setFx(this.solT, p.sol); setFx(this.cptT, p.cpt); show(this.cptT, p.cpt ? 1 : 0);
      setFx(this.utT, p.ut); show(this.utT, p.ut ? 1 : 0); show(this.rsG, clamp(p.rs, 0, 1));
      // les électrons : le long du fil, de l’anode à la cathode
      const sens = posD ? -1 : 1;
      const C1 = chemin([[EG, 330], [EG, 200], [ED, 200], [ED, 330]]);
      this.cEls.forEach((e, i) => {
        const s = ((i + 0.5) / 6) * C1.lon + sens * C1.lon * p.u;
        const [x, y] = C1.en(s);
        e.poser(x, y, false);
        // caché derrière le générateur, et derrière la résistance quand elle est là
        show(e, p.el * (y < 210 && (Math.abs(x - 500) < 70 || (p.rs > 0.5 && x > 565 && x < 671)) ? 0 : 1));
      });
      show(this.cElF, p.el); show(this.cElT, p.el);
      pose(this.cElF, sens > 0 ? 330 : 410, sens > 0 ? 410 : 330);
      show(this.cCiF, p.ci); show(this.cCiT, p.ci);
      pose(this.cCiF, sens > 0 ? 670 : 590, sens > 0 ? 590 : 670);
      // les ions : cations vers la cathode, anions vers l’anode ; immobiles tant que im = 0
      const x0 = 366, L = 268, vc = caX > anX ? 1 : -1;
      this.ions.forEach((o) => {
        const cat = o.k === "cat", noms = p.ion === "eau" ? ["Na^{+}", "SO_{4}^{2−}"] : p.ion === "Au" ? ["Au^{3+}", "Cl^{−}"] : p.ion === "Cu" ? ["Cu^{2+}", ""] : ["Sn^{2+}", "Cl^{−}"];
        setFx(o.t, noms[cat ? 0 : 1]);
        const a = ((((o.i % 3) / 3 + 0.12 + (cat ? 0 : 0.16) + (cat ? vc : -vc) * p.u * clamp(p.im, 0, 1)) % 1) + 1) % 1;
        const x = x0 + a * L;
        o.t.setAttribute("x", x.toFixed(1));
        show(o.t, p.io * clamp(Math.min(x - x0, x0 + L - x) / 24 + 0.35, 0, 1));
      });
      const fi = clamp(p.fi, 0, 1);
      show(this.fiC, fi); show(this.fiA, fi);
      pose(this.fiC, vc > 0 ? 440 : 560, vc > 0 ? 560 : 440); pose(this.fiA, vc > 0 ? 560 : 440, vc > 0 ? 440 : 560);
      // les bulles montent le long de l’électrode
      [[anX, clamp(p.bu, 0, 1), 0], [caX, clamp(p.bc, 0, 1), 1]].forEach(([x, o, k]) => {
        const cote = x < 500 ? -1 : 1;
        this.bul[k].forEach((b, i) => {
          const h = ((i / 7 + p.u * 1.5) % 1 + 1) % 1;
          b.setAttribute("cx", (x + cote * (40 + (i % 2) * 16)).toFixed(1)); b.setAttribute("cy", (536 - h * 156).toFixed(1));
          show(b, o);
        });
        this.bulT[k].setAttribute("x", x + cote * 62);
        setFx(this.bulT[k], p.ion === "eau" ? (k ? "H_{2}" : "O_{2}") : "Cl_{2}");
        show(this.bulT[k], clamp(o * 2 - 1, 0, 1));
      });
      // anode et cathode, sous chaque électrode
      const nm = p.gs > 0 ? 0 : clamp(p.nm, 0, 1);          // le compte des électrons prend leur place
      [EG, ED].forEach((x, i) => {
        const an = x === anX;
        setFx(this.nmG[i], an ? "oxydation" : "réduction"); setFx(this.nmB[i], an ? "anode" : "cathode");
        show(this.nmG[i], nm); show(this.nmB[i], nm);
      });
      // le compte des électrons et des atomes : deux rangs, sous la cuve
      const gn = clamp(Math.round(p.gn), 0, 12), na = Math.floor(gn / 2);
      show(this.cpG, p.gs);
      this.cpE.forEach((e, i) => { e.poser(430 + i * 38 + Math.floor(i / 2) * 6, 644, false); show(e, i < gn ? 1 : 0); });
      this.cpA.forEach((c, i) => { c.setAttribute("cx", 450 + i * 82); c.setAttribute("cy", 696); show(c, i < na ? 1 : 0); });
      setFx(this.cpTe, `e^{−} : ${gn}`); setFx(this.cpTa, `Sn : ${na}`);
    },

    serie() {
      const d = clamp(this.p.sr, 0, 1);
      this.sAt.forEach((g2) => show(g2, d));
      show(this.sTt, d);
      this.sG.poser(false);
    },
  });
}
