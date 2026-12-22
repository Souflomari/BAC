/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le circuit RLC série : oscillations libres », deuxième partie : `courbe` (copie adaptée de `courbe`
 * de la leçon sur le dipôle RL : des courbes à lecture graphique, un fantôme, des curseurs). Quatre jeux. Les temps
 * sont en millisecondes (sauf aux figures du bac, en unités du sujet), les énergies en microjoules.
 *
 * `courbe`, paramètres communs : jeu, tit, sub (le titre et le sous-titre de l'étape).
 *   jeu 'regimes'  u_C(t) pour R + r = Rt ; curseurs R, L, C (`ctl:'rlc'`) ; le garde-fou des crans est dans
 *                  `rlc-libre-outils.js` ; l'axe des temps s'adapte à T₀.
 *        curve    0 → 1 : la courbe se trace
 *        Rt L C   R + r (Ω), L (H), C (F) ; nom : le nom du régime (0 → 1) ; mot : 1 ajoute « amortissement »
 *        gh       0 → 1 : la sinusoïde du circuit sans résistance (pointillés), mêmes L et C
 *        lect     0 → 1 : la lecture de la pseudo-période, T ≈ T₀ ; pts : les deux maxima lus (0 et T), avec leurs valeurs
 *        ent      0 → 1 : l'entretien : un générateur compense R + r (le dispositif ne fixe pas le rythme) ; rep : le repère T₀
 *        et       0 → 1 : la trace de E_t(t) en encart (sous la courbe)
 *   jeu 'energies' E_e(t), E_m(t), E_t(t) ; amo : R + r (0 : le cas idéal) ; axes de 0 à 10 ms et de 0 à 200 µJ
 *        ee em et 0 → 1 : les courbes se tracent ; dbl : la double flèche T₀/2 entre deux maxima de E_e ;
 *        qj : la chaleur cumulée dissipée, en barre à droite
 *   jeu 'bac23'    la figure 4 du sujet 2023 : u_C(t) sinusoïdale, 1 div = 5 V et 0,5 ms, coin d'étalonnage « 5V / 0,5 ms »
 *        curve    0 → 1 ; rep : 1 la double flèche de T₀ (4 divisions) ; tc : 0 → 1 le trait vertical à 1,8 ms et la lecture de u_C ;
 *        en       0 → 1 : les trois énergies chiffrées
 *   jeu 'bac25'    la figure 3 du sujet 2025 : u_C(t) pseudo-périodique, 1 div = 7 × 10⁻⁵ s
 *        etal     0 → 1 : la double flèche d'une division ; rep : 1 la double flèche de T (4 divisions) ;
 *        lect     0 → 1 : les maxima U₀ à t = 0 et 7 V en t_A, avec leur pointillé
 * Couleurs : des classes seulement. Le trait d'accent est réservé à ce que la leçon cherche (le fantôme, le point lu).
 */
import {
  U0, C_F, L_H, T0, RT, ET, T_PSEUDO, U_T_LU, S23, S25, loi, uCt, eEt, eMt, eTt, energie, periodePropre, regime, NOM_REGIME, sciRF, fr,
} from "./rlc-libre-outils";

export function scenesB(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab, courbe } = O;

const line = (parent, cls, w, extra = {}) => E("line", { class: cls, "stroke-width": w, "stroke-linecap": "round", ...extra }, parent);
const setL = (l, x1, y1, x2, y2) => { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); };
const setC = (c, x, y) => { c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1)); };
const setT = (t, x, y) => { t.setAttribute("x", x.toFixed(1)); t.setAttribute("y", y.toFixed(1)); };
const MS = 1e3, MUJ = 1e6;
const XA = 110, XW = 790;                                    // l'axe des temps : début et longueur
const d2 = (v) => fr(v, Number.isInteger(Math.round(v * 100) / 100) ? 0 : 1);
/** le pas de graduation et la fin de l'axe : trois périodes propres et un peu plus, jamais plus de douze graduations */
function axeTemps(T) {
  const need = 3.2 * T * MS;
  const xs = [1, 2, 5, 10, 20].find((s) => Math.ceil(need / s) <= 12) || 20;
  return { xs, xmax: Math.ceil(need / xs) * xs };
}
/** une double flèche horizontale entre x1 et x2, avec son étiquette au-dessus */
function dbl(parent, txt, cls = "k-ink") {
  const g = E("g", {}, parent);
  const l = line(g, cls, 3.5, { "marker-start": "url(#rlarw)", "marker-end": "url(#rlarw)" });
  const t = lab(g, 0, 0, txt, "rl-l s-ink", "middle", 26);
  return { g, l, t, set(x1, x2, y, tx) { setL(l, x1, y, x2, y); setT(t, (x1 + x2) / 2, y - 14); if (tx != null) setFx(t, tx); } };
}

