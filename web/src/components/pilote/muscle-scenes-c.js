/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le muscle strié squelettique », l'énergie et les fibres : `reserves` (ATP, phosphocréatine),
 * `voies` (la durée de l'effort), `table` (tableaux qualitatifs « + / +++ »), `bilan` (schéma de synthèse, partie
 * muscle) et `end`. Copies adaptées de `courbe` (dipole-rc), `echelle` (evolution-spontanee), `table` (dosage),
 * `schema` (expression-genetique) et `end` (genetique-humaine) ; aucune n'est d'un type nouveau.
 *
 * `reserves` : jeu « sprint » (ATP `a`, phosphocréatine `b`), « iodo » (fermentation bloquée : la ligne de
 *   contractions `c`, AUCUNE courbe de lactate), « recup » (la phosphocréatine après l'effort : `r1` avec O₂,
 *   `r2` sans O₂). Les courbes sont en % de la valeur de repos, calculées par `reserves()` et `recuperation()`.
 * `voies` : l'axe des durées d'effort (logarithmique), trois zones qualitatives (`zones`), la voie de chaque zone
 *   (`voie`), un curseur (`cur`, 0 = absent), deux marques « pour aller plus loin » (`m15`, `m75`), une zone
 *   surlignée (`zone`), une icône d'effort posée sur sa zone (`ic`).
 * `table` : `mode` (chaleur, consommation, fibres) ; `v` : le nombre de colonnes de valeurs montrées ; `vf` : les
 *   lignes « vitesse » et « fatigue » ; les « + » viennent de TABLES (muscle-outils.js).
 * `bilan` : `vis` boîtes dessinées, `nm` boîtes nommées (les autres : un repère numéroté si `rep`), `ng` : 2 et 38 ATP.
 */
import {
  TABLES, plus, DUREE_RES, reserves, recuperation, CONTRACTIONS, T_PCR, T_EGAL, AXE_DUREES, logPos, TYPES_EFFORT, EFFORTS, ATP_GLUCOSE, LEG_BILAN,
} from "./muscle-outils.js";

