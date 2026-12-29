/* eslint-disable */
// @ts-nocheck
/**
 * Scène de « La biométrie » (V3) : `poly`, le repère unique de la leçon. Un graphe de lot : bâtons ou
 * histogramme, polygone de fréquences, repères de moyenne, intervalle [x̄ − σ ; x̄ + σ], composantes d'un
 * mélange, polygones superposés ; deux petits repères côte à côte (`duo`).
 *
 * Copiée de `loi` (radioactivite-scenes-b.js : axes, courbe tracée par pathLength, barres, accolade, étiquettes
 * posées par calcul) et de `des` (séries superposées). Aucun nombre n'est écrit ici : tout vient de
 * biometrie-outils.js.
 *
 * Paramètres (numériques : ils s'animent ; chaînes et listes : elles changent d'un coup) :
 *   jeu, jeu2     le jeu principal de chaque repère (`jeu2` : le second repère, si duo = "deux")
 *   duo           "un" | "deux"
 *   mode          "batons" (un trait par valeur) | "histo" (rectangles contigus) | "aucun"
 *   poly          0 → 1 : le polygone du jeu principal se trace (points aux valeurs ou aux centres de classes)
 *   pts           les valeurs dont le point est posé (`polygone-M`) ; leurs segments se tracent avec `poly`
 *   sup, sup2     les jeux superposés (polygones)
 *   comp          0 → 1 : les deux composantes de M en tirets
 *   sel           les valeurs surlignées (graines semées)
 *   moy, moy2     les jeux dont le repère « x̄ = … » est posé
 *   ecarts, sig, som, ech, cote   0 → 1 : segments d'écart, accolade [x̄ − σ ; x̄ + σ], étiquettes des sommets,
 *                 légende d'échelle, cote d'un bâton (valeur `coteV`)
 *   gris          0 → 1 : le jeu principal passe en second plan
 *   leg, etq      la légende des polygones ; une étiquette libre (« même génotype… »)
 *   vide          1 : un repère sans graduation ni donnée
 *   cloche, deux  0 → 1 : une cloche schématique (sans nombre) ; deux cloches de même centre
 *   axe, ax3      0 → 1 : l'axe des moyennes de l'énigme ; ax3 : le repère des descendants
 *   lg            0 → 1 : les légendes « efficace / inefficace » du duo
 */
import { JEU, ST, MOY, ECH, ENIGME, SEM, DEC_G1, DEC_G2, RAPPEL, sommets, eff, vals, xb, sgn, fr, ent, frT, echTxt, cm, sg } from "./biometrie-outils.js";

// les repères : un par famille de jeux
const REP = {
  D: { v0: 2, v1: 10, ts: 1, ymax: 8, ys: 2, xt: "nombre de graines par gousse", yt: "effectif (gousses)" },
  M: { v0: 25, v1: 105, ts: 10, ymax: 50, ys: 10, xt: "masse d’une graine (cg)", yt: "effectif (graines)" },
  E: { v0: 13, v1: 21, ts: 1, ymax: 16, ys: 2, xt: "gousses par plant", yt: "effectif (plants)" },
  F: { v0: 7, v1: 15, ts: 1, ymax: 10, ys: 2, xt: "gousses par plant", yt: "effectif (plants)" },
  V: { v0: 10, v1: 30, ts: 5, ymax: 100, ys: 20, xt: "gousses par plant", yt: "effectif (plants)" },
};
// le trait de chaque jeu : une classe de couleur et un motif (les polygones superposés se distinguent aussi par le trait)
const STY = {
  M: { k: "k-ink", w: 3.5 }, D: { k: "k-ink", w: 3.5 }, D2: { k: "k-ink", w: 3.5 }, E: { k: "k-ink", w: 3.5 }, F: { k: "k-ink", w: 3.5 },
  ML: { k: "k-c", w: 3, d: "9 7" }, MG: { k: "k-ink", w: 3, d: "16 5 3 5" },
  G1: { k: "k-a", w: 3.5 }, G2: { k: "k-ink", w: 3 }, G3: { k: "k-c", w: 3, d: "3 6" }, F2: { k: "k-a", w: 3.5 }, SEM: { k: "k-a", w: 3 },
};
const FILL = { M: "s-ink", D: "s-ink", D2: "s-ink", E: "s-ink", F: "s-ink", ML: "s-c", MG: "s-ink", G1: "s-a", G2: "s-ink", G3: "s-c", F2: "s-a", SEM: "s-a" };
// le nom court d'un repère de moyenne et le nom long de la légende
const COURT = { M: "lot", ML: "légère", MG: "lourde", SEM: "semées", G1: "descendants", G2: "suivante", G3: "des légères", F2: "descendants" };
const LONG = { M: "le lot", ML: "lignée légère", MG: "lignée lourde", G1: "descendants des semées", G2: "descendants des 100 cg", G3: "descendants des 60 cg", F: "plants de départ", F2: "descendants des 13 et 14" };
const SELLAB = { M: "graines semées", F: "plants semés" };
const LEG_COURT = { G1: "descendants", G2: "descendants", G3: "descendants", F2: "descendants" };   // la légende quand elle croiserait la bande
const LISTE = (a) => (Array.isArray(a) ? a : []);

