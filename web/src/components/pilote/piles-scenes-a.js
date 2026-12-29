/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les piles » (V3), première partie. Types existants, copiés et adaptés, sans rien importer d’une autre leçon :
 *   - `circuit` (de dipole-rc), avec le jeu `pile` décidé le 24 décembre : deux béchers, deux lames, un fil, un pont ;
 *   - `echelle` (d’evolution-spontanee), réduite à l’axe des quotients d’une oxydoréduction.
 *
 * `circuit`, paramètres :
 *   jeu   'pile' ; 'becher' (l’énigme : un seul bécher) ; 'volta' (l’empilement de 1800) ; 'retour' (bécher et pile côte à côte)
 *   g, d  le métal de la lame de gauche et celui de droite ('' : pas de lame)
 *   fil   le fil et l’appareil ; app 'A' ou 'V' ; brn 0, 1 (A ou V à gauche, COM à droite), 2 (l’inverse) ; lec, vl : la lecture
 *   pont  le pont salin ; ion : ses ions, nommés ; ib 0 → 1 : ils se déplacent, NO₃⁻ vers la borne −
 *   el    les électrons du fil, de la borne − à la borne + ; u : leur avance ; ci : la flèche du courant I
 *   sg    les signes + et − ; nm : oxydation et réduction, anode et cathode ; neg 'g' ou 'd' : le côté de la borne −
 *   us 0 → 1 : la lame de la borne − maigrit, l’autre s’épaissit ; ep : la solution de la borne + n’a plus d’ions
 *   io    les ions des solutions ; cl : une ligne sous chaque bécher (cg, cd)
 * Les électrons ne sortent jamais des métaux, les ions jamais des solutions et du pont. Un seul paramètre par mouvement.
 */
import { AXES } from "./piles-outils";

export const ION = { Zn: "Zn^{2+}", Cu: "Cu^{2+}", Ag: "Ag^{+}", Ni: "Ni^{2+}", Fe: "Fe^{2+}", X: "", Y: "" };

