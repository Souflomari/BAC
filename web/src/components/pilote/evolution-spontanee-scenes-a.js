/* eslint-disable */
// @ts-nocheck
/**
 * Scène de « Évolution spontanée d’un système chimique » (V3) : `echelle`, copie adaptée de la scène `axe`
 * d’acides-bases (l’axe des pH devient l’axe des quotients, le pK_A devient la marque K, le curseur de pH
 * devient le curseur Q_r) avec les barres de `barres` pour les quantités.
 *
 * UN SEUL paramètre continu, `x` (0 = état initial, 1 = équilibre), pilote à la fois les barres (quantités de
 * matière en mmol, ou concentrations en oxydoréduction) et la place du curseur de Q_r sur l’axe en puissances
 * de 10. Tout vient de `evolution-spontanee-outils.js` : composition `n1..n4` (mmol) et équilibre résolu par
 * le code ; en oxydoréduction (`mode: "r"`), x est la fraction du chemin parcouru par log Q_r.
 *
 * Règle M9 : avant chaque question, ni le curseur (`qv`), ni les domaines (`dom`), ni les barres finales ne
 * sont montrés quand leur place donnerait la réponse ; les lectures (`nlab`) ne s’écrivent qu’à l’arrêt.
 */
import {
  K, REDOX, AXE_A, CRITERE, V_ML, ESPECES, qrDe, etatDe, redoxEtat, qAff, nAff, fr, sciF,
} from "./evolution-spontanee-outils";

