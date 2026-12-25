/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La cinétique chimique » (V3), première partie : `solution` (jeux `horloge`, `quatre`, `chocs`),
 * `dosage` (jeu `suivi` : mélange, prélèvement, trempe, burette), `table` (jeu `cin` : le tableau d'avancement
 * du mélange) et `bac` (jeux `redox` et `s21`).
 * Copies adaptées des scènes de « Transformations non totales » et de « Le dosage acido-basique » : le bécher, les
 * tics à graine fixe, le tableau d'avancement. Aucun nombre n'est écrit ici : tout vient de cinetique-outils.js.
 * Couleurs : des classes seulement.
 *
 * `solution`, paramètres :
 *   jeu     'horloge' | 'quatre' | 'chocs'
 *   bl      horloge : le nombre de bleus déjà vus (1 à N_BLEUS) ; une valeur non entière : la barre suivante pousse
 *   fin     horloge : « le bleu ne revient plus » ; vign : la vignette x(t) et les Δx égaux (retour à l'énigme)
 *   d       quatre : 0 le bécher D est caché ; 1 il paraît, sa durée masquée ; 2 sa durée s'affiche
 *   tic     chocs : le nombre de tics écoulés (0 à N_TICS) ; cp : les compteurs
 * `dosage`, paramètres : ch ('trempe' | 'burette' | 'melange'), eq (0 → 1 : le bleu disparaît à l'équivalence).
 * `table`, paramètres : det (lignes de calcul du panneau), cache (la colonne I₂ cachée sous l'état initial), lig (les lignes), rv.
 * `bac`, paramètres : jeu 'redox' (cas 'i2' | 'h2o2' | 'bilan', n : les lignes) | 's21' (q : les questions, n : la copie).
 */
import {
  V_ML, N_H2O2, N_I, XMAX, TAU, T_FIN, xt, BLEUS, INTERV, INTERV_MAX, N_BLEUS, DX_GOUTTE, BECHERS, DUREE,
  V_PRELEV, C_THIO, VE_DOS, T_PRELEV, CHOCS, N_TICS, N_PAIRES, TICS, cumul, NI_FIN, NI_ZERO_A, S21, DEMI_H2O2, fr, sciF,
} from "./cinetique-outils";

export function scenesA(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;

  /** un bécher : un liquide (classe f-a ou f-b) et son contour */
  function becher(parent, cx, y0, w, h, niveau = 0.22) {
    const x0 = cx - w / 2, x1 = cx + w / 2, y1 = y0 + h, yl = y0 + h * niveau;
    const liq = E("path", { d: `M${x0 + 2} ${yl} L${x0 + 2} ${y1 - 18} Q${x0 + 2} ${y1 - 2} ${x0 + 20} ${y1 - 2} L${x1 - 20} ${y1 - 2} Q${x1 - 2} ${y1 - 2} ${x1 - 2} ${y1 - 18} L${x1 - 2} ${yl} Z`, class: "f-b" }, parent);
    E("path", { d: `M${x0} ${y0} L${x0} ${y1 - 18} Q${x0} ${y1} ${x0 + 20} ${y1} L${x1 - 20} ${y1} Q${x1} ${y1} ${x1} ${y1 - 18} L${x1} ${y0}`, class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, parent);
    return { liq, x0, x1, y0, y1 };
  }
  const classe = (el, c) => { if (el.__c !== c) { el.setAttribute("class", c); el.__c = c; } };

  /* =====================================================================================================
   *  solution : l'horloge, les quatre béchers, les chocs
   * ===================================================================================================== */
  scene("solution", {
    p: { jeu: "horloge", sub: "", bl: 1, fin: 0, vign: 0, d: 0, tic: 0, cp: 0 },
    build(g) {
      this.ti = titre(g, "", "");

      /* --- l'horloge --- */
      const H = this.H = E("g", {}, g);
      this.hB = E("g", {}, H);
      this.hb = becher(this.hB, 230, 190, 220, 290, 0.2);
      this.hCpt = lab(this.hB, 230, 535, "", "ci-l s-ink", "middle", 26);
      this.hBars = E("g", {}, H);
      this.hLab = lab(this.hBars, 520, 156, "durée entre deux bleus", "ci-s s-c", "start", 22);
      this.bars = [];
      for (let i = 0; i < N_BLEUS; i++) this.bars.push(E("rect", { x: 520, y: 175 + i * 52, height: 30, width: 0, class: "s-ink" }, this.hBars));
      this.hFin = lab(this.hBars, 520, 175 + N_BLEUS * 52 + 22, "le bleu ne revient plus", "ci-l s-a", "start", 26);
      // la vignette x(t) : des Δx égaux sur l'axe x, des durées de plus en plus longues sur l'axe t
      const V = this.hV = E("g", {}, H);
      const X0 = 600, X1 = 950, Y0 = 520, Y1 = 170, ym = XMAX * 1.08;
      const X = (t) => X0 + (t / T_FIN) * (X1 - X0), Y = (x) => Y0 - (x / ym) * (Y0 - Y1);
      this.vX = X; this.vY = Y;
      E("line", { x1: X0, y1: Y0, x2: X1 + 10, y2: Y0, class: "k-dim", "stroke-width": 2 }, V);
      E("line", { x1: X0, y1: Y0, x2: X0, y2: Y1 - 10, class: "k-dim", "stroke-width": 2 }, V);
      lab(V, X1 + 10, Y0 + 30, "*t*", "ci-l s-c", "end", 24);
      lab(V, X0 + 12, Y1 - 12, "*x*", "ci-l s-c", "start", 24);
      lab(V, X0 - 14, Y(XMAX), "*x*_{max}", "ci-s s-c", "end", 22);
      E("line", { x1: X0, y1: Y(XMAX), x2: X1, y2: Y(XMAX), class: "k-dim", "stroke-width": 1.5, "stroke-dasharray": "4 5" }, V);
      let d = "";
      for (let i = 0; i <= 120; i++) { const t = (T_FIN * i) / 120; d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(xt(t)).toFixed(1); }
      E("path", { d, class: "k-ink nofill", "stroke-width": 3.5 }, V);
      BLEUS.forEach((t, i) => {
        const x = DX_GOUTTE * (i + 1);
        E("line", { x1: X0, y1: Y(x), x2: X(t), y2: Y(x), class: "k-dim", "stroke-width": 2, "stroke-dasharray": "5 5" }, V);
        E("line", { x1: X(t), y1: Y(x), x2: X(t), y2: Y0, class: "k-a", "stroke-width": 3 }, V);
        E("circle", { cx: X(t), cy: Y(x), r: 6, class: "s-a" }, V);
      });
      lab(V, X0 - 14, Y(DX_GOUTTE * 0.5) + 8, "Δ*x*", "ci-s s-c", "end", 22);
      lab(V, (X0 + X1) / 2, Y0 + 62, "même Δ*x* à chaque bleu", "ci-s s-c", "middle", 22);

      /* --- les quatre béchers --- */
      const Q = this.Q = E("g", {}, g);
      this.qb = Object.keys(BECHERS).map((k, i) => {
        const gg = E("g", {}, Q), cx = 140 + i * 240;
        lab(gg, cx, 170, k, "ci-g s-ink", "middle", 30);
        const b = becher(gg, cx, 190, 150, 200, 0.25);
        const B = BECHERS[k];
        lab(gg, cx, 432, `${fr(B.T, 0)} °C`, "ci-l s-ink", "middle", 26);
        lab(gg, cx, 466, `[H_{2}O_{2}]_{0} = ${B.c === 1 ? "*C*" : `${B.c}*C*`}`, "ci-l s-ink", "middle", 24);
        if (B.i === 2) lab(gg, cx, 498, "2 × plus d’ions I^{−}", "ci-l s-c", "middle", 24);
        const dur = lab(gg, cx, 552, "", "ci-g s-ink", "middle", 30);
        return { g: gg, dur, k };
      });

      /* --- les chocs --- */
      const C = this.C = E("g", {}, g);
      this.cLegend = lab(C, 60, 128, "● H_{2}O_{2}    ○ I^{−}", "ci-s s-c", "start", 22);
      this.cNote = lab(C, 940, 128, "une image, pas une mesure", "ci-s s-c", "end", 22);
      this.loupes = ["froid", "chaud"].map((cle, li) => {
        const cx = 250 + li * 500, cy = 340, gg = E("g", {}, C);
        E("circle", { cx, cy, r: 175, class: "glass" }, gg);
        E("circle", { cx, cy, r: 175, class: "k-ink nofill", "stroke-width": 4 }, gg);
        const pos = [];
        for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
          const x = cx + (c - 1.5) * 72, y = cy + (r - 1) * 72;
          pos.push([x, y]);
          if ((r + c) % 2 === 0) E("circle", { cx: x, cy: y, r: 16, class: "s-ink" }, gg);
          else E("circle", { cx: x, cy: y, r: 16, class: "s-bg k-ink", "stroke-width": 3 }, gg);
        }
        const paires = [];
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) paires.push([(pos[r * 4 + c][0] + pos[r * 4 + c + 1][0]) / 2, pos[r * 4 + c][1]]);
        for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) paires.push([pos[r * 4 + c][0], (pos[r * 4 + c][1] + pos[(r + 1) * 4 + c][1]) / 2]);
        const flash = [];
        for (let j = 0; j < 6; j++) flash.push(E("circle", { r: 26, class: "k-ink nofill", "stroke-width": 3 }, gg));
        lab(gg, cx, 560, `${fr(CHOCS[cle].T, 0)} °C`, "ci-g s-ink", "middle", 30);
        const c1 = lab(gg, cx, 600, "", "ci-l s-ink", "middle", 26), c2 = lab(gg, cx, 634, "", "ci-l s-a", "middle", 26);
        return { cle, paires, flash, c1, c2 };
      });
    },
    render() {
      const p = this.p, jeu = p.jeu;
      show(this.H, jeu === "horloge" ? 1 : 0); show(this.Q, jeu === "quatre" ? 1 : 0); show(this.C, jeu === "chocs" ? 1 : 0);
      if (jeu === "horloge") {
        const bl = clamp(p.bl, 1, N_BLEUS), k = Math.floor(bl + 1e-9), frac = bl - k;
        const vi = clamp(p.vign, 0, 1);
        this.bars.forEach((b, i) => {
          const part = i < k ? 1 : i === k ? frac : 0;
          const echelle = vi ? 330 : 400;
          b.setAttribute("width", (part * (INTERV[i] / INTERV_MAX) * echelle).toFixed(1));
          b.setAttribute("x", (520 - 460 * vi).toFixed(1));
        });
        this.hLab.setAttribute("x", (520 - 460 * vi).toFixed(1));
        this.hFin.setAttribute("x", (520 - 460 * vi).toFixed(1));
        show(this.hFin, clamp(p.fin, 0, 1));
        show(this.hB, clamp(1 - 3 * vi, 0, 1)); show(this.hV, vi);
        const bleuOn = frac < 1e-6 && p.fin < 0.5;
        classe(this.hb.liq, bleuOn ? "f-a" : "f-b");
        setFx(this.hCpt, p.fin >= 0.5 ? "plus de bleu" : frac < 1e-6 ? `bleu n° ${fr(k, 0)}` : `attente du bleu n° ${fr(k + 1, 0)}`);
        this.ti.set("Une horloge à diiode", p.sub || "eau oxygénée · ions iodure · acide · empois d’amidon");
        this.ti.T.setAttribute("y", 74); this.ti.S.setAttribute("y", 104);
      } else if (jeu === "quatre") {
        this.qb.forEach((q, i) => {
          const D = i === 3;
          show(q.g, D ? clamp(p.d, 0, 1) : 1);
          const voir = !D || p.d > 1.5;
          setFx(q.dur, voir ? `${fr(DUREE[q.k], 0)} s` : "?");
        });
        this.ti.T.setAttribute("y", 48); this.ti.S.setAttribute("y", 82);
        this.ti.set("Les facteurs cinétiques", p.sub || "durée avant le premier bleu (modèle de la leçon)");
      } else {
        const cp = clamp(p.cp, 0, 1);
        show(this.cNote, cp);
        this.loupes.forEach((L) => {
          const k = Math.floor(p.tic + 1e-9), frac = p.tic - k, T = TICS[L.cle];
          const choc = k < N_TICS && p.tic > 0 ? T.paires[k] : [], ne = k < N_TICS ? T.e[k] : 0;
          L.flash.forEach((f, j) => {
            if (j >= choc.length || frac < 1e-6) { f.style.opacity = 0; return; }
            const [x, y] = L.paires[choc[j]];
            f.setAttribute("cx", x.toFixed(1)); f.setAttribute("cy", y.toFixed(1));
            const eff = j < ne;
            classe(f, eff ? "k-a f-a" : "k-ink nofill");
            f.setAttribute("stroke-width", eff ? 6 : 3);
            f.style.opacity = Math.sin(Math.PI * frac).toFixed(3);
          });
          const c = cumul(L.cle, frac > 1e-6 && p.tic > 0 ? k + 1 : p.tic);
          setFx(L.c1, `chocs : ${fr(c.c, 0)}`); setFx(L.c2, `chocs efficaces : ${fr(c.e, 0)}`);
          show(L.c1, cp); show(L.c2, cp);
        });
        this.ti.T.setAttribute("y", 48); this.ti.S.setAttribute("y", 82);
        this.ti.set("Les chocs efficaces", p.sub || `mêmes nombres d’entités · ${fr(CHOCS.froid.T, 0)} °C à gauche · ${fr(CHOCS.chaud.T, 0)} °C à droite`);
      }
    },
  });

  /* =====================================================================================================
   *  dosage : le mélange, le prélèvement, la trempe, la burette
   * ===================================================================================================== */
  scene("dosage", {
    p: { jeu: "suivi", ch: "trempe", eq: 0, sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      // le mélange
      this.gM = E("g", {}, g);
      lab(this.gM, 140, 250, "mélange", "ci-l s-ink", "middle", 26);
      this.bM = becher(this.gM, 140, 270, 150, 200, 0.2);
      this.tM = lab(this.gM, 140, 512, "", "ci-g s-ink", "middle", 28);
      this.eqM = E("g", {}, g);
      lab(this.eqM, 500, 548, "H_{2}O_{2} + 2I^{−} + 2H_{3}O^{+}", "ci-l s-ink", "middle", 28);
      lab(this.eqM, 500, 592, "→ I_{2} + 4H_{2}O", "ci-l s-ink", "middle", 28);
      // le prélèvement
      this.gP = E("g", {}, g);
      E("line", { x1: 225, y1: 345, x2: 385, y2: 345, class: "k-ink", "stroke-width": 3, "marker-end": "url(#arw)" }, this.gP);
      lab(this.gP, 305, 322, `${fr(V_PRELEV, 1)} mL`, "ci-l s-ink", "middle", 24);
      // l'eau glacée
      this.gG = E("g", {}, g);
      lab(this.gG, 470, 250, "eau glacée", "ci-l s-ink", "middle", 26);
      this.bG = becher(this.gG, 470, 270, 150, 200, 0.2);
      [[430, 330], [470, 350], [505, 322]].forEach(([x, y]) => E("rect", { x, y, width: 26, height: 26, rx: 3, class: "s-bg k-ink", "stroke-width": 2.5 }, this.gG));
      // le dosage
      this.gD = E("g", {}, g);
      E("line", { x1: 555, y1: 345, x2: 715, y2: 345, class: "k-ink", "stroke-width": 3, "marker-end": "url(#arw)" }, this.gD);
      lab(this.gD, 635, 322, "dosage", "ci-l s-ink", "middle", 24);
      E("rect", { x: 842, y: 120, width: 36, height: 150, class: "cell" }, this.gD);
      E("line", { x1: 860, y1: 270, x2: 860, y2: 308, class: "k-ink", "stroke-width": 3 }, this.gD);
      lab(this.gD, 826, 160, "burette", "ci-s s-c", "end", 22);
      lab(this.gD, 826, 190, "thiosulfate", "ci-s s-c", "end", 22);
      this.bD = becher(this.gD, 860, 310, 150, 190, 0.18);
      lab(this.gD, 860, 530, "empois d’amidon", "ci-l s-ink", "middle", 24);
      this.vE = lab(this.gD, 860, 580, "", "ci-l s-a", "middle", 26);
    },
    render() {
      const p = this.p, ch = p.ch;
      const solo = ch === "melange";
      const mise = (el, on) => show(el, on ? 1 : 0.4);
      if (solo) {
        this.gM.setAttribute("transform", "translate(360 0)");
        show(this.gM, 1); show(this.eqM, 1); show(this.gP, 0); show(this.gG, 0); show(this.gD, 0);
      } else {
        this.gM.removeAttribute("transform");
        show(this.eqM, 0);
        show(this.gM, 1); show(this.gP, 1); show(this.gG, 1); show(this.gD, 1);
        mise(this.gM, ch === "trempe"); mise(this.gP, ch === "trempe"); mise(this.gG, ch === "trempe"); mise(this.gD, ch !== "trempe");
      }
      setFx(this.tM, solo ? "" : `*t* = ${fr(T_PRELEV, 0)} min`);
      classe(this.bD.liq, p.eq < 0.5 ? "f-a" : "f-b");
      setFx(this.vE, p.eq >= 0.5 ? `*V*_{E} = ${fr(VE_DOS, 1)} mL` : "");
      this.ti.set(ch === "melange" ? "Suivre sans prélever" : "Suivre la transformation", p.sub || "");
    },
  });

  /* =====================================================================================================
   *  table : le tableau d'avancement du mélange
   * ===================================================================================================== */
  const XC = [270, 420, 570, 720, 870], YR = [252, 338, 424], CW = 142, CH = 76;
  scene("table", {
    p: { jeu: "cin", det: 0, cache: 1, lig: 1, rv: 0, sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      lab(g, 500, 130, "H_{2}O_{2} + 2I^{−} + 2H_{3}O^{+}", "ci-l s-ink", "middle", 26);
      lab(g, 500, 162, "→ I_{2} + 4H_{2}O", "ci-l s-ink", "middle", 26);
      const tete = ["H_{2}O_{2}", "I^{−}", "H_{3}O^{+}", "I_{2}", "H_{2}O"];
      this.tete = XC.map((x, c) => {
        E("rect", { x: x - CW / 2, y: 188, width: CW, height: 50, class: "cell" }, g);
        return lab(g, x, 222, tete[c], "ci-g s-ink", "middle", 26);
      });
      lab(g, 30, 222, "mmol", "ci-s s-c", "start", 22);
      const lignes = [["initial", "*x* = 0"], ["en cours", "*x*"], ["final", "*x*_{f}"]];
      this.lig = lignes.map(([a, b], r) => {
        const gg = E("g", {}, g);
        lab(gg, 30, YR[r] + 30, a, "ci-l s-ink", "start", 22);
        lab(gg, 30, YR[r] + 58, b, "ci-s s-c", "start", 22);
        return gg;
      });
      const val = [
        [fr(N_H2O2, 1), fr(N_I, 0), "excès", "0", "excès"],
        [`${fr(N_H2O2, 1)} − *x*`, `${fr(N_I, 0)} − 2*x*`, "excès", "*x*", "excès"],
        ["0", fr(NI_FIN, 0), "excès", fr(XMAX, 1), "excès"],
      ];
      this.cel = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
        const gg = E("g", {}, g);
        const rect = E("rect", { x: XC[c] - CW / 2, y: YR[r], width: CW, height: CH, class: "cell" }, gg);
        this.cel.push({ g: gg, rect, r, c, t: lab(gg, XC[c], YR[r] + 47, val[r][c], "ci-l s-ink", "middle", 24) });
      }
      this.note = lab(g, 500, 560, "", "ci-l s-a", "middle", 24);
      this.note2 = lab(g, 500, 596, "", "ci-s s-c", "middle", 22);
    },
    render() {
      const p = this.p;
      this.cel.forEach((cl) => {
        let o = 1;
        if (cl.r === 2) o = p.rv;
        cl.g.style.opacity = o;
        // seule la valeur de I₂ sous l'état initial est cachée tant que la question n'est pas répondue (x = n(I₂)) : la case reste
        show(cl.t, cl.c === 3 && cl.r >= 1 ? 1 - clamp(p.cache, 0, 1) : 1);
        classe(cl.rect, cl.r === 2 && (cl.c === 0 || cl.c === 3) ? "cell hl-a" : "cell");
      });
      this.lig.forEach((l, r) => show(l, r === 0 ? 1 : r === 1 ? 1 : p.rv));
      setFx(this.note, p.rv ? `*x*_{max} = ${fr(XMAX, 1)} mmol : H_{2}O_{2} est le réactif limitant` : "");
      setFx(this.note2, p.rv ? `I^{−} ne s’annulerait qu’à *x* = ${fr(NI_ZERO_A, 0)} mmol` : "");
      show(this.note, p.rv); show(this.note2, p.rv);
      this.ti.set("Le tableau d’avancement", p.sub || `le mélange de la leçon · *V* = ${fr(V_ML, 0)} mL`);
    },
  });

  /* =====================================================================================================
   *  bac : les demi-équations (jeu redox) et la copie du sujet 2021 (jeu s21)
   * ===================================================================================================== */
  const REDOX = {
    i2: { t: "Le couple I_{2}/I^{−}", s: "", big: "I_{2} / I^{−}", c: "I_{2} + 2e^{−} ⇄ 2I^{−}", l: ["", "on conserve les éléments, puis les charges"] },
    h2o2: { t: "Le couple H_{2}O_{2}/H_{2}O", s: "en milieu acide", big: "H_{2}O_{2} / H_{2}O", c: "H_{2}O_{2} + 2H_{3}O^{+} + 2e^{−} ⇄ 4H_{2}O", l: [`O : ${DEMI_H2O2.O} = ${DEMI_H2O2.O2}  ·  H : ${DEMI_H2O2.H} = ${DEMI_H2O2.H2}`, `charges : ${DEMI_H2O2.q} = ${DEMI_H2O2.q2}`] },
    bilan: { t: "Dans le bécher", s: "deux demi-équations orientées", big: "", c: "H_{2}O_{2} + 2H_{3}O^{+} + 2e^{−} → 4H_{2}O", l: ["2I^{−} → I_{2} + 2e^{−}", ""] },
  };
  scene("bac", {
    p: { jeu: "redox", cas: "i2", n: 0, q: 1, seul: 0, sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      // redox
      const R = this.R = E("g", {}, g);
      this.rBig = lab(R, 500, 300, "", "ci-g s-ink", "middle", 44);
      this.rOx = lab(R, 500, 360, "", "ci-s s-c", "middle", 24);
      this.r1 = lab(R, 500, 300, "", "ci-g s-ink", "middle", 36);
      this.r2 = lab(R, 500, 390, "", "ci-l s-ink", "middle", 28);
      this.r3 = lab(R, 500, 440, "", "ci-l s-c", "middle", 26);
      // s21
      const S = this.S = E("g", {}, g);
      this.sB = E("rect", { x: 40, y: 108, width: 936, height: 252, rx: 4, class: "nofill k-dim", "stroke-width": 2 }, S);
      lab(S, 62, 148, "CH_{3}COOC_{2}H_{5} + HO^{−} → CH_{3}COO^{−} + C_{2}H_{5}OH", "ci-l s-ink", "start", 26);
      lab(S, 62, 186, `*n*_{0}(HO^{−}) = ${sciF(S21.n0, 0)} mol  ·  *V*_{0} = ${fr(S21.V0, 0)} mL  ·  l’ester en excès`, "ci-l s-ink", "start", 24);
      this.sQ = [
        lab(S, 62, 228, `1. (${fr(S21.bareme[0], 2)}) tableau d’avancement, puis *x*_{f}`, "ci-l s-ink", "start", 24),
        lab(S, 62, 270, `2. σ = ${fr(S21.s0, 2)} − ${fr(S21.k, 0)} *x*  (S.m^{−1}, *x* en mol)`, "ci-l s-ink", "start", 24),
        lab(S, 62, 308, `2.1 (${fr(S21.bareme[1], 2)}) définir *t*_{1/2}`, "ci-l s-ink", "start", 24),
        lab(S, 62, 344, `2.2 (${fr(S21.bareme[2], 1)}) valeur de *t*_{1/2}, avec σ(*x*) et la figure 1`, "ci-l s-ink", "start", 24),
      ];
      this.sC = lab(S, 40, 396, "copie", "ci-s s-c", "start", 22);
      this.cp = [
        [lab(S, 62, 438, `*n*(HO^{−}) : ${sciF(S21.n0, 0)}  →  ${sciF(S21.n0, 0)} − *x*  →  ${sciF(S21.n0, 0)} − *x*_{f} = 0`, "ci-l s-ink", "start", 24),
         lab(S, 62, 472, `HO^{−} limitant : *x*_{f} = *n*_{0}(HO^{−}) = ${sciF(S21.xf, 1)} mol`, "ci-g s-ink", "start", 26)],
        [lab(S, 62, 520, "*t*_{1/2} : durée au bout de laquelle *x* atteint *x*_{f}/2", "ci-g s-ink", "start", 26)],
        [lab(S, 62, 568, `σ(*t*_{1/2}) = ${fr(S21.s0, 2)} − ${fr(S21.k, 0)} × ${sciF(S21.xf / 2, 1)} = ${fr(S21.sdemi, 2)} S.m^{−1}`, "ci-g s-ink", "start", 26),
         lab(S, 62, 604, `puis lire *t*_{1/2} sur la courbe à σ = ${fr(S21.sdemi, 2)} S.m^{−1}`, "ci-l s-c", "start", 24)],
      ];
    },
    render() {
      const p = this.p;
      show(this.R, p.jeu === "redox" ? 1 : 0); show(this.S, p.jeu === "s21" ? 1 : 0);
      if (p.jeu === "redox") {
        const D = REDOX[p.cas] || REDOX.i2;
        const sansEq = p.cas !== "bilan";
        setFx(this.rBig, sansEq ? D.big : ""); setFx(this.rOx, p.cas === "i2" ? "oxydant / réducteur" : "");
        show(this.rBig, sansEq ? 1 - clamp(p.n, 0, 1) : 0); show(this.rOx, sansEq ? 1 - clamp(p.n, 0, 1) : 0);
        setFx(this.r1, D.c); setFx(this.r2, D.l[0]); setFx(this.r3, D.l[1]);
        if (sansEq) {
          this.r1.setAttribute("y", 300); show(this.r1, clamp(p.n, 0, 1)); show(this.r2, clamp(p.n, 0, 1)); show(this.r3, clamp(p.n, 0, 1));
          this.r2.setAttribute("y", 390); this.r3.setAttribute("y", 440);
        } else {
          // bilan : la première ligne est là, la seconde paraît à la révélation
          this.r1.setAttribute("y", 280); this.r2.setAttribute("y", 380); this.r3.setAttribute("y", 440);
          show(this.r1, 1); show(this.r2, clamp(p.n, 0, 1)); show(this.r3, 0);
        }
        this.ti.set(D.t, p.sub || D.s);
      } else {
        this.sQ.forEach((l, i) => show(l, p.seul ? (i === 1 ? 1 : 0) : i === 0 ? (p.q >= 1 ? 1 : 0) : i === 1 ? (p.q >= 2 ? 1 : 0) : i === 2 ? (p.q >= 2 ? 1 : 0) : (p.q >= 3 ? 1 : 0)));
        // `seul` : la réponse à rédiger n’a besoin que de la réaction, des données et de σ(x) ; ni les autres questions, ni la copie
        this.sB.setAttribute("height", p.seul ? 128 : 252); this.sQ[1].setAttribute("y", p.seul ? 224 : 270); show(this.sC, p.seul ? 0 : 1);
        this.cp.forEach((grp, i) => grp.forEach((l) => { const o = clamp(p.n - i, 0, 1); l.style.opacity = o; l.setAttribute("transform", `translate(${((1 - o) * -14).toFixed(1)} 0)`); }));
        this.ti.set("Bac PC 2021, session normale", p.sub || "exercice I, partie 1 : étude cinétique d’une réaction chimique");
      }
    },
  });
}