export function scenesC(ctx, O, FIN) {
  const { E, scene, show, lerp, clamp } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => Number(v).toFixed(1);

  /* ---------- les réserves : des allures, jamais des quantités ---------- */
  const PX0 = 150, PXW = 760, PY0 = 480, PYH = 320;       // le cadre : x de 0 à DUREE_RES, y de 0 % (bas) à 100 % (haut)
  scene("reserves", {
    p: { jeu: "sprint", a: 0, b: 0, c: 0, r1: 0, r2: 0, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      this.cadre = E("rect", { x: PX0, y: PY0 - PYH, width: PXW, height: PYH, class: "cell" }, g);
      this.gl = [0, 50, 100].map((v) => { const y = PY0 - (v / 100) * PYH; return { l: E("line", { x1: PX0, x2: PX0 + PXW, y1: y, y2: y, class: "k-line", "stroke-width": 1.4 }, g), t: fx(g, PX0 - 12, y + 6, `${v} %`, "t-tick s-dim", "end") }; });
      this.gx = [0, 5, 10, 15, 20].map((s) => { const x = PX0 + (s / DUREE_RES) * PXW; return { l: E("line", { x1: x, x2: x, y1: PY0, y2: PY0 + 10, class: "k-ink", "stroke-width": 1.8 }, g), t: fx(g, x, PY0 + 32, String(s), "t-tick s-dim", "middle") }; });
      this.base = E("line", { x1: PX0, x2: PX0 + PXW, y1: PY0, y2: PY0, class: "k-ink", "stroke-width": 2.4 }, g);
      this.axT = fx(g, PX0 + PXW, PY0 + 62, "temps (s)", "t-tick s-dim", "end");
      this.ayT = fx(g, 30, PY0 - PYH - 22, "% de la valeur de repos", "t-tick s-dim", "start");
      this.cA = E("path", { class: "k-ink nofill", "stroke-width": 4.2, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      this.cP = E("path", { class: "k-a nofill", "stroke-width": 4.2, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      this.c1 = E("path", { class: "k-a nofill", "stroke-width": 4.2, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      this.c2 = E("path", { class: "k-ink nofill", "stroke-width": 4.2, "stroke-linecap": "round", "stroke-dasharray": "2 9" }, g);
      this.lA = fx(g, 0, 0, "ATP", "t-lab2 s-ink", "start");
      this.lP = fx(g, 0, 0, "phosphocréatine", "t-lab2 s-a", "start");
      this.l1 = fx(g, 0, 0, "avec O₂", "t-lab2 s-a", "end");
      this.l2 = fx(g, 0, 0, "sans O₂", "t-lab2 s-ink", "end");
      this.marques = CONTRACTIONS.map(() => E("line", { class: "k-ink", "stroke-width": 5, "stroke-linecap": "round" }, g));
      this.cT = fx(g, PX0, 0, "contractions du muscle", "t-lab s-ink", "start");
    },
    render() {
      const p = this.p, jeu = p.jeu, tmax = jeu === "iodo" ? 12 : DUREE_RES;
      this.ti.set(p.tit, p.sub);
      const X = (t) => PX0 + (t / tmax) * PXW, Y = (v) => PY0 - (v / 100) * PYH;
      const iodo = jeu === "iodo", recup = jeu === "recup";
      show(this.cadre, iodo ? 0 : 1);
      this.gl.forEach(({ l, t }) => { show(l, iodo ? 0 : 1); show(t, iodo ? 0 : 1); });
      this.gx.forEach(({ l, t }, i) => { const ok = !iodo && !recup; show(l, ok ? 1 : 0); show(t, ok ? 1 : 0); });
      setFx(this.axT, recup ? "temps après l’effort →" : iodo ? "temps →" : "temps (s)"); this.axT.setAttribute("y", PY0 + (recup || iodo ? 30 : 62));
      setFx(this.ayT, recup && p.r1 > 0.001 ? "phosphocréatine, en % de la valeur de repos" : "% de la valeur de repos"); show(this.ayT, iodo ? 0 : 1);
      const trace = (fn, frac, a, b) => { let d = ""; const n = 80, tm = tmax * clamp(frac, 0, 1); if (frac <= 0.001) return ""; for (let j = 0; j <= n; j++) { const t = (tm * j) / n; d += `${j ? "L" : "M"}${f1(X(t))} ${f1(Y(fn(t)))}`; } return d; };
      this.cA.setAttribute("d", jeu === "sprint" ? trace((t) => reserves(t).atp, p.a) : "");
      this.cP.setAttribute("d", jeu === "sprint" ? trace((t) => reserves(t).pcr, p.b) : "");
      this.c1.setAttribute("d", recup ? trace((t) => recuperation(t, true), p.r1) : "");
      this.c2.setAttribute("d", recup ? trace((t) => recuperation(t, false), p.r2) : "");
      const fin = (frac) => tmax * clamp(frac, 0, 1);
      setFx(this.lA, "ATP"); this.lA.setAttribute("x", f1(X(tmax) - 70)); this.lA.setAttribute("y", f1(Y(reserves(tmax * 0.75).atp) - 14)); show(this.lA, jeu === "sprint" && p.a > 0.95 ? 1 : 0);
      this.lP.setAttribute("x", f1(X(6.4))); this.lP.setAttribute("y", f1(Y(74))); show(this.lP, jeu === "sprint" && p.b > 0.95 ? 1 : 0);
      this.l1.setAttribute("x", f1(X(tmax) - 10)); this.l1.setAttribute("y", f1(Y(recuperation(tmax, true)) - 14)); show(this.l1, recup && p.r1 > 0.95 ? 1 : 0);
      this.l2.setAttribute("x", f1(X(tmax) - 10)); this.l2.setAttribute("y", f1(Y(0) - 14)); show(this.l2, recup && p.r2 > 0.95 ? 1 : 0);
      // la ligne de contractions : sous l'axe du temps, sans nombre ; elle ne dit rien d'une suite au-delà de ce qui est dessiné
      const nC = CONTRACTIONS.length, yC = PY0 - 160;
      this.marques.forEach((e, i) => { const ok = iodo && clamp(p.c, 0, 1) * nC > i + 0.01; show(e, ok ? 1 : 0); const x = X(CONTRACTIONS[i]); e.setAttribute("x1", f1(x)); e.setAttribute("x2", f1(x)); e.setAttribute("y1", yC - 28); e.setAttribute("y2", yC + 28); });
      this.cT.setAttribute("y", yC - 52); show(this.cT, iodo && p.c > 0.02 ? 1 : 0);
      if (iodo) { this.base.setAttribute("y1", PY0 - 100); this.base.setAttribute("y2", PY0 - 100); } else { this.base.setAttribute("y1", PY0); this.base.setAttribute("y2", PY0); }
      this.axT.setAttribute("y", iodo ? PY0 - 100 + 34 : recup ? PY0 + 30 : PY0 + 62);
    },
  });

  /* ---------- les voies et le type d'effort : l'axe des durées ---------- */
  const VX0 = 90, VXW = 820, VYA = 345;
  scene("voies", {
    p: { zones: 0, voie: 0, cur: 0, m15: 0, m75: 0, zone: "", ic: "", tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      this.zs = TYPES_EFFORT.map((t, i) => {
        const gz = E("g", {}, g), x = VX0 + t.de * VXW, w = (t.a - t.de) * VXW;
        const r = E("rect", { x, y: VYA + 34, width: w, height: 92, class: i === 1 ? "cell" : i === 0 ? "reg f-a" : "reg f-b" }, gz);
        const nm = t.nom.map((l, j) => fx(gz, x + w / 2, VYA + 70 + j * 32, l, "t-lab2 s-ink", "middle"));
        const vl = t.voie.split(", ").map((l, j, a) => fx(gz, x + w / 2, VYA + 214 + j * 32, l, "t-lab s-a", "middle"));
        return { g: gz, r, nm, vl };
      });
      this.axe = E("line", { x1: VX0, x2: VX0 + VXW, y1: VYA, y2: VYA, class: "k-ink", "stroke-width": 2.6 }, g);
      this.tk = AXE_DUREES.map(([s, l]) => { const x = VX0 + logPos(s) * VXW; return { l: E("line", { x1: x, x2: x, y1: VYA - 8, y2: VYA + 8, class: "k-ink", "stroke-width": 2 }, g), t: fx(g, x, VYA - 16, l, "t-tick s-dim", "middle") }; });
      this.titAxe = fx(g, VX0 + VXW, VYA + 300, "durée de l’effort, échelle logarithmique", "t-tick s-dim", "end");
      // le curseur
      this.cur = E("g", {}, g);
      E("line", { x1: 0, x2: 0, y1: -36, y2: 12, class: "k-a", "stroke-width": 4 }, this.cur);
      this.curT = fx(this.cur, 0, -44, "", "t-lab2 s-a", "middle");
      // les deux marques « pour aller plus loin »
      const marque = (s, lignes, ancre, dx, hh) => {
        const gm = E("g", {}, g), x = VX0 + logPos(s) * VXW, y0 = VYA - 215 + hh, yb = y0 + (lignes.length - 1) * 32 + 10;
        E("line", { x1: x, x2: x, y1: yb, y2: VYA - 50, class: "k-dim", "stroke-width": 2.4 }, gm);
        E("line", { x1: x, x2: x, y1: VYA - 3, y2: VYA + 12, class: "k-dim", "stroke-width": 2.4 }, gm);      // le point visé, marqué sur l'axe
        lignes.forEach((l, j) => fx(gm, x + dx, y0 + j * 32, l, j === lignes.length - 1 ? "t-sous s-dim" : "t-lab s-ink", ancre));
        return gm;
      };
      this.g15 = marque(T_PCR, ["réserve de phosphocréatine :", `environ ${T_PCR} s`, "pour aller plus loin"], "start", VX0 - (VX0 + logPos(T_PCR) * VXW), 24);
      this.g75 = marque(T_EGAL, ["voies aérobie et anaérobie", "à parts égales (effort maximal) :", `environ ${T_EGAL} s`, "pour aller plus loin"], "start", 20, 0);
      // l'icône d'un effort
      this.icG = E("g", {}, g);
      E("path", { d: "M-11 18L11 18L0 0Z", class: "s-a" }, this.icG);
      this.icT = fx(this.icG, 0, 46, "", "t-lab2 s-a", "middle");
    },
    render() {
      const p = this.p;
      this.ti.set(p.tit, p.sub);
      const z = clamp(p.zones, 0, 1), v = clamp(p.voie, 0, 1);
      this.zs.forEach((q, i) => { show(q.g, z); q.vl.forEach((t) => show(t, v)); q.r.setAttribute("class", p.zone === TYPES_EFFORT[i].id ? "cell hl-log" : i === 1 ? "cell" : i === 0 ? "reg f-a" : "reg f-b"); q.r.setAttribute("stroke-width", p.zone === TYPES_EFFORT[i].id ? 4 : 0); });
      show(this.titAxe, 1);
      const c = Number(p.cur) || 0;
      show(this.cur, c >= 1 ? 1 : 0); this.cur.setAttribute("transform", `translate(${f1(VX0 + logPos(c) * VXW)} ${VYA})`); setFx(this.curT, `${Math.round(c)} s`);
      show(this.g15, clamp(p.m15, 0, 1)); show(this.g75, clamp(p.m75, 0, 1));
      const t = TYPES_EFFORT.find((x) => x.id === p.ic);
      show(this.icG, t ? 1 : 0);
      if (t) { this.icG.setAttribute("transform", `translate(${f1(VX0 + ((t.de + t.a) / 2) * VXW)} ${VYA + 134})`); setFx(this.icT, EFFORTS[t.id][0]); }
    },
  });

  /* ---------- les tableaux qualitatifs ---------- */
  scene("table", {
    p: { mode: "chaleur", v: 2, vf: 1, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      this.cols = [0, 1].map(() => fx(g, 0, 190, "", "t-lab2 s-ink", "middle"));
      this.tete = fx(g, 80, 190, "", "t-lab2 s-ink", "start");
      this.rows = TABLES.fibres.rows.map(() => ({ g: E("g", {}, g), lab: null }));
      this.rows.forEach((r) => { r.lab = fx(r.g, 80, 0, "", "t-lab2 s-ink", "start"); r.v = [0, 1].map(() => fx(r.g, 0, 0, "", "t-big2 s-ink", "middle")); r.l = E("line", { x1: 60, x2: 940, class: "k-line", "stroke-width": 1.4 }, r.g); });
      this.key = fx(g, 500, 610, "", "t-sous", "middle");
    },
    render() {
      const p = this.p, T = TABLES[p.mode] || TABLES.chaleur, nv = T.cols.length;
      this.ti.set(p.tit, p.sub);
      const x0 = nv === 1 ? [800] : p.mode === "bac26" ? [665, 865] : p.mode === "fibres" ? [560, 800] : [620, 830];
      this.cols.forEach((c, j) => { setFx(c, T.cols[j] || ""); c.setAttribute("x", x0[j] ?? 0); show(c, j < nv ? 1 : 0); });
      const rows = T.rows.filter((r) => r[2] !== "vf" || p.vf > 0.001), bac = p.mode.startsWith("bac"), y0 = bac ? 128 : 190, pas = bac ? 50 : Math.min(74, 330 / T.rows.length);
      // un document du bac se serre sous son titre : au téléphone, il reste lisible à côté de la question
      [...this.cols, this.tete].forEach((c) => c.setAttribute("y", y0)); this.key.setAttribute("y", bac ? 480 : 610);
      this.rows.forEach((r, i) => {
        const ligne = T.rows[i];
        const vf = ligne && ligne[2] === "vf";
        show(r.g, ligne ? (vf ? clamp(p.vf, 0, 1) : 1) : 0);
        if (!ligne) return;
        const idx = rows.indexOf(ligne), y = y0 + (bac ? 54 : 72) + (idx < 0 ? T.rows.filter((q) => q[2] !== "vf").length : idx) * pas;
        r.g.setAttribute("transform", `translate(0 ${f1(y)})`);
        setFx(r.lab, ligne[0]); r.l.setAttribute("y1", 16); r.l.setAttribute("y2", 16);
        r.v.forEach((t, j) => { { const mot = typeof ligne[1][j] === "string" && !/^\++$/.test(ligne[1][j]); t.setAttribute("class", mot ? "t-lab2 s-ink" : "t-big2 s-ink"); } setFx(t, j < nv ? (typeof ligne[1][j] === "string" ? ligne[1][j] : plus(ligne[1][j])) : ""); t.setAttribute("x", x0[j] ?? 0); show(t, j < nv ? clamp(p.v - j, 0, 1) : 0); });
      });
      setFx(this.key, T.key ?? (/\+/.test(p.sub) ? "" : "plus il y a de « + », plus la valeur est élevée"));
      show(this.tete, T.tete ? 1 : 0); setFx(this.tete, T.tete || ""); show(this.key, 1);
    },
  });

  /* ---------- le schéma de synthèse : la partie muscle ---------- */
  const BOX = [
    { x: 56, y: 290, w: 170, h: 78, l: ["glucose"] },
    { x: 300, y: 170, w: 230, h: 84, l: ["fermentation", "lactique"] },
    { x: 300, y: 410, w: 230, h: 84, l: ["respiration", "cellulaire"] },
    { x: 610, y: 290, w: 120, h: 78, l: ["ATP"] },
    { x: 535, y: 130, w: 270, h: 78, l: ["phosphocréatine"] },
    { x: 778, y: 290, w: 214, h: 78, l: ["contraction"] },
  ];
  const ctr = (b) => [b.x + b.w / 2, b.y + b.h / 2];
  scene("bilan", {
    p: { vis: 3, nm: 0, rep: 0, ng: 0, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      const fl = (d, cls = "k-ink") => E("path", { d, class: `${cls} nofill`, "stroke-width": 3, "marker-end": "url(#arw)" }, g);
      const dr = (a, b, s = 0, t = 0) => { const [x1, y1] = ctr(BOX[a]), [x2, y2] = ctr(BOX[b]); return [x1, y1, x2, y2]; };
      // les flèches : [début, fin, indice de la dernière boîte nécessaire]
      this.fleches = [
        { e: fl("M226 329L300 230"), need: 2 }, { e: fl("M226 329L300 474"), need: 3 },
        { e: fl("M530 234L610 312"), need: 4 }, { e: fl("M530 452L610 346"), need: 4 },
        { e: E("path", { d: "M670 208V290", class: "k-ink nofill", "stroke-width": 3, "marker-end": "url(#arw)", "marker-start": "url(#arw)" }, g), need: 5 },
        { e: fl("M730 329H778"), need: 6 },
      ];
      this.o2 = { e: fl("M415 530L415 500", "k-dim"), t: fx(g, 415, 554, "O₂", "t-lab2 s-ink", "middle") };
      this.ch = { e: fl("M885 368V430", "k-dim"), t: fx(g, 885, 462, "chaleur", "t-lab s-ink", "middle") };
      this.n2 = fx(g, 556, 246, "", "t-lab2 s-ink", "start");
      this.n38 = fx(g, 560, 484, "", "t-lab2 s-ink", "start");
      this.bx = BOX.map((b, i) => {
        const gb = E("g", {}, g);
        E("rect", { x: b.x, y: b.y, width: b.w, height: b.h, rx: 8, class: "cell" }, gb);
        const t = b.l.map((l, j) => fx(gb, b.x + b.w / 2, b.y + b.h / 2 + 7 - (b.l.length - 1) * 12 + j * 26, l, "t-lab2 s-ink", "middle"));
        const ring = E("circle", { cx: b.x + 4, cy: b.y + 4, r: 17, class: "mu-rep" }, gb);
        const n = E("text", { x: b.x + 4, y: b.y + 11, class: "t-lab2 s-ink", "text-anchor": "middle", text: String(i + 1) }, gb);
        return { g: gb, t, ring, n };
      });
    },
    render() {
      const p = this.p, vis = p.vis, nm = p.nm;
      this.ti.set(p.tit, p.sub);
      this.bx.forEach((b, i) => {
        const nomme = i < nm || (!(p.rep > 0.5) && i < vis);
        show(b.g, clamp(vis - i, 0, 1));
        b.t.forEach((t) => show(t, i < nm || p.rep < 0.5 ? 1 : 0));
        const rp = p.rep > 0.5 && i >= nm;
        show(b.ring, rp ? 1 : 0); show(b.n, rp ? 1 : 0); b.ring.setAttribute("class", i === Math.round(nm) ? "mu-rep mu-rep-on" : "mu-rep");
      });
      this.fleches.forEach((f) => show(f.e, clamp(vis - f.need + 1, 0, 1)));
      const ng = clamp(p.ng, 0, 1);
      setFx(this.n2, `${ATP_GLUCOSE.fermentation} ATP`); setFx(this.n38, `${ATP_GLUCOSE.respiration} ATP`);
      show(this.n2, ng); show(this.n38, ng);
      show(this.o2.e, clamp(vis - 5, 0, 1)); show(this.o2.t, clamp(vis - 5, 0, 1)); show(this.ch.e, clamp(vis - 5, 0, 1)); show(this.ch.t, clamp(vis - 5, 0, 1));
    },
  });

  /* ---------- ce que l'élève sait maintenant ---------- */
  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 90, 80, "Ce que tu as compris", "t-titre s-ink", "start");
      this.items = FIN.map((l, i) => {
        const gg = E("g", {}, g), y = 140 + i * 100;
        E("text", { x: 90, y: y + 14, class: "t-cle s-ink", text: String(i + 1) }, gg);
        fx(gg, 140, y, l[0], i === FIN.length - 1 ? "t-lab2 s-a" : "t-lab2 s-ink", "start"); fx(gg, 140, y + 32, l[1], "t-lab2 s-dim mu-fin2", "start");
        return gg;
      });
    },
    render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