scene("courbe", {
  p: { jeu: "regimes", curve: 0, Rt: RT, L: L_H, C: C_F, nom: 0, mot: 0, gh: 0, lect: 0, pts: 0, ent: 0, rep: 0, et: 0, ee: 0, em: 0, dbl: 0, qj: 0, amo: 0, tc: 0, en: 0, etal: 0, axeFixe: 0, tit: "", sub: "" },
  build(g) {
    this.ti = titre(g, "", "");

    /* ----- les régimes : u_C(t), et E_t(t) en encart ----- */
    const R0 = this.R = E("g", {}, g);
    this.rAx = E("g", {}, R0);
    this.rCl = E("g", { "clip-path": "url(#rlclip-courbe)" }, R0);
    this.rGh = E("path", { class: "k-a nofill", "stroke-width": 3.5, "stroke-dasharray": "10 9" }, this.rCl);
    this.rCv = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, this.rCl);
    R0.appendChild(this.rGh);
    this.rRep = E("g", {}, R0);
    this.rRepL = line(this.rRep, "k-dim", 2.5, { "stroke-dasharray": "6 7" });
    this.rRepT = lab(this.rRep, 0, 0, "*T*_{0}", "rl-l rl-halo s-ink", "middle", 26);
    this.rNom = lab(R0, 890, 150, "", "rl-l s-ink", "end", 26);
    this.rMot = lab(R0, 890, 172, "amortissement", "rl-l s-c", "end", 26);
    this.rLect = lab(R0, 890, 184, "", "rl-l s-ink", "end", 26);
    this.rPts = E("g", {}, R0);
    this.rP = [0, 1].map(() => ({ h: line(this.rPts, "k-dim", 2.5, { "stroke-dasharray": "6 7" }), v: line(this.rPts, "k-dim", 2.5, { "stroke-dasharray": "6 7" }), d: E("circle", { r: 8, class: "s-a" }, this.rPts), t: lab(this.rPts, 0, 0, "", "rl-l rl-halo s-ink", "start", 26) }));
    this.rEt = E("g", {}, R0);
    this.rEtAx = E("g", {}, this.rEt);
    this.rEtCv = E("path", { class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, this.rEt);

    /* ----- les énergies ----- */
    const N0 = this.N = E("g", {}, g);
    this.nAx = E("g", {}, N0);
    this.nEe = E("path", { class: "k-ink nofill", "stroke-width": 4, pathLength: 1000, "stroke-dasharray": "1000 1000" }, N0);
    this.nEm = E("path", { class: "k-a nofill", "stroke-width": 4, pathLength: 1000, "stroke-dasharray": "1000 1000" }, N0);
    this.nEt = E("path", { class: "k-ink nofill", "stroke-width": 3, "stroke-dasharray": "12 8", "stroke-linejoin": "round" }, N0);
    this.nLe = lab(N0, 0, 0, "*E*_{e}", "rl-l rl-halo s-ink", "start", 26);
    this.nLm = lab(N0, 0, 0, "*E*_{m}", "rl-l rl-halo s-a", "start", 26);
    this.nLt = lab(N0, 0, 0, "*E*_{t}", "rl-l rl-halo s-ink", "start", 26);
    this.nDbl = dbl(N0, "*T*_{0}/2");
    this.nQ = E("g", {}, N0);
    this.nQr = E("rect", { width: 34, class: "s-dim" }, this.nQ);
    this.nQt = lab(this.nQ, 992, 0, "chaleur", "rl-l s-ink", "end", 26);

    /* ----- la figure 4 du sujet 2023 ----- */
    const B0 = this.B = E("g", {}, g);
    this.bAx = E("g", {}, B0);
    this.b1 = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, B0);
    this.bT = dbl(B0, "");
    this.bC = E("g", {}, B0);
    this.bCl = line(this.bC, "k-a", 3, { "stroke-dasharray": "8 7" });
    this.bCd = E("circle", { r: 9, class: "s-a" }, this.bC);
    this.bCt = lab(this.bC, 0, 0, "", "rl-l rl-halo s-ink", "end", 26);
    this.bE = E("g", {}, B0);
    this.bEt = [0, 1, 2].map(() => lab(this.bE, 130, 0, "", "rl-l rl-halo s-ink", "start", 26));
    this.bCoin = E("g", {}, B0);
    // l'étalon du sujet : un coin en L, deux flèches d'une division, posé à 2 divisions de l'origine et 1 au-dessus de l'axe
    { const cx = XA + 260, cy = 252, w = 130, h = 78;
      E("path", { d: `M${cx} ${cy - h}V${cy}H${cx + w}M${cx - 7} ${cy - h + 13}L${cx} ${cy - h}L${cx + 7} ${cy - h + 13}M${cx + w - 13} ${cy - 7}L${cx + w} ${cy}L${cx + w - 13} ${cy + 7}`, class: "k-ink nofill", "stroke-width": 3, "stroke-linejoin": "round" }, this.bCoin);
      lab(this.bCoin, cx - 12, cy - h / 2 + 8, "5V", "rl-l rl-halo s-ink", "end", 26);
      lab(this.bCoin, cx + w / 2 + 4, cy + 32, "0,5 ms", "rl-l rl-halo s-ink", "middle", 26); }

    /* ----- la figure 3 du sujet 2025 ----- */
    const D0 = this.D = E("g", {}, g);
    this.dAx = E("g", {}, D0);
    this.d1 = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, D0);
    this.dEt = dbl(D0, "");
    this.dT = dbl(D0, "");
    this.dL = E("g", {}, D0);
    this.dLp = [0, 1].map(() => ({ h: line(this.dL, "k-dim", 2.5, { "stroke-dasharray": "6 7" }), d: E("circle", { r: 8, class: "s-a" }, this.dL), t: lab(this.dL, 0, 0, "", "rl-l rl-halo s-ink", "start", 26) }));
    this.dLv = line(this.dL, "k-dim", 2.5, { "stroke-dasharray": "6 7" });
    this.dLa = lab(this.dL, 0, 0, "*t*_{A}", "rl-l rl-halo s-ink", "middle", 26);
  },

  render() {
    const p = this.p, jeu = p.jeu;
    show(this.R, jeu === "regimes" ? 1 : 0); show(this.N, jeu === "energies" ? 1 : 0); show(this.B, jeu === "bac23" ? 1 : 0); show(this.D, jeu === "bac25" ? 1 : 0);
    let a = "", b = "";
    if (jeu === "regimes") {
      const Rt = p.Rt, L = p.L, C = p.C, T = periodePropre(L, C), { xs, xmax } = axeTemps(p.axeFixe ? T0 : T);   // axeFixe : l’axe reste celui du circuit de départ, pour que L et C déplacent la période
      const X = (t) => XA + (XW * t) / xmax;           // t en ms
      const Yc = 310, ky = 165 / 10, Y = (v) => Yc - ky * v;
      const key = ["r", xmax, xs, p.et > 0.5 ? 1 : 0].join();
      if (this._kr !== key) {
        this._kr = key;
        const ax = this.rAx; ax.textContent = "";
        const yb = 485;
        E("line", { x1: X(0), y1: Y(9.5), x2: X(0), y2: yb, class: "k-dim", "stroke-width": 2 }, ax);
        E("line", { x1: X(0), y1: yb, x2: X(xmax) + 14, y2: yb, class: "k-dim", "stroke-width": 2 }, ax);
        E("line", { x1: X(0), y1: Y(0), x2: X(xmax), y2: Y(0), class: "k-dim", "stroke-width": 2, "stroke-dasharray": "3 8" }, ax);
        for (let v = 0; v <= xmax + 1e-9; v += xs) { E("line", { x1: X(v), x2: X(v), y1: yb, y2: yb + 7, class: "k-dim", "stroke-width": 2 }, ax); lab(ax, X(v), yb + 30, fr(v, 0), "t-sous s-c", "middle", 22); }
        [-6, -3, 0, 3, 6].forEach((v) => { E("line", { x1: X(0) - 7, x2: X(0), y1: Y(v), y2: Y(v), class: "k-dim", "stroke-width": 2 }, ax); lab(ax, X(0) - 12, Y(v) + 7, fr(v, 0), "t-sous s-c", "end", 22); });
        lab(ax, X(xmax) + 14, yb + 58, "*t* (ms)", "rl-l s-c", "end", 22);
        lab(ax, X(0) + 14, Y(9.5) - 6, "*u*_{C} (V)", "rl-l s-c", "start", 26);
        // l'encart de E_t : 0 à 200 µJ
        const ex = this.rEtAx; ex.textContent = "";
        const e0 = 650, e1 = 570;
        E("line", { x1: X(0), y1: e1 - 12, x2: X(0), y2: e0, class: "k-dim", "stroke-width": 2 }, ex);
        E("line", { x1: X(0), y1: e0, x2: X(xmax), y2: e0, class: "k-dim", "stroke-width": 2 }, ex);
        lab(ex, X(0) - 12, e0 + 7, "0", "t-sous s-c", "end", 22); lab(ex, X(0) - 12, e1 + 7, fr(ET * MUJ, 0), "t-sous s-c", "end", 22);
        E("line", { x1: X(0) - 7, x2: X(0), y1: e1, y2: e1, class: "k-dim", "stroke-width": 2 }, ex);
        lab(ex, X(0) + 14, e1 - 22, "*E*_{t} (µJ)", "rl-l s-c", "start", 26);
      }
      const effRt = Rt * (1 - clamp(p.ent, 0, 1));
      const lw = loi(effRt, L, C, U0);
      this.rCv.setAttribute("d", courbe((t) => lw.u(t / MS), 0, xmax, X, Y, 360)); this.rCv.style.strokeDashoffset = 1000 * (1 - clamp(p.curve, 0, 1));
      const lg = loi(0, L, C, U0);
      this.rGh.setAttribute("d", courbe((t) => lg.u(t / MS), 0, xmax, X, Y, 360)); show(this.rGh, p.gh);
      // l'encart E_t(t)
      const ye = (e) => 650 - (80 * e) / ET;
      this.rEtCv.setAttribute("d", courbe((t) => eTt(t / MS, effRt, L, C, U0), 0, xmax, X, ye, 200)); show(this.rEt, p.et);
      // le repère T₀, la lecture, le nom
      setL(this.rRepL, X(T * MS), Y(9.5), X(T * MS), 485); setT(this.rRepT, X(T * MS), Y(9.5) - 10); show(this.rRep, p.rep);
      const rg = regime(Rt, L, C);
      setFx(this.rNom, `${p.mot > 0.5 ? "amortissement · " : ""}régime ${NOM_REGIME[rg]}`); show(this.rNom, p.nom); show(this.rMot, 0);
      setFx(this.rLect, `*T* ≈ *T*_{0} ≈ ${fr(T_PSEUDO * MS, 1)} ms`); show(this.rLect, p.lect);
      // les deux maxima lus (à 0 et à T), avec leurs valeurs
      const pts = [[0, U0], [T_PSEUDO * MS, U_T_LU]];
      this.rP.forEach((q, j) => {
        const [tx, uy] = pts[j];
        setL(q.h, X(0), Y(uy), X(tx), Y(uy)); setL(q.v, X(tx), Y(uy), X(tx), 485); setC(q.d, X(tx), Y(uy));
        setFx(q.t, `${fr(uy, 1)} V`); setT(q.t, X(tx) + 16, Y(uy) - 14);
      });
      show(this.rPts, p.pts);
      a = p.tit || "La tension aux bornes du condensateur";
      b = p.sub !== "" && p.sub != null ? p.sub : `*R* + *r* = ${fr(Rt, 0)} Ω · *C* = ${d2(C * 1e6)} µF · *L* = ${fr(L, 2)} H`;
    } else if (jeu === "energies") {
      const Rt = p.amo, X = (t) => XA + (XW * t) / 10, Y = (e) => 590 - (440 * e) / 200;       // t en ms, E en µJ
      if (this._ke !== "e") {
        this._ke = "e";
        const ax = this.nAx; ax.textContent = "";
        E("line", { x1: X(0), y1: Y(0), x2: X(10) + 14, y2: Y(0), class: "k-dim", "stroke-width": 2 }, ax);
        E("line", { x1: X(0), y1: Y(0), x2: X(0), y2: Y(200) - 14, class: "k-dim", "stroke-width": 2 }, ax);
        for (let v = 0; v <= 10; v += 1) { E("line", { x1: X(v), x2: X(v), y1: Y(0), y2: Y(0) + 7, class: "k-dim", "stroke-width": 2 }, ax); lab(ax, X(v), Y(0) + 30, fr(v, 0), "t-sous s-c", "middle", 22); }
        for (let v = 50; v <= 200; v += 50) { E("line", { x1: X(0) - 7, x2: X(0), y1: Y(v), y2: Y(v), class: "k-dim", "stroke-width": 2 }, ax); lab(ax, X(0) - 12, Y(v) + 7, fr(v, 0), "t-sous s-c", "end", 22); }
        lab(ax, X(10) + 14, Y(0) + 56, "*t* (ms)", "rl-l s-c", "end", 26); lab(ax, X(0) + 14, Y(200) - 22, "*E* (µJ)", "rl-l s-c", "start", 26);
      }
      const f = (g2) => (t) => g2(t / MS, Rt) * MUJ;
      this.nEe.setAttribute("d", courbe(f((t, r) => eEt(t, r)), 0, 10, X, Y, 360)); this.nEe.style.strokeDashoffset = 1000 * (1 - clamp(p.ee, 0, 1));
      this.nEm.setAttribute("d", courbe(f((t, r) => eMt(t, r)), 0, 10, X, Y, 360)); this.nEm.style.strokeDashoffset = 1000 * (1 - clamp(p.em, 0, 1));
      this.nEt.setAttribute("d", courbe(f((t, r) => eTt(t, r)), 0, 10, X, Y, 360)); show(this.nEt, p.et);
      // les noms des courbes, posés près d'un maximum de chacune
      const tm = (T0 / 4) * MS, te = 0.5 * (T0 / 2) * MS;
      const dz = clamp(p.dbl, 0, 1);   // avec la double flèche, le nom de E_e passe sur le second maximum : la flèche garde la place
      // le nom ne glisse pas à travers la double flèche : il s’efface au premier maximum, puis paraît au second quand la flèche est posée
      setT(this.nLe, X(0) + 16 + (dz < 0.25 ? 0 : X((T0 / 2) * MS) - X(0)), Y(eEt(0, Rt) * MUJ) - 22); show(this.nLe, p.ee * (dz < 0.25 ? 1 - dz / 0.25 : (dz - 0.25) / 0.75));
      setT(this.nLm, X(tm) + 18, Y(eMt(tm / MS, Rt) * MUJ) + 6); show(this.nLm, p.em);
      setT(this.nLt, X(8.3) , Y(eTt(8.3 / MS, Rt) * MUJ) - 20); show(this.nLt, p.et);
      // la double flèche entre deux maxima de E_e : à 0 et à T₀/2
      this.nDbl.set(X(0), X((T0 / 2) * MS), Y(190)); show(this.nDbl.g, clamp((dz - 0.25) / 0.75, 0, 1));
      // la chaleur cumulée : ce que E_t a perdu depuis le départ
      const q = Math.max(0, eTt(0, Rt) - eTt(10 / MS, Rt)) * MUJ;
      this.nQr.setAttribute("x", "938"); this.nQr.setAttribute("y", Y(q).toFixed(1)); this.nQr.setAttribute("height", Math.max(0, Y(0) - Y(q)).toFixed(1));
      setT(this.nQt, 992, Y(q) - 12); show(this.nQ, p.qj * (Rt > 0 ? 1 : 0));
      a = p.tit || "L’énergie au cours du temps"; b = p.sub || "";
    } else if (jeu === "bac23") {
      const DXd = 130, DYd = 78, X = (div) => XA + DXd * div, Yc = 330, Y = (v) => Yc - (DYd * v) / S23.divV;
      if (this._kb !== "b") {
        this._kb = "b";
        const ax = this.bAx; ax.textContent = "";
        for (let d = 0; d <= 6; d++) E("line", { x1: X(d), y1: Y(10), x2: X(d), y2: Y(-10), class: "k-dim", "stroke-width": d === 0 ? 2.5 : 1.5, "stroke-dasharray": d === 0 ? "" : "2 9" }, ax);
        for (let v = -10; v <= 10; v += S23.divV) E("line", { x1: X(0), y1: Y(v), x2: X(6), y2: Y(v), class: "k-dim", "stroke-width": v === 0 ? 2.5 : 1.5, "stroke-dasharray": v === 0 ? "" : "2 9" }, ax);
        lab(ax, X(0), Y(10) - 14, "*u*_{C} (V)", "rl-l s-c", "start", 26);
        lab(ax, X(0) - 12, Y(0) + 7, "0", "t-sous s-c", "end", 22);
        lab(ax, X(6) + 12, Y(0) + 8, "*t* (ms)", "rl-l s-c", "start", 26);
      }
      const f = (d) => S23.U0 * Math.cos((2 * Math.PI * d * S23.divT) / S23.T0);
      this.b1.setAttribute("d", courbe(f, 0, 6, X, Y, 240)); this.b1.style.strokeDashoffset = 1000 * (1 - clamp(p.curve, 0, 1));
      this.bT.set(X(0), X(S23.nT), Y(-10) + 40, `*T*_{0} = ${fr(S23.T0 * MS, 1)} ms`); show(this.bT.g, p.rep);
      const dc = S23.tc / S23.divT;
      setL(this.bCl, X(dc), Y(10), X(dc), Y(-10)); setC(this.bCd, X(dc), Y(f(dc)));
      setFx(this.bCt, `*u*_{C} = ${fr(S23.ucLu, 1)} V (calculée)`); setT(this.bCt, X(dc) - 18, Y(f(dc)) - 8); show(this.bC, p.tc);
      const lignes = [`*E*_{t} = ${sciRF(S23.Et)} J`, `*E*_{e} = ${sciRF(S23.Ee)} J`, `*E*_{m} = ${sciRF(S23.Em)} J`];
      this.bEt.forEach((t, j) => { setFx(t, lignes[j]); setT(t, 130, 600 + 36 * j); }); show(this.bE, p.en);
      show(this.bCoin, 1);
      a = p.tit || "Sujet 2023, session normale"; b = p.sub || "figure 4 : la tension *u*_{C}(*t*)";
    } else if (jeu === "bac25") {
      const DXd = XW / 10, X = (div) => XA + DXd * div, Yc = 330, Y = (v) => Yc - (v * 17);
      const om = (2 * Math.PI) / S25.T, lam = S25.lam, tdiv = S25.div;
      const f = (d) => { const t = d * tdiv; return S25.U0 * Math.exp(-lam * t) * (Math.cos(om * t) + (lam / om) * Math.sin(om * t)); };
      if (this._kd !== "d") {
        this._kd = "d";
        const ax = this.dAx; ax.textContent = "";
        for (let d = 0; d <= 10; d++) E("line", { x1: X(d), y1: Y(10), x2: X(d), y2: Y(-10), class: "k-dim", "stroke-width": d === 0 ? 2.5 : 1.5, "stroke-dasharray": d === 0 ? "" : "2 9" }, ax);
        [-8, -4, 0, 4, 8].forEach((v) => E("line", { x1: X(0), y1: Y(v), x2: X(10), y2: Y(v), class: "k-dim", "stroke-width": v === 0 ? 2.5 : 1.5, "stroke-dasharray": v === 0 ? "" : "2 9" }, ax));
        [4, 0, -4].forEach((v) => lab(ax, X(0) - 12, Y(v) + 7, fr(v, 0), "t-sous s-c", "end", 22));
        lab(ax, X(10), Y(10) - 22, "*u*_{C} (V)", "rl-l s-c", "end", 26);
        lab(ax, X(10) + 14, Y(0) + 8, "*t*", "rl-l s-c", "start", 26);
      }
      this.d1.setAttribute("d", courbe(f, 0, 10, X, Y, 360)); this.d1.style.strokeDashoffset = 0;
      this.dEt.set(X(0), X(1), Y(-10) + 40, `${sciRF(S25.div, 0)} s`); show(this.dEt.g, p.etal);
      this.dT.set(X(0), X(S25.nT), Y(-10) + 40, "*T*"); show(this.dT.g, p.rep);
      const pts = [[0, S25.U0], [S25.nT, S25.uA]];
      this.dLp.forEach((q, j) => { const [dx, uy] = pts[j]; setL(q.h, X(0), Y(uy), X(dx), Y(uy)); setC(q.d, X(dx), Y(uy)); setFx(q.t, `${fr(uy, 0)} V`); setT(q.t, X(dx) + 16, Y(uy) - 14); });
      setL(this.dLv, X(S25.nT), Y(S25.uA), X(S25.nT), Y(0)); setT(this.dLa, X(S25.nT), Y(0) + 34);
      show(this.dL, p.lect);
      a = p.tit || "Sujet 2025, session normale"; b = p.sub || "figure 3 : la tension *u*_{C}(*t*)";
    }
    this.ti.set(a, b);
  },
});
}