export function scenesA(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { fx, setFx, titre, axes } = O;

  const GEO = {
    un: [{ x0: 110, x1: 900, yb: 545, yt: 250 }],
    deux: [{ x0: 85, x1: 470, yb: 520, yt: 250 }, { x0: 560, x1: 945, yb: 520, yt: 250 }],
  };

  function mkPanel(g) {
    const pn = { g: E("g", {}, g), key: "" };
    pn.ax = E("g", {}, pn.g);
    pn.band = [0, 1, 2].map(() => E("rect", { class: "s-a bi-bande" }, pn.g));
    pn.bars = Array.from({ length: 10 }, () => E("rect", { class: "bi-bar" }, pn.g));
    pn.ecs = Array.from({ length: 10 }, () => E("line", { class: "k-a", "stroke-width": 2.5 }, pn.g));
    pn.comps = ["ML", "MG"].map((k) => E("path", { class: `nofill ${STY[k].k}`, "stroke-width": STY[k].w, "stroke-dasharray": STY[k].d, "stroke-linejoin": "round" }, pn.g));
    pn.main = E("path", { class: "nofill k-ink", "stroke-width": 3.5, pathLength: 1000, "stroke-dasharray": "1000 1000", "stroke-linejoin": "round" }, pn.g);
    pn.sups = [0, 1, 2].map(() => E("path", { class: "nofill", "stroke-linejoin": "round" }, pn.g));
    pn.pts = Array.from({ length: 10 }, () => E("circle", { r: 8, class: "s-ink" }, pn.g));
    pn.dotSel = E("circle", { r: 10, class: "s-a" }, pn.g);
    pn.ghost = E("circle", { r: 15, class: "k-a nofill", "stroke-width": 3.5, "stroke-dasharray": "5 4" }, pn.g);
    // les traits des repères de moyenne sous toutes les étiquettes : un trait ne barre jamais le texte d'un autre repère
    const mkL = E("g", {}, pn.g);
    pn.barT = Array.from({ length: 10 }, () => fx(pn.g, 0, 0, "", "t-tick s-ink", "middle"));      // les effectifs des bâtons, par-dessus les traits
    const mkT = E("g", {}, pn.g);
    pn.mk = [0, 1, 2, 3].map(() => ({ l: E("line", { "stroke-width": 2.5, "stroke-dasharray": "7 6" }, mkL), t: fx(mkT, 0, 0, "", "t-lab s-ink", "middle") }));
    pn.bandL = fx(pn.g, 0, 0, "", "t-lab s-a bi-halo", "middle");          // l'étiquette de la bande des valeurs choisies, au-dessus des traits des repères
    pn.som = [0, 1, 2].map(() => fx(pn.g, 0, 0, "", "t-lab s-a", "middle"));
    pn.sig = { g: E("g", {}, pn.g) }; pn.sig.br = E("path", { class: "k-a nofill", "stroke-width": 3 }, pn.sig.g); pn.sig.t = fx(pn.sig.g, 0, 0, "", "t-lab2 s-a", "middle");
    pn.cote = { g: E("g", {}, pn.g) }; pn.cote.br = E("path", { class: "k-ink nofill", "stroke-width": 2.5 }, pn.cote.g); pn.cote.t = fx(pn.cote.g, 0, 0, "", "t-lab2 s-ink", "end");
    pn.ech = fx(pn.g, 0, 0, "", "t-lab s-c", "end");
    pn.legG = E("g", {}, pn.g);
    pn.leg = [0, 1, 2, 3].map(() => ({ g: E("g", {}, pn.legG) }));
    pn.leg.forEach((L) => { L.l = E("line", { "stroke-width": 3.5 }, L.g); L.t = fx(L.g, 0, 0, "", "t-lab s-ink"); });
    pn.lgT = fx(pn.g, 0, 0, "", "t-lab2 s-ink", "middle");
    return pn;
  }

  scene("poly", {
    p: {
      jeu: "D", jeu2: "D2", duo: "un", mode: "aucun", poly: 0, pts: [], sup: [], sup2: [], comp: 0, sel: [], moy: [], moy2: [], ecarts: 0, sig: 0, som: 0, ech: 0,
      cote: 0, coteV: 5, gris: 0, leg: 0, etq: "", vide: 0, cloche: 0, deux: 0, axe: 0, ax3: 0, lg: 0, lgA: "", lgB: "", tit: "", sub: "",
    },
    build(g) {
      this.ti = titre(g, "", "");
      this.pans = [mkPanel(g), mkPanel(g)];
      // une cloche schématique, sans graduation ni nombre (Quetelet), et deux cloches de même centre (le rappel)
      this.clG = E("g", {}, g);
      this.clP = E("path", { class: "nofill k-ink", "stroke-width": 4, pathLength: 1000, "stroke-dasharray": "1000 1000", "stroke-linejoin": "round" }, this.clG);
      this.dxG = E("g", {}, g);
      this.dxP = [E("path", { class: "nofill k-a", "stroke-width": 4 }, this.dxG), E("path", { class: "nofill k-ink", "stroke-width": 4 }, this.dxG)];
      this.dxT = [fx(this.dxG, 0, 0, "", "t-lab2 s-a", "middle"), fx(this.dxG, 0, 0, "", "t-lab2 s-ink", "middle")];
      this.vdG = E("g", {}, g);
      // l'axe des moyennes de l'énigme
      this.axG = E("g", {}, g);
      this.axA = E("g", {}, this.axG);
      this.axM = [0, 1, 2].map(() => { const gg = E("g", {}, this.axG); return { g: gg, l: E("line", { "stroke-width": 3 }, gg), d: E("circle", { r: 10 }, gg), t: fx(gg, 0, 0, "", "t-lab2 s-ink", "middle") }; });
      this.etqT = fx(g, 500, 640, "", "t-lab2 s-ink", "middle");
    },
    render() {
      const p = this.p;
      this.ti.set(p.tit, p.sub);
      const duo = p.duo === "deux", geo = GEO[duo ? "deux" : "un"];
      // ---- l'axe des moyennes (Johannsen)
      show(this.axG, p.axe);
      if (p.axe > 0.01) this.drawAxe();
      // ---- repère vide, cloches
      const vide = p.vide > 0.5;
      this.pans.forEach((pn, i) => {
        const on = !vide && p.axe < 0.5 && (i === 0 || duo);
        show(pn.g, on ? 1 : 0);
        if (on) this.drawPanel(pn, geo[i], i);
      });
      this.drawVide(vide, p);
      this.etqT.__s !== p.etq && setFx(this.etqT, p.etq); show(this.etqT, p.etq ? 1 : 0);
    },
    drawAxe() {
      const p = this.p, X = (v) => 110 + ((v - 55) / 50) * 790, yb = 430, tic = [60, 70, 80, 90, 100];
      if (this._axk !== "ax") {
        this._axk = "ax"; this.axA.textContent = "";
        E("line", { x1: 110, x2: 900, y1: yb, y2: yb, class: "k-dim", "stroke-width": 1.5 }, this.axA);
        tic.forEach((v) => { E("line", { x1: X(v), x2: X(v), y1: yb, y2: yb + 7, class: "k-dim" }, this.axA); fx(this.axA, X(v), yb + 30, ent(v), "t-sous", "middle"); });
        fx(this.axA, 500, yb + 72, "lot d’étude : masse moyenne (cg)", "t-lab s-c", "middle");
      }
      const L = [["lot", ENIGME.lot, "s-ink", "k-ink", 1, 330], ["graines semées", ENIGME.semees, "s-a", "k-a", 1, 330], ["descendants", ENIGME.desc, "s-ink", "k-ink", p.ax3, 282]];
      this.axM.forEach((m, i) => {
        const [nom, v, s, k, o, y] = L[i], x = X(v);
        m.l.setAttribute("x1", x); m.l.setAttribute("x2", x); m.l.setAttribute("y1", y + 18); m.l.setAttribute("y2", yb); m.l.setAttribute("class", k);
        m.d.setAttribute("cx", x); m.d.setAttribute("cy", yb); m.d.setAttribute("class", s);
        setFx(m.t, `${nom} : ${fr(v, 1)}`); m.t.setAttribute("x", x); m.t.setAttribute("y", y); m.t.setAttribute("class", `t-lab2 ${s}`);
        show(m.g, o);
      });
    },
    drawVide(vide, p) {
      const g = this.vdG, ck = vide ? `v${p.cloche > 0 ? 1 : 0}` : "";
      if (this._vk !== (vide ? "v" : "")) {
        this._vk = vide ? "v" : ""; g.textContent = "";
        if (vide) {
          E("line", { x1: 110, x2: 900, y1: 545, y2: 545, class: "k-dim", "stroke-width": 1.5 }, g);
          E("line", { x1: 110, x2: 110, y1: 545, y2: 215, class: "k-dim", "stroke-width": 1.5 }, g);
        }
      }
      show(g, vide ? 1 : 0);
      // une cloche : y = exp(−x²/2), calculée ; la largeur et la hauteur sont celles d'un schéma
      const cloche = (cx, s, h) => { let d = ""; for (let i = 0; i <= 120; i++) { const x = 110 + (790 * i) / 120, u = (x - cx) / s; d += (i ? "L" : "M") + x.toFixed(1) + " " + (545 - h * Math.exp(-(u * u) / 2)).toFixed(1); } return d; };
      this.clP.setAttribute("d", cloche(505, 120, 290)); this.clP.style.strokeDashoffset = 1000 * (1 - p.cloche); show(this.clG, vide ? p.cloche > 0 ? 1 : 0 : 0);
      // deux lots de même centre : même aire, donc une hauteur en 1/σ ; les largeurs sont dans le rapport des écarts-types
      const A = RAPPEL.A, B = RAPPEL.B, u = 70, hA = 290, hB = hA * (A.s / B.s);
      this.dxP[0].setAttribute("d", cloche(505, u * A.s / 2, hA)); this.dxP[1].setAttribute("d", cloche(505, u * B.s / 2, hB));
      setFx(this.dxT[0], "lot A"); this.dxT[0].setAttribute("x", 505 + 80); this.dxT[0].setAttribute("y", 545 - hA + 12);
      setFx(this.dxT[1], "lot B"); this.dxT[1].setAttribute("x", 505 + 285); this.dxT[1].setAttribute("y", 545 - hB * 0.5 - 22);
      show(this.dxG, vide ? p.deux : 0);
    },
    drawPanel(pn, G, idx) {
      const p = this.p, duo = p.duo === "deux", jeu = idx ? p.jeu2 : p.jeu, sups = LISTE(idx ? p.sup2 : p.sup), moys = LISTE(idx ? p.moy2 : p.moy);
      const J = JEU[jeu], R = REP[J.fam], S = ST[jeu];
      const X = (v) => G.x0 + ((v - R.v0) / (R.v1 - R.v0)) * (G.x1 - G.x0), Y = (e) => G.yb - (e / R.ymax) * (G.yb - G.yt);
      const key = `${J.fam}|${duo}`;
      if (pn.key !== key) {
        pn.key = key;
        axes(pn.ax, X, Y, R.v1, R.ymax, duo && J.fam === "M" ? 2 * R.ts : R.ts, R.ys, (v) => ent(v), (v) => String(v), null, null, R.v0);
        fx(pn.ax, (G.x0 + G.x1) / 2, G.yb + 54, R.xt, "t-lab s-c", "middle");
        fx(pn.ax, G.x0, G.yt - 16, duo ? "effectif" : R.yt, "t-lab s-c", "start");
      }
      const gris = p.gris, vals_ = vals(jeu), larg = J.larg || 1, pxu = (G.x1 - G.x0) / (R.v1 - R.v0);
      const dansSig = p.sig > 0.5 ? S.dans : [], somm = p.som > 0.5 ? sommets(jeu) : [], sel = LISTE(p.sel);
      // ---- les bandes des valeurs choisies
      pn.band.forEach((b, i) => {
        const x = sel[i];
        if (x == null) { show(b, 0); return; }
        const wd = (J.disc ? 1 : larg) * pxu;
        b.setAttribute("x", (X(x) - wd / 2).toFixed(1)); b.setAttribute("width", wd.toFixed(1)); b.setAttribute("y", G.yt - 6); b.setAttribute("height", G.yb - G.yt + 6); show(b, 1);
      });
      const lab = SELLAB[J.fam] || "";
      if (sel.length && lab) { setFx(pn.bandL, lab); pn.bandL.setAttribute("x", X(sel.reduce((a, c) => a + c, 0) / sel.length)); pn.bandL.setAttribute("y", G.yt + 18); show(pn.bandL, 1); } else show(pn.bandL, 0);
      // ---- les bâtons ou l'histogramme du jeu principal
      const poses = LISTE(p.pts), aPts = poses.length ? poses : p.poly > 0.5 && p.mode === "aucun" ? vals_ : [];
      const barres = p.mode !== "aucun";
      pn.bars.forEach((r, i) => {
        const v = vals_[i];
        if (!barres || v == null) { show(r, 0); show(pn.barT[i], 0); return; }
        const e = J.f[v], wd = p.mode === "histo" ? larg * pxu - 3 : 12, hl = sel.includes(v) || dansSig.includes(v) || v === p.cur;
        r.setAttribute("x", (X(v) - wd / 2).toFixed(1)); r.setAttribute("width", wd.toFixed(1)); r.setAttribute("y", Y(e).toFixed(1)); r.setAttribute("height", Math.max(0, Y(0) - Y(e)).toFixed(1));
        r.setAttribute("class", `bi-bar${hl ? " hl" : ""}`); show(r, 1 - 0.75 * gris);
        setFx(pn.barT[i], String(e)); pn.barT[i].setAttribute("x", X(v)); pn.barT[i].setAttribute("y", (Y(e) - (aPts.includes(v) ? 17 : 9)).toFixed(1)); show(pn.barT[i], 1 - 0.8 * gris);
      });
      // ---- les écarts à la moyenne : un segment par bâton
      pn.ecs.forEach((l, i) => {
        const v = vals_[i];
        if (v == null || p.ecarts < 0.01) { show(l, 0); return; }
        const memes = vals_.filter((u) => J.f[u] === J.f[v]), y = Y(J.f[v] / 2) + (memes.indexOf(v) - (memes.length - 1) / 2) * 16;
        l.setAttribute("x1", X(v)); l.setAttribute("x2", X(S.xbar)); l.setAttribute("y1", y); l.setAttribute("y2", y); show(l, p.ecarts);
      });
      // ---- le polygone du jeu principal : tous les points, ou ceux que l'élève a posés
      const pol = (k, ptsK) => { const q = JEU[k]; return q.P.filter(([x]) => !ptsK || ptsK.includes(x)).map(([x, e], i) => `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(e).toFixed(1)}`).join(""); };
      pn.main.setAttribute("d", pol(jeu)); pn.main.style.strokeDashoffset = 1000 * (1 - p.poly); show(pn.main, (1 - 0.8 * gris) * (p.poly > 0.001 ? 1 : 0));
      const stMain = duo ? STY.M : STY[jeu] || STY.M;
      pn.main.setAttribute("class", `nofill ${stMain.k}`); pn.main.setAttribute("stroke-width", stMain.w);
      pn.pts.forEach((c, i) => {
        const v = aPts[i];
        if (v == null || J.f[v] == null) { show(c, 0); return; }
        c.setAttribute("cx", X(v).toFixed(1)); c.setAttribute("cy", Y(J.f[v]).toFixed(1)); c.setAttribute("r", J.disc ? 7 : 8.5); show(c, (poses.length ? 1 : p.poly) * (1 - 0.8 * gris));
      });
      // ---- le fantôme : le milieu de la classe que l'élève vient de manquer
      if (p.ghost && J.f[p.ghost] != null && !idx) { pn.ghost.setAttribute("cx", X(p.ghost).toFixed(1)); pn.ghost.setAttribute("cy", Y(J.f[p.ghost]).toFixed(1)); show(pn.ghost, 1); } else show(pn.ghost, 0);
      // ---- les composantes d'un mélange
      pn.comps.forEach((c, i) => { const k = ["ML", "MG"][i]; c.setAttribute("d", pol(k)); show(c, p.comp * (idx ? 0 : 1)); });
      // ---- les polygones superposés
      pn.sups.forEach((c, i) => {
        const k = sups[i];
        if (!k) { show(c, 0); return; }
        const s = duo ? STY.G1 : STY[k] || STY.G1;
        c.setAttribute("d", pol(k)); c.setAttribute("class", `nofill ${s.k}`); c.setAttribute("stroke-width", s.w); s.d ? c.setAttribute("stroke-dasharray", s.d) : c.removeAttribute("stroke-dasharray"); show(c, 1);
      });
      // ---- le point surligné d'un polygone superposé (la classe choisie des descendants)
      const cible = sups.length && gris > 0.5 && sel.length === 1 ? sups[0] : null;
      if (cible && JEU[cible].f[sel[0]] != null) { pn.dotSel.setAttribute("cx", X(sel[0]).toFixed(1)); pn.dotSel.setAttribute("cy", Y(JEU[cible].f[sel[0]]).toFixed(1)); show(pn.dotSel, 1); } else show(pn.dotSel, 0);
      // ---- les repères de moyenne : posés sur des lignes, les étiquettes sur trois rangées sans se toucher
      const rangs = [[], [], []], ys = [142, 174, 206];
      const tri = moys.map((k) => ({ k, x: X(MOY[k]) })).sort((a, b) => a.x - b.x);
      pn.mk.forEach((m, i) => {
        const o = tri[i];
        if (!o) { show(m.l, 0); show(m.t, 0); return; }
        const J2 = JEU[o.k], txt = J2.fam === "M" ? `${COURT[o.k]} : ${xb(o.k)}` : `x̄ = ${xb(o.k)}`, w = 11 * txt.length + 18;
        let r = rangs.findIndex((q) => q.every(([a, b]) => o.x - w / 2 > b + 6 || o.x + w / 2 < a - 6)); if (r < 0) r = 2;
        if (duo) r = Math.min(r, 0);
        rangs[r].push([o.x - w / 2, o.x + w / 2]);
        const yl = duo ? G.yt - 40 : ys[r], stl = STY[o.k] || STY.M;
        m.l.setAttribute("x1", o.x); m.l.setAttribute("x2", o.x); m.l.setAttribute("y1", yl + 8); m.l.setAttribute("y2", G.yb); m.l.setAttribute("class", stl.k);
        const cx = clamp(o.x, G.x0 - 20 + w / 2, G.x1 + 40 - w / 2);
        setFx(m.t, txt); m.t.setAttribute("x", cx.toFixed(1)); m.t.setAttribute("y", yl); m.t.setAttribute("class", `t-lab bi-halo ${FILL[o.k] || "s-ink"}`);
        show(m.l, 1); show(m.t, 1);
      });
      // ---- les sommets
      pn.som.forEach((t, i) => {
        const v = somm[i];
        if (v == null) { show(t, 0); return; }
        setFx(t, `${ent(v)} ${J.uni}`); t.setAttribute("x", X(v)); t.setAttribute("y", (Y(J.f[v]) - 42).toFixed(1)); show(t, 1);
      });
      // ---- l'accolade [x̄ − σ ; x̄ + σ] sous l'axe
      const a = X(S.lo), b = X(S.hi), ysg = G.yb + 72;
      pn.sig.br.setAttribute("d", `M${a.toFixed(1)} ${ysg}v10H${b.toFixed(1)}v-10`);
      setFx(pn.sig.t, `${S.dans.map((v) => J.f[v]).join(" + ")} = ${S.nDans} ${J.sujet} sur ${S.N} (${Math.round((100 * S.nDans) / S.N)} %)`);
      pn.sig.t.setAttribute("x", ((a + b) / 2).toFixed(1)); pn.sig.t.setAttribute("y", ysg + 42); show(pn.sig.g, p.sig * (idx ? 0 : 1));
      // ---- la cote d'un bâton à l'échelle imposée
      const cv = p.coteV, ce = J.f[cv];
      if (ce != null && ECH[jeu]) {
        const xc = X(cv) - 22;
        pn.cote.br.setAttribute("d", `M${xc + 8} ${Y(0)}H${xc}V${Y(ce).toFixed(1)}H${xc + 8}`);
        setFx(pn.cote.t, `${fr(cm(jeu, ce), Number.isInteger(cm(jeu, ce)) ? 0 : 1)} cm`); pn.cote.t.setAttribute("x", xc - 10); pn.cote.t.setAttribute("y", ((Y(0) + Y(ce)) / 2 + 6).toFixed(1)); show(pn.cote.g, p.cote);
      } else show(pn.cote.g, 0);
      // ---- la légende d'échelle
      if (ECH[jeu]) { setFx(pn.ech, `échelle : ${echTxt(jeu)}`); pn.ech.setAttribute("x", G.x1); pn.ech.setAttribute("y", G.yt - 16); show(pn.ech, p.ech); } else show(pn.ech, 0);
      // ---- la légende des polygones
      const items = [];
      if (p.leg > 0.5 && !duo) {
        if (jeu === "M" && p.gris < 0.5) items.push(["M", LONG.M]);
        if (p.gris > 0.5) items.push(["M", "le lot (grisé)"]);
        if (jeu === "M" && p.comp > 0.5) { items.push(["ML", LONG.ML]); items.push(["MG", LONG.MG]); }
        sups.forEach((k) => items.push([k, LONG[k] || JEU[k].nom]));
      }
      if (duo && sups.length) { items.push(["M", "départ"]); items.push(["G1", "descendants"]); }
      // la légende ne traverse pas la bande des valeurs choisies : largeur mesurée (au téléphone le texte grossit),
      // forme courte si elle la croise, et si cela ne suffit pas l'étiquette de la bande descend sous la légende
      const lx = G.x0 + 14;
      const poser = (court) => pn.leg.forEach((L, i) => {
        const it = items[i];
        if (!it) { show(L.g, 0); return; }
        const s = STY[it[0]] || STY.M, y = G.yt + 32 + i * 28;
        L.l.setAttribute("x1", lx); L.l.setAttribute("x2", lx + 40); L.l.setAttribute("y1", y - 6); L.l.setAttribute("y2", y - 6); L.l.setAttribute("class", s.k); s.d ? L.l.setAttribute("stroke-dasharray", s.d) : L.l.removeAttribute("stroke-dasharray");
        setFx(L.t, court ? LEG_COURT[it[0]] || it[1] : it[1]); L.t.setAttribute("x", lx + 50); L.t.setAttribute("y", y); show(L.g, i === 0 && it[0] === "M" && p.gris > 0.5 ? 0.5 : 1);
      });
      const largeur = () => { let w = 0; pn.leg.forEach((L, i) => { if (items[i]) { try { w = Math.max(w, L.t.getComputedTextLength()); } catch (e) { w = Math.max(w, 10.5 * String(items[i][1]).length); } } }); return 50 + w; };
      poser(false);
      if (items.length && sel.length && lab) {
        const wd = (J.disc ? 1 : larg) * pxu, bg = Math.min(...sel.map((x) => X(x))) - wd / 2, bd = Math.max(...sel.map((x) => X(x))) + wd / 2;
        const croise = () => bg < lx + largeur() && bd > lx;
        if (croise()) { poser(true); if (croise()) pn.bandL.setAttribute("y", G.yt + 32 + items.length * 28 + 14); }
      }
      // ---- les légendes du duo (efficace / inefficace)
      const lt = idx ? p.lgB : p.lgA;
      setFx(pn.lgT, lt || ""); pn.lgT.setAttribute("x", (G.x0 + G.x1) / 2); pn.lgT.setAttribute("y", G.yb + 96); show(pn.lgT, lt ? p.lg : 0);
    },
  });
}