export function scenesA(ctx, O) {
  const { E, clamp, lerp, show, scene, defs } = ctx;
  const { setFx, titre, lab } = O;
  [["piarw", "s-ink"], ["piarwA", "s-a"]].forEach(([id, c]) => {
    const mk = E("marker", { id, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "5", markerHeight: "5", orient: "auto-start-reverse" }, defs);
    E("path", { d: "M0 0L10 5L0 10z", class: c }, mk);
  });

  /* ---------- la géométrie de la pile ---------- */
  const XG = 240, XD = 760, YF = 196;                      // les deux lames, le fil
  const BY0 = 352, BH = 236, BW = 316, NIV = 0.2;          // les béchers
  const YL = BY0 + BH * NIV, YP0 = 282, YP1 = 540;         // la surface du liquide ; le haut et le bas des lames
  const LW = 62;                                           // la largeur d’une lame
  const TY = 306, TH = 44, TX0 = 356, TX1 = 644, TB = 496; // le pont : son axe horizontal, son épaisseur, ses pieds
  const RA = 38;                                           // l’appareil

  const line = (parent, x1, y1, x2, y2, cls = "k-ink", w = 4, extra = {}) => E("line", { x1, y1, x2, y2, class: cls, "stroke-width": w, "stroke-linecap": "round", ...extra }, parent);
  const fleche = (parent, x1, y1, x2, y2, accent) => line(parent, x1, y1, x2, y2, accent ? "k-a" : "k-ink", 5, { "marker-end": accent ? "url(#piarwA)" : "url(#piarw)" });
  const pose = (l, x1, x2) => { l.setAttribute("x1", x1); l.setAttribute("x2", x2); };
  /** une charge : un disque avec un + ou un − */
  function charge(parent, r = 13) {
    const g = E("g", {}, parent);
    E("circle", { cx: 0, cy: 0, r, class: "s-bg k-ink", "stroke-width": 2.6 }, g);
    line(g, -r * 0.5, 0, r * 0.5, 0, "k-ink", 3);
    g.__v = line(g, 0, -r * 0.5, 0, r * 0.5, "k-ink", 3);
    g.poser = (x, y, plus) => { g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); show(g.__v, plus ? 1 : 0); };
    return g;
  }
  /** un bécher : le liquide (sa classe change), puis le contour */
  function becher(parent, cx, y0, w, h, niveau = NIV) {
    const x0 = cx - w / 2, x1 = cx + w / 2, y1 = y0 + h, yl = y0 + h * niveau;
    const liq = E("path", { d: `M${x0 + 2} ${yl} L${x0 + 2} ${y1 - 18} Q${x0 + 2} ${y1 - 2} ${x0 + 20} ${y1 - 2} L${x1 - 20} ${y1 - 2} Q${x1 - 2} ${y1 - 2} ${x1 - 2} ${y1 - 18} L${x1 - 2} ${yl} Z`, class: "f-b" }, parent);
    E("path", { d: `M${x0} ${y0} L${x0} ${y1 - 18} Q${x0} ${y1} ${x0 + 20} ${y1} L${x1 - 20} ${y1} Q${x1} ${y1} ${x1} ${y1 - 18} L${x1} ${y0}`, class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, parent);
    line(parent, x0 + 3, yl, x1 - 3, yl, "k-dim", 2);
    return liq;
  }
  const bleu = (el, o) => { el.style.opacity = o; };

  scene("circuit", {
    p: {
      jeu: "pile", g: "Zn", d: "Cu", fil: 0, app: "A", brn: 0, lec: "", vl: 0, pont: 0, ion: 0, ib: 0, el: 0, u: 0, ci: 0,
      sg: 0, nm: 0, neg: "g", us: 0, ep: 0, io: 1, cl: 0, cg: "", cd: "", th: 0, dep: 0, rv: 0, tit: "", sub: "",
    },
    build(g) {
      this.ti = titre(g, "", "");
      /* ===== la pile ===== */
      const P = this.P = E("g", {}, g);
      this.bg = becher(P, XG, BY0, BW, BH); this.bd = becher(P, XD, BY0, BW, BH);
      // le pont salin, sous les lames
      this.pontG = E("g", {}, P);
      E("path", { d: `M${TX0} ${TB} L${TX0} ${TY + 24} Q${TX0} ${TY} ${TX0 + 24} ${TY} L${TX1 - 24} ${TY} Q${TX1} ${TY} ${TX1} ${TY + 24} L${TX1} ${TB}`, class: "k-ink nofill", "stroke-width": TH }, this.pontG);
      this.pontIn = E("path", { d: `M${TX0} ${TB + 1} L${TX0} ${TY + 24} Q${TX0} ${TY} ${TX0 + 24} ${TY} L${TX1 - 24} ${TY} Q${TX1} ${TY} ${TX1} ${TY + 24} L${TX1} ${TB + 1}`, class: "nofill", "stroke-width": TH - 8 }, this.pontG);
      this.pontIn.style.stroke = "var(--st-bg)";
      this.pontT = lab(this.pontG, 500, 372, "pont salin", "pi-s s-c", "middle", 24);
      this.ionG = E("g", {}, this.pontG);
      this.iN = lab(this.ionG, 440, TY + 9, "NO_{3}^{−}", "pi-l s-ink", "middle", 25);
      this.iK = lab(this.ionG, 560, TY + 9, "K^{+}", "pi-l s-ink", "middle", 25);
      this.ifG = E("g", {}, this.pontG);
      this.fN = fleche(this.ifG, 490, TY, 450, TY); this.fK = fleche(this.ifG, 510, TY, 556, TY);
      // le fil et l’appareil
      this.filG = E("g", {}, P);
      E("path", { d: `M${XG} ${YP0} L${XG} ${YF} L${XD} ${YF} L${XD} ${YP0}`, class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, this.filG);
      // les lames : une partie hors du liquide, une partie immergée qui maigrit ou s’épaissit
      const lame = (cx) => {
        const gg = E("g", {}, P);
        const bas = E("rect", { y: YL, height: YP1 - YL, class: "f-c k-ink", "stroke-width": 3.5 }, gg);
        E("rect", { x: cx - LW / 2, y: YP0, width: LW, height: YL - YP0 + 2, class: "s-bg k-ink", "stroke-width": 3.5 }, gg);
        const n = lab(gg, cx, YP0 + 58, "", "pi-g s-ink", "middle", 28);
        return { gg, bas, n, cx };
      };
      this.lg = lame(XG); this.ld = lame(XD);
      // électrons du fil
      this.elG = E("g", {}, P);
      this.els = Array.from({ length: 6 }, () => charge(this.elG, 13));
      this.appG = E("g", {}, P);
      E("circle", { cx: 500, cy: YF, r: RA, class: "s-bg k-ink", "stroke-width": 4 }, this.appG);
      this.appT = lab(this.appG, 500, YF + 10, "A", "pi-g s-ink", "middle", 28);
      this.lecT = lab(this.appG, 500, YF + 74, "", "pi-g s-a", "middle", 28);
      this.bG = lab(this.appG, 448, YF + 38, "", "pi-s s-ink", "end", 24);
      this.bD = lab(this.appG, 552, YF + 38, "", "pi-s s-ink", "start", 24);
      this.elF = E("g", {}, P);
      this.elA = fleche(this.elF, 320, YF - 34, 410, YF - 34);
      this.elT = lab(this.elF, 306, YF - 26, "e^{−}", "pi-g s-ink", "end", 28);
      this.ciG = E("g", {}, P);
      this.ciA = fleche(this.ciG, 680, YF - 34, 590, YF - 34, true);
      this.ciT = lab(this.ciG, 696, YF - 26, "*I*", "pi-g s-a", "start", 28);
      // les signes
      this.sgG = E("g", {}, P);
      this.s1 = charge(this.sgG, 21); this.s2 = charge(this.sgG, 21);
      // les ions des solutions
      this.ioG = E("g", {}, P);
      this.i1 = lab(this.ioG, XG - 98, 472, "", "pi-l s-ink", "middle", 25);
      this.i2 = lab(this.ioG, XD + 98, 472, "", "pi-l s-ink", "middle", 25);
      // sous les béchers
      this.n1 = lab(P, XG, 628, "", "pi-l s-ink", "middle", 25); this.n2 = lab(P, XD, 628, "", "pi-l s-ink", "middle", 25);
      this.m1 = lab(P, XG, 664, "", "pi-g s-ink", "middle", 28); this.m2 = lab(P, XD, 664, "", "pi-g s-ink", "middle", 28);

      /* ===== un seul bécher : l’énigme ===== */
      const B = this.B = E("g", {}, g);
      this.bb = becher(B, 430, 210, 400, 370, 0.24);
      E("rect", { x: 392, y: 150, width: 76, height: 360, class: "s-bg k-ink", "stroke-width": 3.5 }, B);
      lab(B, 430, 205, "Zn", "pi-g s-ink", "middle", 28);
      this.dep = E("path", { d: "M384 330 q-10 14 0 28 q-12 16 0 32 q-10 16 0 32 q-12 16 0 32 q-8 14 0 28 l0 36 L476 518 L476 482 q10 -14 0 -28 q12 -16 0 -32 q10 -16 0 -32 q12 -16 0 -32 q8 -14 0 -28 Z", class: "f-a k-a", "stroke-width": 2.5 }, B);
      this.depT = lab(B, 430, 432, "Cu", "pi-g s-ink", "middle", 28);
      lab(B, 430, 622, "solution de sulfate de cuivre", "pi-s s-c", "middle", 24);
      const TG = this.thG = E("g", {}, B);                  // le thermomètre : il paraît avec la réponse
      E("rect", { x: 566, y: 180, width: 26, height: 300, rx: 13, class: "s-bg k-ink", "stroke-width": 3 }, TG);
      E("circle", { cx: 579, cy: 492, r: 24, class: "s-a k-ink", "stroke-width": 3 }, TG);
      this.thC = E("rect", { x: 573, width: 12, class: "s-a" }, TG);
      this.thF = fleche(B, 690, 380, 690, 280, true);
      this.thT = lab(B, 712, 340, "il chauffe", "pi-l s-a", "start", 25);

      /* ===== l’empilement de 1800 ===== */
      const V = this.V = E("g", {}, g);
      const H = 30;
      const L3 = [["zinc", "f-c k-ink"], ["carton", "s-bg k-dim"], ["cuivre", "f-a k-ink"]];
      for (let i = 0; i < 12; i++) {
        const [nom, cls] = L3[i % 3];
        E("rect", { x: 330, y: 560 - i * (H + 2), width: 250, height: H, rx: 4, class: cls, "stroke-width": 2.5 }, V);
        if (i < 3) { line(V, 592, 575 - i * (H + 2), 640, 575 - i * 46, "k-dim", 2); lab(V, 650, 583 - i * 46, nom, "pi-l s-ink", "start", 25); }
      }
      E("path", { d: `M455 ${560 - 11 * (H + 2)} L455 164 L200 164 L200 340 M200 420 L200 618 L455 618 L455 590`, class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, V);
      E("circle", { cx: 200, cy: 380, r: 40, class: "s-bg k-ink", "stroke-width": 4 }, V);
      lab(V, 200, 390, "A", "pi-g s-ink", "middle", 28);
      this.vR = lab(V, 650, 300, "", "pi-l s-a", "start", 25); this.vR2 = lab(V, 650, 340, "", "pi-l s-a", "start", 25);

      /* ===== le retour : le bécher et la pile, côte à côte ===== */
      const R = this.R = E("g", {}, g);
      becher(R, 180, 300, 230, 220, 0.24);
      E("rect", { x: 152, y: 250, width: 56, height: 220, class: "s-bg k-ink", "stroke-width": 3.5 }, R);
      lab(R, 180, 290, "Zn", "pi-g s-ink", "middle", 28);
      lab(R, 246, 446, "Cu^{2+}", "pi-l s-ink", "middle", 25);
      lab(R, 180, 570, "un seul bécher", "pi-s s-c", "middle", 24);
      [[560, "Zn", 489, "Zn^{2+}"], [850, "Cu", 921, "Cu^{2+}"]].forEach(([cx, m, xi, ion]) => {
        bleu(becher(R, cx, 300, 230, 220, 0.24), m === "Cu" ? 1 : 0.3);
        E("rect", { x: cx - 28, y: 250, width: 56, height: 220, class: "s-bg k-ink", "stroke-width": 3.5 }, R);
        lab(R, cx, 290, m, "pi-g s-ink", "middle", 28);
        lab(R, xi, 486, ion, "pi-l s-ink", "middle", 25);
      });
      E("path", { d: "M560 250 L560 190 L850 190 L850 250", class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, R);
      E("path", { d: "M640 440 L640 290 L770 290 L770 440", class: "k-ink nofill", "stroke-width": 26, "stroke-linejoin": "round" }, R);
      E("path", { d: "M640 441 L640 290 L770 290 L770 441", class: "nofill", "stroke-width": 19, "stroke-linejoin": "round" }, R).style.stroke = "var(--st-bg)";
      lab(R, 705, 570, "la pile", "pi-s s-c", "middle", 24);
      this.rv = E("g", {}, R);
      E("path", { d: "M210 388 Q242 388 246 414", class: "k-ink nofill", "stroke-width": 5, "marker-end": "url(#piarw)" }, this.rv);
      lab(this.rv, 180, 398, "e^{−}", "pi-g s-ink", "middle", 28);
      line(this.rv, 640, 160, 770, 160, "k-ink", 5, { "marker-end": "url(#piarw)" });
      lab(this.rv, 626, 168, "e^{−}", "pi-g s-ink", "end", 28);
      lab(this.rv, 180, 612, "de la chaleur", "pi-l s-ink", "middle", 25);
      lab(this.rv, 705, 612, "un courant électrique", "pi-l s-ink", "middle", 25);
    },
    render() {
      const p = this.p, j = p.jeu;
      this.ti.set(p.tit, p.sub);
      show(this.P, j === "pile" ? 1 : 0); show(this.B, j === "becher" ? 1 : 0); show(this.V, j === "volta" ? 1 : 0); show(this.R, j === "retour" ? 1 : 0);
      if (j === "becher") {
        show(this.dep, p.dep); show(this.depT, p.dep);
        bleu(this.bb, 1 - 0.45 * p.dep);
        show(this.thG, clamp(p.th * 5, 0, 1));
        const h = 70 + 150 * clamp(p.th, 0, 1);
        this.thC.setAttribute("y", (480 - h).toFixed(1)); this.thC.setAttribute("height", h.toFixed(1));
        show(this.thF, clamp(p.th * 2 - 1, 0, 1)); show(this.thT, clamp(p.th * 2 - 1, 0, 1));
        return;
      }
      if (j === "volta") { setFx(this.vR, "carton trempé :"); setFx(this.vR2, "un courant qui dure"); show(this.vR, p.rv); show(this.vR2, p.rv); return; }
      if (j === "retour") { show(this.rv, p.rv); return; }

      /* la pile */
      const gNeg = p.neg === "g", us = clamp(p.us, 0, 1);
      [[this.lg, p.g, gNeg], [this.ld, p.d, !gNeg]].forEach(([L, m, neg]) => {
        show(L.gg, m ? 1 : 0); if (!m) return;
        const w = LW + (neg ? -30 : 30) * us;
        L.bas.setAttribute("x", (L.cx - w / 2).toFixed(1)); L.bas.setAttribute("width", w.toFixed(1));
        setFx(L.n, m);
      });
      // une solution n’est bleue que si elle contient des ions cuivre
      const teinte = (m) => (m === "Cu" || m === "bleu" ? 1 : 0.3);
      const vide = 1 - 0.7 * clamp(p.ep, 0, 1);
      bleu(this.bg, teinte(p.g) * (gNeg ? 1 : vide)); bleu(this.bd, teinte(p.d || "bleu") * (gNeg ? vide : 1));
      show(this.ioG, p.io);
      setFx(this.i1, ION[p.g] || ""); setFx(this.i2, ION[p.d || "Cu"] || "");
      show(this.i1, gNeg ? 1 : 1 - clamp(p.ep, 0, 1)); show(this.i2, gNeg ? 1 - clamp(p.ep, 0, 1) : 1);

      show(this.filG, p.fil); show(this.appG, p.fil);
      setFx(this.appT, p.app); setFx(this.lecT, p.lec); show(this.lecT, p.vl);
      const bA = p.app, noms = p.brn === 1 ? [bA, "COM"] : p.brn === 2 ? ["COM", bA] : ["", ""];
      setFx(this.bG, noms[0]); setFx(this.bD, noms[1]);

      show(this.pontG, p.pont);
      const ib = clamp(p.ib, 0, 1), s = gNeg ? 1 : -1;       // NO₃⁻ va vers la borne −
      // avant la réponse, chaque ion est dessiné du côté où il ne va pas : la figure ne la donne pas. Ils s’effacent, puis
      // reparaissent au milieu et s’écartent, chacun avec sa flèche.
      const av = ib < 0.4, ec = av ? -56 : lerp(56, 92, clamp((ib - 0.4) / 0.6, 0, 1));
      this.iN.setAttribute("x", (500 - s * ec).toFixed(1)); this.iK.setAttribute("x", (500 + s * ec).toFixed(1));
      show(this.ionG, p.ion * (av ? 1 - ib / 0.4 : clamp((ib - 0.4) / 0.2, 0, 1)));
      const a1 = s > 0 ? [490, 450] : [510, 550], a2 = s > 0 ? [510, 556] : [490, 444];
      pose(this.fN, ...a1); pose(this.fK, ...a2);
      show(this.ifG, clamp((ib - 0.8) / 0.2, 0, 1));

      /* électrons : une file régulière qui avance d’un nombre entier de places, de la borne − à la borne + */
      show(this.elG, p.el); show(this.elF, p.el);
      const X0 = XG, X1 = XD, D = (X1 - X0) / 6, sg = gNeg ? 1 : -1;
      this.els.forEach((e, i) => {
        const a = (((i + 0.5 + sg * 3 * p.u) % 6) + 6) % 6, x = X0 + a * D;
        e.poser(x, YF, false);
        show(e, Math.abs(x - 500) < RA + 14 ? 0 : clamp(Math.min(x - X0, X1 - x) / 14, 0, 1));
      });
      pose(this.elA, sg > 0 ? 320 : 410, sg > 0 ? 410 : 320);
      show(this.ciG, p.ci);
      pose(this.ciA, sg > 0 ? 680 : 590, sg > 0 ? 590 : 680);

      show(this.sgG, p.sg);
      this.s1.poser(XG - 58, 258, !gNeg); this.s2.poser(XD + 58, 258, gNeg);
      if (p.nm > 0.01) {
        const ox = ["oxydation", "anode"], re = ["réduction", "cathode"];
        const [a, b] = gNeg ? [ox, re] : [re, ox];
        setFx(this.n1, a[0]); setFx(this.n2, b[0]); setFx(this.m1, a[1]); setFx(this.m2, b[1]);
        [this.n1, this.n2, this.m1, this.m2].forEach((t) => show(t, p.nm));
      } else {
        setFx(this.n1, p.cg); setFx(this.n2, p.cd); show(this.n1, p.cl); show(this.n2, p.cl); show(this.m1, 0); show(this.m2, 0);
      }
    },
  });

  /* ==========================================================================================================
   *  echelle : l’axe des quotients (une graduation : × 10) ; x : la part du chemin de Q_r vers K, en puissances de 10
   * ========================================================================================================== */
  const AX0 = 96, AX1 = 904, AY = 400;
  const EQ = { ni: ["Zn_{(s)} + Ni^{2+}_{(aq)}", "Zn^{2+}_{(aq)} + Ni_{(s)}"], cu: ["Zn_{(s)} + Cu^{2+}_{(aq)}", "Zn^{2+}_{(aq)} + Cu_{(s)}"] };
  scene("echelle", {
    p: { ax: "ni", x: 0, kv: 1, qv: 1, us: 0, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      this.e1 = lab(g, 210, 162, "", "pi-l s-ink", "start", 25);
      this.ea = lab(g, 150, 206, "⇄", "pi-g s-ink", "middle", 30);
      this.e2 = lab(g, 210, 206, "", "pi-l s-ink", "start", 25);
      this.t1 = lab(g, 150, 168, "1", "pi-s s-c", "middle", 22); this.t2 = lab(g, 150, 246, "2", "pi-s s-c", "middle", 22);
      line(g, AX0, AY, AX1 + 18, AY, "k-ink", 3, { "marker-end": "url(#arw)" });
      this.ticks = Array.from({ length: 7 }, () => line(g, 0, AY - 8, 0, AY + 8, "k-ink", 2.5));
      this.tl = Array.from({ length: 7 }, () => lab(g, 0, AY + 44, "", "pi-s s-c", "middle", 24));
      this.kG = E("g", {}, g);
      this.kL = line(this.kG, 0, AY - 20, 0, AY + 62, "k-ink", 3, { "stroke-dasharray": "6 5" });
      this.kT = lab(this.kG, 0, AY + 98, "", "pi-g s-ink", "middle", 28);
      this.cG = E("g", {}, g);
      this.cC = E("circle", { cy: AY, r: 12, class: "s-a" }, this.cG);
      this.cT = lab(this.cG, 0, AY - 36, "", "pi-g s-a", "middle", 28);
      this.uT = lab(g, 500, AY + 160, "", "pi-l s-ink", "middle", 25);
    },
    render() {
      const p = this.p, A = AXES[p.ax] || AXES.ni, X = (l) => AX0 + ((clamp(l, A.lo, A.hi) - A.lo) / (A.hi - A.lo)) * (AX1 - AX0);
      this.ti.set(p.tit, p.sub);
      setFx(this.e1, EQ[p.ax][0]); setFx(this.e2, EQ[p.ax][1]);
      const v0 = Math.ceil(A.lo / A.pas) * A.pas;
      this.ticks.forEach((t, i) => {
        const v = v0 + i * A.pas, on = v <= A.hi;
        show(t, on ? 1 : 0); show(this.tl[i], on ? 1 : 0); if (!on) return;
        t.setAttribute("x1", X(v).toFixed(1)); t.setAttribute("x2", X(v).toFixed(1));
        this.tl[i].setAttribute("x", X(v).toFixed(1)); setFx(this.tl[i], v === 0 ? "1" : `10^{${v < 0 ? "−" : ""}${Math.abs(v)}}`);
      });
      const kl = Math.log10(A.K), kx = X(kl), m = Math.round(A.K / 10 ** Math.floor(kl + 1e-9));
      show(this.kG, p.kv);
      this.kL.setAttribute("x1", kx.toFixed(1)); this.kL.setAttribute("x2", kx.toFixed(1)); this.kT.setAttribute("x", Math.min(kx, 830).toFixed(1));
      setFx(this.kT, `*K* = ${m > 1 ? `${m}·` : ""}10^{${Math.floor(kl + 1e-9)}}`);
      const x = clamp(p.x, 0, 1), cx = X(kl * x);
      show(this.cG, p.qv);
      this.cC.setAttribute("cx", cx.toFixed(1)); this.cT.setAttribute("x", clamp(cx, 170, 850).toFixed(1));
      setFx(this.cT, x <= 0.001 ? "*Q*_{r,i} = 1" : x >= 0.999 ? "*Q*_{r} = *K*" : "*Q*_{r}");
      setFx(this.uT, "pile usée : *I* = 0"); show(this.uT, p.us);
    },
  });
}