export function scenesA(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;

  const AX0 = 96, AX1 = 904, AY = 312;
  const BY = 560, HB = 116;                                  // base et hauteur maximale des barres
  const xBarres = (mode) => (mode === "r" ? [330, 670] : [186, 395, 605, 814]);
  const AXE_C = { lo: 0, hi: 6, pas: 1 };                      // axe de l'étape « critère » (K = 2,5 × 10⁴, Q_r,i = 50)
  const ECHELLE_NOTE = "une graduation : × 10";

  scene("echelle", {
    p: {
      mode: "a", ac: 0, n1: 1, n2: 1, n3: 1, n4: 1, x: 0,
      ax: 0, kv: 0, qv: 0, qn: 0, dom: 0, hl: 0, fant: 0, fl: 0, un: 0, dbl: 0,
      bars: 1, nlab: 1, stat: 0, cl: 0, eq: 1, note: 0, tit: "", sub: "",
    },
    build(g) {
      this.ti = titre(g, "", "");

      /* ----- l'équation, sur deux rangées coupées à la double flèche ----- */
      this.eqG = E("g", {}, g);
      this.eq1 = lab(this.eqG, 170, 122, "", "es-l s-ink", "start", 25);
      this.eqA = lab(this.eqG, 118, 160, "⇄", "es-g s-ink", "middle", 30);
      this.eq2 = lab(this.eqG, 170, 160, "", "es-l s-ink", "start", 25);
      this.eqT1 = lab(this.eqG, 118, 128, "1", "es-s s-c", "middle", 20);
      this.eqT2 = lab(this.eqG, 118, 196, "2", "es-s s-c", "middle", 20);

      /* ----- notes ----- */
      this.noteCalc = lab(g, 96, 240, "quantités calculées", "es-s s-c", "start", 22);
      this.noteGrad = lab(g, AX1, 194, ECHELLE_NOTE, "es-s s-c", "end", 22);
      this.noteSol = lab(g, 96, 240, "Zn(s) et Ni(s) : hors du quotient de réaction", "es-s s-c", "start", 22);

      /* ----- l'axe des quotients ----- */
      this.axG = E("g", {}, g);
      E("line", { x1: AX0, y1: AY, x2: AX1 + 18, y2: AY, class: "k-ink", "stroke-width": 3, "marker-end": "url(#arw)" }, this.axG);
      this.ticks = [];
      for (let i = 0; i <= 24; i++) this.ticks.push(E("line", { y1: AY - 6, y2: AY + 8, class: "k-ink", "stroke-width": 2 }, this.axG));
      this.tl = [];
      for (let i = 0; i < 8; i++) this.tl.push(lab(this.axG, 0, AY + 40, "", "es-s s-c", "middle", 22));
      this.unL = E("line", { y1: AY + 50, y2: AY + 50, class: "k-a", "stroke-width": 4 }, this.axG);

      /* ----- domaines : sens direct (1) à gauche de K, sens inverse (2) à droite ----- */
      this.domG = E("g", {}, g);
      this.domL = E("rect", { y: 245, height: 8, rx: 3, class: "f-c k-line", "stroke-width": 1.5 }, this.domG);
      this.domR = E("rect", { y: 245, height: 8, rx: 3, class: "f-c k-line", "stroke-width": 1.5 }, this.domG);
      this.domTL = lab(this.domG, 0, 236, "sens direct (1)", "es-l s-ink", "middle", 24);
      this.domTR = lab(this.domG, 0, 236, "sens inverse (2)", "es-l s-ink", "middle", 24);

      /* ----- la marque K ----- */
      this.kG = E("g", {}, g);
      this.kLine = E("line", { y1: AY - 14, y2: AY + 52, class: "k-ink", "stroke-width": 3, "stroke-dasharray": "6 4" }, this.kG);
      this.kTxt = lab(this.kG, 0, AY + 98, "", "es-g s-ink", "middle", 26);
      this.dblG = E("g", {}, g);
      this.dblD = E("line", { y1: AY + 62, y2: AY + 62, class: "k-ink", "stroke-width": 3, "marker-end": "url(#arw)" }, this.dblG);
      this.dblI = E("line", { y1: AY + 62, y2: AY + 62, class: "k-ink", "stroke-width": 3, "marker-end": "url(#arw)" }, this.dblG);
      this.dblT1 = lab(this.dblG, 0, AY + 69, "1", "es-g s-ink", "start", 24);
      this.dblT2 = lab(this.dblG, 0, AY + 69, "2", "es-g s-ink", "end", 24);

      /* ----- trajets fantômes (et flèche du curseur vers K) ----- */
      this.ft = [0, 1, 2].map((i) => {
        const gg = E("g", {}, g);
        const ln = E("line", { class: "k-ink", "stroke-width": 3, "marker-end": "url(#arw)" }, gg);
        const pt = E("circle", { r: 6, class: "s-ink" }, gg);
        const tx = lab(gg, 0, 0, "", "es-l s-ink", "start", 23);
        return { gg, ln, pt, tx };
      });

      /* ----- le curseur de Q_r ----- */
      this.curG = E("g", {}, g);
      this.curC = E("circle", { cy: AY, r: 9.5, class: "s-a" }, this.curG);
      this.curT = lab(this.curG, 0, 270, "", "es-g s-a", "middle", 25);

      /* ----- les barres ----- */
      this.bG = E("g", {}, g);
      E("line", { x1: 90, x2: 910, y1: BY, y2: BY, class: "k-dim", "stroke-width": 2 }, this.bG);
      this.bar = [0, 1, 2, 3].map((i) => {
        const gg = E("g", {}, this.bG);
        const rect = E("rect", { width: 112, "stroke-width": 3 }, gg);
        const val = lab(gg, 0, 0, "", "es-l s-ink", "middle", 23);
        const nom = lab(gg, 0, BY + 32, "", "es-g s-ink", "middle", 25);
        const c1 = lab(gg, 0, BY + 62, "", "es-s s-c", "middle", 22);
        const c2 = lab(gg, 0, BY + 90, "", "es-s s-c", "middle", 22);
        return { gg, rect, val, nom, c1, c2 };
      });
    },

    render() {
      const p = this.p, R = p.mode === "r";
      const C = !R && p.ac > 0.5;                              // l'axe propre à la réaction NH₃ de l'étape « critère »
      const AX = R ? REDOX : C ? AXE_C : AXE_A;
      const lo = AX.lo, hi = AX.hi, pas = AX.pas;
      const kV = R ? REDOX.K : C ? CRITERE.K : K, kLog = Math.log10(kV);
      const Xl = (lg) => AX0 + ((clamp(lg, lo, hi) - lo) / (hi - lo)) * (AX1 - AX0);
      const xc = clamp(p.x, 0, 1);

      /* état courant : composition (mmol) ou concentrations, et Q_r */
      let comp, qNow, qIni, scale, fin;
      const nIni = [p.n1, p.n2, p.n3, p.n4];
      if (R) {
        const e = redoxEtat(xc), e0 = redoxEtat(0);
        comp = [e[1], e[0]]; qNow = e[2]; qIni = e0[2];
        scale = 1.15 * REDOX.somme;
      } else {
        comp = etatDe(nIni, xc); qNow = qrDe(comp); qIni = qrDe(nIni);
        if (C) { qNow = CRITERE.qi; qIni = CRITERE.qi; }
        fin = etatDe(nIni, 1);
        scale = 1.15 * Math.max(...nIni, ...fin);
      }

      /* titre, équation, notes */
      this.ti.set(p.tit || "Évolution d’un système chimique", p.sub || "");
      show(this.eqG, p.eq);
      if (R) {
        setFx(this.eq1, "Zn_{(s)} + Ni^{2+}_{(aq)}");
        setFx(this.eq2, "Zn^{2+}_{(aq)} + Ni_{(s)}");
      } else {
        setFx(this.eq1, "CH_{3}COOH_{(aq)} + C_{6}H_{5}COO^{−}_{(aq)}");
        setFx(this.eq2, "CH_{3}COO^{−}_{(aq)} + C_{6}H_{5}COOH_{(aq)}");
      }
      show(this.noteGrad, p.ax > 0.02 ? clamp(p.ax, 0, 1) : 0);
      show(this.noteSol, R && p.eq > 0.5 ? 1 : 0);
      show(this.noteCalc, !R && p.note > 0.02 && p.stat > 0.5 ? 1 : (!R && p.note > 0.02 && (xc >= 0.999) ? 1 : 0));

      /* ----- axe ----- */
      show(this.axG, p.ax);
      this.ticks.forEach((t, i) => {
        const v = lo + i;
        if (v > hi) { show(t, 0); return; }
        show(t, 1);
        t.setAttribute("x1", Xl(v).toFixed(1)); t.setAttribute("x2", Xl(v).toFixed(1));
      });
      const etiq = [];
      for (let v = Math.ceil(lo / pas) * pas; v <= hi; v += pas) etiq.push(v);
      this.tl.forEach((t, i) => {
        if (i >= etiq.length) { show(t, 0); return; }
        show(t, 1);
        const v = etiq[i];
        t.setAttribute("x", Xl(v).toFixed(1));
        setFx(t, v === 0 ? "1" : `10^{${v < 0 ? "−" : ""}${Math.abs(v)}}`);
      });
      show(this.unL, p.un);
      this.unL.setAttribute("x1", (Xl(0) - 16).toFixed(1)); this.unL.setAttribute("x2", (Xl(0) + 16).toFixed(1));

      /* ----- marque K ----- */
      const kx = Xl(kLog);
      show(this.kG, p.ax * p.kv);
      this.kLine.setAttribute("x1", kx.toFixed(1)); this.kLine.setAttribute("x2", kx.toFixed(1));
      this.kTxt.setAttribute("x", clamp(kx, AX0 - 10, AX1 - 20).toFixed(1));
      setFx(this.kTxt, R ? `*K* = 10^{${Math.round(kLog)}}` : C ? `*K* = ${sciF(kV, 1)}` : `*K* = ${qAff(kV)}`);
      show(this.dblG, p.ax * p.kv * p.dbl);
      this.dblD.setAttribute("x1", (kx + 10).toFixed(1)); this.dblD.setAttribute("x2", (kx + 70).toFixed(1));
      this.dblI.setAttribute("x1", (kx - 10).toFixed(1)); this.dblI.setAttribute("x2", (kx - 70).toFixed(1));
      this.dblT1.setAttribute("x", (kx + 78).toFixed(1)); this.dblT2.setAttribute("x", (kx - 78).toFixed(1));

      /* ----- domaines (jamais en oxydoréduction) ----- */
      show(this.domG, p.ax * p.dom);
      const xl = Xl(lo), xr = Xl(hi);
      this.domL.setAttribute("x", xl.toFixed(1)); this.domL.setAttribute("width", Math.max(0, kx - xl).toFixed(1));
      this.domR.setAttribute("x", kx.toFixed(1)); this.domR.setAttribute("width", Math.max(0, xr - kx).toFixed(1));
      this.domL.setAttribute("class", (p.hl > 0.5 ? "f-a k-a" : "f-c k-line"));
      this.domR.setAttribute("class", (p.hl < -0.5 ? "f-a k-a" : "f-c k-line"));
      this.domTL.setAttribute("x", ((xl + kx) / 2).toFixed(1));
      this.domTR.setAttribute("x", ((kx + xr) / 2).toFixed(1));

      /* ----- le curseur ----- */
      const cx = Xl(Math.log10(qNow));
      show(this.curG, p.ax * p.qv);
      this.curC.setAttribute("cx", cx.toFixed(1));
      let txt;
      if (xc <= 0.001) txt = `*Q*_{r,i} = ${qAff(qIni)}`;
      else if (xc >= 0.999) txt = "*Q*_{r} = *K*";
      else txt = p.qn > 0.5 ? `*Q*_{r} = ${qAff(qNow)}` : "*Q*_{r}";
      setFx(this.curT, txt);
      this.curT.setAttribute("x", clamp(cx, AX0 + 60, AX1 - 40).toFixed(1));
      this.curT.setAttribute("y", p.fl > 0.5 ? "268" : "276");

      /* ----- trajets fantômes et flèche du curseur ----- */
      const traj = [];
      if (p.fant > 0.02) {
        const nE = [1, 1, 1, 1], nS = [1, 1, 0.1, 1];
        traj.push({ q: qrDe(nE), op: p.fant, t: "*Q*_{r,i} = " + qAff(qrDe(nE)), ancre: "start", dx: 12, y: AY - 22 });
        traj.push({ q: qrDe(nS), op: p.fant, t: "*Q*_{r,i} = " + qAff(qrDe(nS)), ancre: "end", dx: -12, y: AY - 70 });
      }
      if (p.fl > 0.02) traj.push({ q: qIni, op: p.fl * p.qv, t: "", ancre: "start", dx: 0, y: AY - 22 });
      this.ft.forEach((f, i) => {
        const t = traj[i];
        if (!t) { show(f.gg, 0); return; }
        show(f.gg, t.op * p.ax);
        const x0 = Xl(Math.log10(t.q));
        f.ln.setAttribute("x1", x0.toFixed(1)); f.ln.setAttribute("x2", (kx + (x0 < kx ? -3 : 3)).toFixed(1));
        f.ln.setAttribute("y1", String(t.y)); f.ln.setAttribute("y2", String(t.y));
        f.pt.setAttribute("cx", x0.toFixed(1)); f.pt.setAttribute("cy", String(t.y));
        f.tx.setAttribute("x", (x0 + t.dx).toFixed(1)); f.tx.setAttribute("y", String(t.y - 14));
        f.tx.setAttribute("text-anchor", t.ancre);
        setFx(f.tx, t.t);
      });

      /* ----- barres ----- */
      show(this.bG, p.bars);
      const xs = xBarres(p.mode);
      // les lectures n'existent qu'à l'arrêt exact : dès que la transition commence, plus d'étiquette (1,0 ne passe pas à 1,00 en route)
      const lectures = p.nlab > 0.5 && (p.stat > 0.5 || xc <= 1e-9 || xc >= 1 - 1e-9);
      this.bar.forEach((b, i) => {
        if (i >= comp.length) { show(b.gg, 0); return; }
        show(b.gg, 1);
        const v = comp[i], h = Math.max(0, (HB * v) / scale), cxb = xs[i];
        b.rect.setAttribute("x", (cxb - 56).toFixed(1));
        b.rect.setAttribute("y", (BY - h).toFixed(1));
        b.rect.setAttribute("height", h.toFixed(1));
        const reactif = R ? i === 0 : i < 2;
        b.rect.setAttribute("class", reactif ? "f-b k-ink" : "f-a k-a");
        show(b.rect, h > 0.6 ? 1 : 0);
        b.val.setAttribute("x", cxb.toFixed(1)); b.val.setAttribute("y", (BY - h - 14).toFixed(1));
        setFx(b.val, R ? "" : `${nAff(v)} mmol`);
        show(b.val, lectures && !R ? 1 : 0);
        b.nom.setAttribute("x", cxb.toFixed(1));
        setFx(b.nom, R ? ["Ni^{2+}", "Zn^{2+}"][i] : ESPECES[i]);
        const c = R ? v : v / V_ML;
        b.c1.setAttribute("x", cxb.toFixed(1)); b.c2.setAttribute("x", cxb.toFixed(1));
        setFx(b.c1, p.cl > 0.5 ? sciF(c, 1) : "");
        setFx(b.c2, p.cl > 0.5 ? "mol·L^{−1}" : "");
      });
    },
  });
}
