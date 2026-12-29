/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le circuit RLC série : le régime sinusoïdal forcé », deuxième partie : `courbe` (copie adaptée de
 * `courbe` de la leçon sur les oscillations libres et de `voies` de la leçon sur le dipôle RL : des courbes à lecture
 * graphique, un fantôme, un écran à divisions). Quatre jeux. Les fréquences sont en Hz (en kHz au bac), les
 * intensités en mA. Toute courbe est CALCULÉE par `rlc-force-outils.js` ; la formule générale de Z n'est jamais écrite.
 *
 * `courbe`, paramètres communs : jeu, tit, sub (le titre et le sous-titre de l'étape).
 *   jeu 'ecran'      l'écran à deux voies, 10 × 8 divisions, 1 ms/div : Y₁ = u(t) (1 V/div), Y₂ = u_R = R·i (0,2 V/div)
 *        N Rt        la fréquence du GBF (Hz) et R + r (Ω) ; perT, dec : 0 → 1, les doubles flèches T et τ, en divisions
 *   jeu 'resonance'  la figure-clé : I(N) du circuit, de 0 à 300 Hz et de 0 à 120 mA
 *        np          le nombre de points posés (parmi PTS_TOUS, les trois connus d'abord) ; c1 c2 : 0 → 1, la courbe de
 *                    R + r = 20 Ω et celle de 50 Ω ; em1 em2 : leur opacité ; pk2 : le seul sommet de la courbe de 50 Ω
 *        ghL         0 → 1 : la courbe fantôme de L = 0,40 H ; nrm : 0 → 1, les courbes rapportées à leur hauteur (I/I₀)
 *        sm          0 → 1 : le repère N₀ au sommet ; bp, bq : 0 → 1, la droite I₀/√2, N₁, N₂ et ΔN (20 Ω, 50 Ω)
 *        q, qr       0 → 1 : « Q = » de la courbe de 20 Ω, de celle de 50 Ω ; lecN : les lectures de N₁ et N₂ (50 Ω)
 *        pw          0 → 1 : P₀ au sommet, P à N₁ et N₂ (20 Ω)
 *        vo          0 → 1 : l'encart des deux voies u(t), i(t) au curseur (Nm, Rm) ; mk : le point du curseur ; lc : les lectures
 *   jeu 'puissance'  u(t), i(t) puis p(t) = u·i à 125 Hz : p : 0 → 1, la courbe de p ; moy : la moyenne
 *   jeu 'bac26'      le document I(N) de l'exemple du bac (0 à 20 kHz) : c1 (50 Ω), c2 (25 Ω), mk, bp, b2a, b2b
 * Couleurs : des classes seulement. Le trait d'accent est réservé à ce que la leçon cherche (le fantôme, le point lu, i).
 */
import {
  U_EFF, U_MAX, L_H, C_F, R_OHM, RT, RT2, L_FANT, N0, N_AXE, I_AXE, I0, I0_2, I_DEMI, I_DEMI_2, BP1, BP2, DN1, DN2, Q1, Q2_,
  N1_2L, N2_2L, PTS_TOUS, NPTS_CONNUS, ECRAN, BAC, P0, P_N1, I50, I125,
  Ieff, phiS, tauH, uPerm, iPerm, pInst, Pmoy, bande, fr,
} from "./rlc-force-outils";

export function scenesB(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab, courbe } = O;

const line = (parent, cls, w, extra = {}) => E("line", { class: cls, "stroke-width": w, "stroke-linecap": "round", ...extra }, parent);
const setL = (l, x1, y1, x2, y2) => { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); };
const setC = (c, x, y) => { c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1)); };
const setT = (t, x, y) => { t.setAttribute("x", x.toFixed(1)); t.setAttribute("y", y.toFixed(1)); };
const lerp = (a, b, t) => a + (b - a) * t;
/** une double flèche horizontale, avec son étiquette au-dessus */
function dbl(parent, cls = "k-ink", sz = 26) {
  const g = E("g", {}, parent);
  const l = line(g, cls, 3.5), k1 = line(g, cls, 3.5), k2 = line(g, cls, 3.5);   // une cote : un trait et deux repères aux extrémités
  const t = lab(g, 0, 0, "", "rl-l rl-halo s-ink", "middle", sz);
  return { g, l, t, set(x1, x2, y, tx, dy = -14) { setL(l, x1, y, x2, y); setL(k1, x1, y - 9, x1, y + 9); setL(k2, x2, y - 9, x2, y + 9); setT(t, (x1 + x2) / 2, y + dy); if (tx != null) setFx(t, tx); } };
}
const pointe = (parent, cls = "s-a", r = 8) => E("circle", { r, class: cls }, parent);
const dash = (parent, cls = "k-dim") => line(parent, cls, 2.5, { "stroke-dasharray": "6 7" });

/* ---------- la figure-clé : la géométrie ---------- */
const XA = 120, XW = 790, YB = 560, YH = 390;                // N = 0 en XA ; N_AXE en XA + XW ; I = 0 en YB ; I_AXE en YB − YH
const XR_ = (n) => XA + (XW * n) / N_AXE;
const YR = (mA) => YB - (YH * mA) / I_AXE;
const iMA = (N, Rt = RT, L = L_H, C = C_F) => Ieff(N, Rt, U_EFF, L, C) * 1e3;
/** le chemin d'une courbe I(N) rapportée à sa hauteur selon `nrm` (g : le facteur qui ramène le sommet à 100 mA) */
const cheminI = (Rt, g, L = L_H) => courbe((N) => iMA(N, Rt, L) * g, 3, N_AXE, XR_, YR, 330);

scene("courbe", {
  p: {
    jeu: "resonance", tit: "", sub: "",
    N: ECRAN.N, Rt: RT, perT: 0, dec: 0,
    np: 0, c1: 0, c2: 0, em1: 1, em2: 1, pk2: 0, ghL: 0, nrm: 0, sm: 0, bp: 0, bq: 0, q: 0, qr: 0, lecN: 0, pw: 0, vo: 0, mk: 0, lc: 0, Nm: N0, Rm: RT,
    pp: 0, moy: 0, b2a: 0, b2b: 0, mk2: 0, bpd: 0,
  },
  build(g) {
    this.ti = titre(g, "", "");

    /* ----- l'écran à deux voies ----- */
    const S = this.S = E("g", {}, g);
    this.sAx = E("g", {}, S);
    this.sU = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, S);
    this.sR = E("path", { class: "k-a nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, S);
    this.sT = dbl(S, "k-ink");
    this.sD = dbl(S, "k-ink");
    this.sDv = [0, 1].map(() => dash(S));
    this.sCoin = E("g", {}, S);
    /* le bouton « Rejouer l’étape » occupe le coin gauche : le cadre commence après lui */ E("rect", { x: 205, y: 606, width: 685, height: 58, class: "s-bg k-dim", "stroke-width": 2 }, this.sCoin);
    lab(this.sCoin, 222, 644, `${fr(ECRAN.ms * 1e3, 0)} ms/div`, "rl-g s-ink", "start", 30);
    lab(this.sCoin, 376, 644, `*Y*_{1} : *u*, ${fr(ECRAN.voltsU, 0)} V/div`, "rl-l s-ink", "start", 26);
    lab(this.sCoin, 574, 644, `*Y*_{2} : *u*_{R} = *R*·*i*, ${fr(ECRAN.voltsR, 1)} V/div`, "rl-l s-a", "start", 26);

    /* ----- la figure-clé : I(N) ----- */
    const R0 = this.R = E("g", {}, g);
    this.rAxM = E("g", {}, R0); this.rAxN = E("g", {}, R0); this.rAx = E("g", {}, R0);
    this.rGh = E("path", { class: "k-a nofill", "stroke-width": 3.5, "stroke-dasharray": "10 9", "stroke-linejoin": "round" }, R0);
    this.rGhT = lab(R0, 0, 0, `*L* = ${fr(L_FANT, 2)} H`, "rl-l rl-halo s-ink", "middle", 26);
    this.rC2 = E("path", { class: "k-a nofill", "stroke-width": 4.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, R0);
    this.rC1 = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, R0);
    this.rP = PTS_TOUS.map((n, j) => ({ d: pointe(R0, "s-ink", 8), t: j < NPTS_CONNUS ? lab(R0, 0, 0, "", "rl-l rl-halo s-ink", "end", 26) : null }));
    this.rPk2 = E("g", {}, R0);
    this.rPk2d = pointe(this.rPk2, "s-a", 9);
    this.rPk2t = lab(this.rPk2, 0, 0, "", "rl-l rl-halo s-ink", "start", 26);
    this.rSm = E("g", {}, R0);
    this.rSmL = dash(this.rSm); this.rSmT = lab(this.rSm, 0, 0, "*N*_{0}", "rl-l rl-halo s-ink", "start", 26);
    this.rNom1 = lab(R0, 0, 0, `${fr(RT, 0)}\u00a0Ω`, "rl-l rl-halo s-ink", "start", 26);
    this.rNom2 = lab(R0, 0, 0, `${fr(RT2, 0)}\u00a0Ω`, "rl-l rl-halo s-a", "start", 26);
    const bande_ = (parent) => { const b = E("g", {}, parent); return { g: b, h: line(b, "k-a", 3, { "stroke-dasharray": "8 7" }), v1: dash(b), v2: dash(b), d: dbl(b, "k-a"), th: lab(b, 0, 0, "", "rl-l rl-halo s-ink", "start", 26), t1: lab(b, 0, 0, "*N*_{1}", "rl-l rl-halo s-ink", "middle", 26), t2: lab(b, 0, 0, "*N*_{2}", "rl-l rl-halo s-ink", "middle", 26) }; };
    this.rB1 = bande_(R0); this.rB2 = bande_(R0);
    this.rQ1 = lab(R0, 0, 0, "", "rl-g rl-halo s-ink", "start", 32);
    this.rQ2 = lab(R0, 0, 0, "", "rl-g rl-halo s-ink", "start", 32);
    this.rLec = [0, 1].map(() => lab(R0, 905, 0, "", "rl-l s-ink", "end", 26));
    this.rPw = E("g", {}, R0);
    this.rPw0 = lab(this.rPw, 0, 0, "", "rl-l rl-halo s-ink", "start", 26);
    this.rPw1 = lab(this.rPw, 0, 0, "", "rl-l rl-halo s-ink", "end", 26);
    this.rPw2 = lab(this.rPw, 0, 0, "", "rl-l rl-halo s-ink", "start", 26);
    this.rPwd = [0, 1].map(() => pointe(this.rPw, "s-a", 8));
    this.rMk = E("g", {}, R0);
    this.rMkL = dash(this.rMk); this.rMkD = pointe(this.rMk, "s-a", 10);
    // l'encart des deux voies, en haut à droite, au curseur
    this.rVo = E("g", {}, R0);
    E("rect", { x: 650, y: 150, width: 270, height: 170, class: "s-bg k-dim", "stroke-width": 2 }, this.rVo);
    line(this.rVo, "k-dim", 2, { x1: 662, y1: 235, x2: 908, y2: 235, "stroke-dasharray": "3 8" });
    this.rVu = E("path", { class: "k-ink nofill", "stroke-width": 3.5, "stroke-linejoin": "round" }, this.rVo);
    this.rVi = E("path", { class: "k-a nofill", "stroke-width": 3.5, "stroke-linejoin": "round" }, this.rVo);
    lab(this.rVo, 662, 178, "*u*", "rl-l s-ink", "start", 26);
    lab(this.rVo, 662, 308, "*i*", "rl-l s-a", "start", 26);
    this.rLc = [0, 1, 2].map((j) => lab(R0, XA + 24, 212 + 36 * j, "", "rl-l s-ink", "start", 26));

    /* ----- u(t), i(t) et la puissance p(t) ----- */
    const P = this.P = E("g", {}, g);
    this.pAx = E("g", {}, P);
    this.pU = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, P);
    this.pI = E("path", { class: "k-a nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, P);
    this.pP = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, P);
    this.pM = E("g", {}, P);
    this.pML = line(this.pM, "k-a", 3.5, { "stroke-dasharray": "10 8" });
    this.pMT = lab(this.pM, 0, 0, "moyenne", "rl-l rl-halo s-ink", "end", 26);
    lab(P, 162, 168, "*u*(*t*), *i*(*t*)", "rl-l s-c", "start", 26);
    this.pLp = lab(P, 162, 438, "*p*(*t*) = *u*·*i*", "rl-l rl-halo s-c", "start", 26);

    /* ----- le document du bac ----- */
    const B = this.B = E("g", {}, g);
    this.bAx = E("g", {}, B);
    this.bC2 = E("path", { class: "k-a nofill", "stroke-width": 4.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, B);
    this.bC1 = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, B);
    this.bMk = E("g", {}, B);
    this.bMkL = dash(this.bMk); this.bMkD = pointe(this.bMk, "s-a", 9);
    this.bMkT = lab(this.bMk, 0, 0, "", "rl-l rl-halo s-ink", "start", 26);
    this.bBp = bande_(B);
    this.bMk2 = E("g", {}, B);
    this.bMk2L = dash(this.bMk2); this.bMk2D = pointe(this.bMk2, "s-a", 9);
    this.bMk2T = lab(this.bMk2, 0, 0, "*N*_{0}", "rl-l rl-halo s-ink", "start", 26);
    this.bB2 = E("g", {}, B);
    this.bB2a = E("g", {}, this.bB2); this.bB2b = E("g", {}, this.bB2);
    this.bB2v1 = dash(this.bB2a); this.bB2t1 = lab(this.bB2a, 0, 0, "", "rl-l rl-halo s-ink", "middle", 26);
    this.bB2v2 = dash(this.bB2b); this.bB2t2 = lab(this.bB2b, 0, 0, "", "rl-l rl-halo s-ink", "middle", 26);
    this.bB2d = dbl(this.bB2b, "k-a");
  },

  render() {
    const p = this.p, jeu = p.jeu;
    show(this.S, jeu === "ecran" ? 1 : 0); show(this.R, jeu === "resonance" ? 1 : 0); show(this.P, jeu === "puissance" ? 1 : 0); show(this.B, jeu === "bac26" ? 1 : 0);
    let a = "", b = "";
    if (jeu === "ecran") {
      /* l'écran : 10 divisions de 1 ms, 8 de 1 V ; la voie Y₂ est u_R = R·i à 0,2 V/div */
      const DX = 78, DY = 58, Yc = 362, X = (d) => 110 + DX * d, Y = (v) => Yc - v * DY;
      if (this._ks !== "s") {
        this._ks = "s";
        const ax = this.sAx; ax.textContent = "";
        for (let d = 0; d <= 10; d++) E("line", { x1: X(d), y1: Y(4), x2: X(d), y2: Y(-4), class: "k-dim", "stroke-width": d === 5 ? 2.5 : 1.5, "stroke-dasharray": d === 5 ? "" : "2 9" }, ax);
        for (let v = -4; v <= 4; v++) E("line", { x1: X(0), y1: Y(v), x2: X(10), y2: Y(v), class: "k-dim", "stroke-width": v === 0 ? 2.5 : 1.5, "stroke-dasharray": v === 0 ? "" : "2 9" }, ax);
      }
      const N = p.N, Rt = p.Rt, T = 1 / N, ms = ECRAN.ms;
      this.sU.setAttribute("d", courbe((d) => uPerm(d * ms, N) / ECRAN.voltsU, 0, 10, X, Y, 300));
      this.sR.setAttribute("d", courbe((d) => (R_OHM * iPerm(d * ms, N, Rt)) / ECRAN.voltsR, 0, 10, X, Y, 300));
      // la période : deux maxima voisins de u ; le décalage : le maximum de u_R, puis le maximum voisin de u
      const nT = T / ms, tau = tauH(N, Rt) / ms, yT = Y(-3.6), yD = Y(3.45);
      this.sT.set(X(0), X(nT), yT, `*T* = ${fr(ECRAN.nT, 0)} div`); show(this.sT.g, p.perT);
      const dMax = nT - tau;
      this.sD.set(X(dMax), X(nT), yD, `*τ* = ${fr(ECRAN.nTau, 1)} div`, -14); show(this.sD.g, p.dec);
      setL(this.sDv[0], X(dMax), yD, X(dMax), Y(R_OHM * Ieff(N, Rt) * Math.SQRT2 / ECRAN.voltsR)); setL(this.sDv[1], X(nT), yD, X(nT), Y(U_MAX / ECRAN.voltsU));
      this.sDv.forEach((v) => show(v, p.dec));
      a = p.tit || "L’écran"; b = p.sub;
    } else if (jeu === "resonance") {
      const nrm = clamp(p.nrm, 0, 1);
      if (this._kr !== "r") {
        this._kr = "r";
        const mk = (ax, grad) => {
          ax.textContent = "";
          if (grad) {
            for (let v = 0; v <= I_AXE; v += 20) { E("line", { x1: XA - 7, x2: XA, y1: YR(v), y2: YR(v), class: "k-dim", "stroke-width": 2 }, ax); lab(ax, XA - 12, YR(v) + 7, fr(v, 0), "t-sous s-c", "end", 22); if (v > 0) E("line", { x1: XA, x2: XA + XW, y1: YR(v), y2: YR(v), class: "k-dim", "stroke-width": 1, "stroke-dasharray": "2 9" }, ax); }
            lab(ax, XA + 14, YR(I_AXE) - 22, "*I* (mA)", "rl-l s-c", "start", 26);
          } else {
            [[0, "0"], [50, "0,5"], [100, "1"]].forEach(([v, s]) => { E("line", { x1: XA - 7, x2: XA, y1: YR(v), y2: YR(v), class: "k-dim", "stroke-width": 2 }, ax); lab(ax, XA - 12, YR(v) + 7, s, "t-sous s-c", "end", 22); if (v > 0) E("line", { x1: XA, x2: XA + XW, y1: YR(v), y2: YR(v), class: "k-dim", "stroke-width": 1, "stroke-dasharray": "2 9" }, ax); });
            lab(ax, XA + 14, YR(I_AXE) - 22, "*I* / *I*_{0}", "rl-l s-c", "start", 26);
          }
        };
        mk(this.rAxM, true); mk(this.rAxN, false);
        const ax = this.rAx; ax.textContent = "";
        E("line", { x1: XA, y1: YB, x2: XA + XW + 14, y2: YB, class: "k-dim", "stroke-width": 2 }, ax);
        E("line", { x1: XA, y1: YB, x2: XA, y2: YR(I_AXE) - 14, class: "k-dim", "stroke-width": 2 }, ax);
        for (let n = 0; n <= N_AXE; n += 10) { const gros = n % 50 === 0; E("line", { x1: XR_(n), x2: XR_(n), y1: YB, y2: YB + (gros ? 8 : 4), class: "k-dim", "stroke-width": 2 }, ax); if (gros) { lab(ax, XR_(n), YB + 32, fr(n, 0), "t-sous s-c", "middle", 22); if (n > 0) E("line", { x1: XR_(n), x2: XR_(n), y1: YB, y2: YR(I_AXE), class: "k-dim", "stroke-width": 1, "stroke-dasharray": "2 9" }, ax); } }
        lab(ax, XA + XW + 14, YB + 60, "*N* (Hz)", "rl-l s-c", "end", 26);
      }
      // la mise à l'échelle : l'axe en mA disparaît avant que les courbes bougent, l'axe I/I₀ n'apparaît qu'à la fin (jamais deux axes, jamais une courbe sur le mauvais axe)
      const fM = clamp(1 - 6 * nrm, 0, 1), fN = clamp((nrm - 0.8) * 5, 0, 1);
      show(this.rAxM, fM); show(this.rAxN, fN);
      const g1 = 1, g2 = lerp(1, (I0 * 1e3) / (I0_2 * 1e3), nrm);
      this.rC1.setAttribute("d", cheminI(RT, g1)); this.rC1.style.strokeDashoffset = 1000 * (1 - clamp(p.c1, 0, 1)); show(this.rC1, p.c1 > 0.001 ? p.em1 : 0);
      this.rC2.setAttribute("d", cheminI(RT2, g2)); this.rC2.style.strokeDashoffset = 1000 * (1 - clamp(p.c2, 0, 1)); show(this.rC2, p.c2 > 0.001 ? p.em2 : 0);
      this.rGh.setAttribute("d", cheminI(RT, 1, L_FANT)); show(this.rGh, p.ghL);
      setT(this.rGhT, XR_(1 / (2 * Math.PI * Math.sqrt(L_FANT * C_F))), YR(I0 * 1e3) - 18); show(this.rGhT, p.ghL);
      // les points : les trois connus (avec leur valeur), puis ceux que la révélation pose un à un
      const lectP = [`${fr(I50, 1)} mA`, `${fr(I125, 0)} mA`, `${fr(I0 * 1e3, 0)} mA`];
      this.rP.forEach((q, j) => {
        const n = PTS_TOUS[j], v = iMA(n);
        setC(q.d, XR_(n), YR(v)); show(q.d, clamp(p.np - j, 0, 1) * fM);
        if (q.t) { setFx(q.t, lectP[j]); setT(q.t, XR_(n) - 14, YR(v) - (j === 0 ? 14 : 8)); show(q.t, clamp(p.np - j, 0, 1) * fM); }
      });
      setC(this.rPk2d, XR_(N0), YR(I0_2 * 1e3 * g2)); setT(this.rPk2t, XR_(N0) + 16, YR(I0_2 * 1e3 * g2) + 8); setFx(this.rPk2t, `${fr(I0_2 * 1e3, 0)} mA`);
      show(this.rPk2, p.pk2 * fM);
      // le nom de chaque courbe, au-dessus de la courbe de 20 Ω et sous celle de 50 Ω (au-dessus d'elle une fois rapportée à sa hauteur), dans sa couleur
      const deux = p.c2 > 0.001 || p.pk2 > 0.001;
      setT(this.rNom1, XR_(205) + 12, YR(iMA(205, RT)) - 12); show(this.rNom1, deux && !(p.qr > 0.001) && p.c1 > 0.001 && (nrm < 0.1 || nrm > 0.9) ? p.em1 * clamp(p.c1, 0, 1) : 0);
      setT(this.rNom2, XR_(212) + 12, YR(iMA(212, RT2) * g2) + lerp(40, -16, nrm)); show(this.rNom2, p.c2 > 0.001 && (nrm < 0.1 || nrm > 0.9) ? p.em2 * clamp(p.c2, 0, 1) : 0);
      // le repère N₀ au sommet
      setL(this.rSmL, XR_(N0), YR(I0 * 1e3) + 4, XR_(N0), YB); setT(this.rSmT, XR_(N0) + 16, YR(I0 * 1e3) - 34); show(this.rSm, p.sm);
      // la bande passante : la droite I₀/√2, N₁, N₂ et ΔN
      const bandeDe = (B, bp, im, Rt, y0, dN, g) => {
        const yl = YR(im * 1e3 * g), x1 = XR_(bp.N1), x2 = XR_(bp.N2);
        setL(B.h, XA, yl, x2 + 12, yl);
        setL(B.v1, x1, yl, x1, YB); setL(B.v2, x2, yl, x2, YB);
        B.d.set(x1, x2, yl + 30, null); setFx(B.d.t, ""); setT(B.t1, x1, YB + 62); setT(B.t2, x2, YB + 62);
        setT(B.th, x2 + 20, yl - 14); setFx(B.th, `*ΔN* = ${fr(dN, 0)} Hz`);
      };
      bandeDe(this.rB1, BP1, I_DEMI, RT, 0, DN1, 1); show(this.rB1.g, p.bp); show(this.rB1.th, p.bpd); show(this.rB1.d.g, p.bpd);
      bandeDe(this.rB2, BP2, I_DEMI_2, RT2, 0, DN2, g2); show(this.rB2.g, p.bq); show(this.rB2.th, 0); show(this.rB2.d.g, 0);
      // les deux Q
      setT(this.rQ1, XR_(N0) + 30, YR(I0 * 1e3) + 24); setFx(this.rQ1, `*Q* = ${fr(Q1, 1)}`); show(this.rQ1, p.q);
      setT(this.rQ2, XR_(N0) + 30, YR(I0_2 * 1e3 * g2) - 8); setFx(this.rQ2, `*Q* = ${fr(Q2_, 1)}`); show(this.rQ2, p.qr);
      // les lectures de N₁ et N₂ de la courbe de 50 Ω
      setFx(this.rLec[0], `*N*_{1} = ${fr(N1_2L, 0)} Hz`); setT(this.rLec[0], 905, 330);
      setFx(this.rLec[1], `*N*_{2} = ${fr(N2_2L, 0)} Hz`); setT(this.rLec[1], 905, 366);
      this.rLec.forEach((l) => show(l, p.lecN));
      // la puissance : P₀ au sommet, P à N₁ et N₂ (RT : 20 Ω)
      setT(this.rPw0, XR_(N0) + 30, YR(I0 * 1e3) + 24); setFx(this.rPw0, `*P*_{0} = ${fr(P0, 2)} W`);
      setT(this.rPw1, XR_(BP1.N1) - 14, YR(I_DEMI * 1e3) - 12); setFx(this.rPw1, `${fr(P_N1, 2)} W`);
      setT(this.rPw2, XR_(BP1.N2) + 14, YR(I_DEMI * 1e3) - 12); setFx(this.rPw2, `${fr(P_N1, 2)} W`);
      setC(this.rPwd[0], XR_(BP1.N1), YR(I_DEMI * 1e3)); setC(this.rPwd[1], XR_(BP1.N2), YR(I_DEMI * 1e3));
      show(this.rPw, p.pw);
      // le curseur et l'encart des deux voies
      const Nm = p.Nm, Rm = p.Rm, im = iMA(Nm, Rm), gm = Rm === RT2 ? g2 : 1;
      setC(this.rMkD, XR_(Nm), YR(im * gm)); setL(this.rMkL, XR_(Nm), YR(im * gm), XR_(Nm), YB); show(this.rMk, p.mk);
      const n2 = 2, T = 1 / Nm, X = (t) => 676 + (220 * t) / (n2 * T), AMP = 44, imax = Ieff(N0, RT) * Math.SQRT2;
      this.rVu.setAttribute("d", courbe((t) => 235 - (AMP * uPerm(t, Nm)) / U_MAX, 0, n2 * T, X, (y) => y, 160));
      this.rVi.setAttribute("d", courbe((t) => 235 - (AMP * iPerm(t, Nm, Rm)) / imax, 0, n2 * T, X, (y) => y, 160));
      show(this.rVo, p.vo);
      const tau = tauH(Nm, Rm), phi = 2 * Math.PI * Nm * tau, ap = (x, d) => (x < 0.5 * 10 ** -d ? fr(0, 0) : fr(x, d));
      setFx(this.rLc[0], `*N* = ${fr(Nm, 0)} Hz`); setFx(this.rLc[1], `*τ* = ${ap(tau * 1e3, 2)} ms · |*φ*| = ${ap(phi, 2)} rad`); setFx(this.rLc[2], `*I* = ${fr(im, 0)} mA`);
      this.rLc.forEach((l) => show(l, p.lc));
      a = p.tit || "La courbe de résonance"; b = p.sub;
    } else if (jeu === "puissance") {
      const N = p.N, tmax = 2 / N, X = (ms) => 150 + (750 * ms) / (tmax * 1e3), Yu = (v) => 235 - (62 * v) / U_MAX, Im = Ieff(N, RT) * Math.SQRT2;
      const Yi = (v) => 235 - (50 * v) / Im, pmax = U_EFF * Ieff(N, RT) * (1 + Math.cos(phiS(N, RT))), Yp = (w) => 545 - (100 * w) / pmax;
      if (this._kp !== N) {
        this._kp = N;
        const ax = this.pAx; ax.textContent = "";
        E("line", { x1: 150, y1: 620, x2: 910, y2: 620, class: "k-dim", "stroke-width": 2 }, ax);
        E("line", { x1: 150, y1: 168, x2: 150, y2: 620, class: "k-dim", "stroke-width": 2 }, ax);
        E("line", { x1: 150, y1: 235, x2: 900, y2: 235, class: "k-dim", "stroke-width": 2, "stroke-dasharray": "3 8" }, ax);
        E("line", { x1: 150, y1: Yp(0), x2: 900, y2: Yp(0), class: "k-dim", "stroke-width": 2, "stroke-dasharray": "3 8" }, ax);
        lab(ax, 138, Yp(0) + 7, "0", "t-sous s-c", "end", 22);
        for (let v = 0; v <= tmax * 1e3 + 1e-6; v += 2) { E("line", { x1: X(v), x2: X(v), y1: 620, y2: 627, class: "k-dim", "stroke-width": 2 }, ax); lab(ax, X(v), 650, fr(v, 0), "t-sous s-c", "middle", 22); }
        lab(ax, 910, 684, "*t* (ms)", "rl-l s-c", "end", 22);
      }
      this.pU.setAttribute("d", courbe((ms) => uPerm(ms * 1e-3, N), 0, tmax * 1e3, X, Yu, 300));
      this.pI.setAttribute("d", courbe((ms) => iPerm(ms * 1e-3, N, RT), 0, tmax * 1e3, X, Yi, 300));
      this.pP.setAttribute("d", courbe((ms) => pInst(ms * 1e-3, N, RT), 0, tmax * 1e3, X, Yp, 300)); this.pP.style.strokeDashoffset = 1000 * (1 - clamp(p.pp, 0, 1));
      show(this.pP, p.pp > 0.001 ? 1 : 0); show(this.pLp, p.pp);
      setL(this.pML, 150, Yp(Pmoy(N, RT)), 900, Yp(Pmoy(N, RT))); setT(this.pMT, 138, Yp(Pmoy(N, RT)) + 8); show(this.pM, p.moy);
      a = p.tit || "La puissance reçue"; b = p.sub;
    } else if (jeu === "bac26") {
      const NK = 20e3, X = (n) => XA + (XW * n) / NK, IM = 220, Y = (mA) => YB - (YH * mA) / IM;
      if (this._kb !== "b") {
        this._kb = "b";
        const ax = this.bAx; ax.textContent = "";
        E("line", { x1: XA, y1: YB, x2: XA + XW + 14, y2: YB, class: "k-dim", "stroke-width": 2 }, ax);
        E("line", { x1: XA, y1: YB, x2: XA, y2: Y(IM) - 10, class: "k-dim", "stroke-width": 2 }, ax);
        for (let n = 0; n <= NK; n += 1e3) { const gros = n % 2e3 === 0; E("line", { x1: X(n), x2: X(n), y1: YB, y2: YB + (gros ? 8 : 4), class: "k-dim", "stroke-width": 2 }, ax); if (gros) { lab(ax, X(n), YB + 32, fr(n / 1e3, 0), "t-sous s-c", "middle", 22); if (n > 0) E("line", { x1: X(n), x2: X(n), y1: YB, y2: Y(IM), class: "k-dim", "stroke-width": 1, "stroke-dasharray": "2 9" }, ax); } }
        for (let v = 50; v <= 200; v += 50) { E("line", { x1: XA - 7, x2: XA, y1: Y(v), y2: Y(v), class: "k-dim", "stroke-width": 2 }, ax); lab(ax, XA - 12, Y(v) + 7, fr(v, 0), "t-sous s-c", "end", 22); E("line", { x1: XA, x2: XA + XW, y1: Y(v), y2: Y(v), class: "k-dim", "stroke-width": 1, "stroke-dasharray": "2 9" }, ax); }
        lab(ax, XA + XW + 14, YB + 60, "*N* (kHz)", "rl-l s-c", "end", 26);
        lab(ax, XA + 14, Y(IM) - 12, "*I* (mA)", "rl-l s-c", "start", 26);
      }
      const iB = (n, Rt) => Ieff(n, Rt, BAC.U, BAC.L, BAC.C) * 1e3;
      this.bC1.setAttribute("d", courbe((n) => iB(n, BAC.Rt), 80, NK, X, Y, 360)); this.bC1.style.strokeDashoffset = 1000 * (1 - clamp(p.c1, 0, 1));
      this.bC2.setAttribute("d", courbe((n) => iB(n, BAC.Rt2), 80, NK, X, Y, 360)); this.bC2.style.strokeDashoffset = 1000 * (1 - clamp(p.c2, 0, 1)); show(this.bC2, p.c2 > 0.001 ? 1 : 0);
      // le sommet lu : N₀ et I₀ de la courbe de 50 Ω
      setC(this.bMkD, X(BAC.N0), Y(BAC.I0 * 1e3)); setL(this.bMkL, X(BAC.N0), Y(BAC.I0 * 1e3), X(BAC.N0), YB);
      setT(this.bMkT, X(BAC.N0) + 18, Y(BAC.I0 * 1e3) - 14); setFx(this.bMkT, `*I*_{0} = ${fr(BAC.I0 * 1e3, 0)} mA`); show(this.bMk, p.mk);
      // la droite I₀/√2, N₁, N₂ et ΔN lus de la courbe de 50 Ω
      const B = this.bBp, yl = Y(BAC.Idemi * 1e3), x1 = X(BAC.b.N1), x2 = X(BAC.b.N2);
      setL(B.h, XA, yl, x2 + 12, yl); setL(B.v1, x1, yl, x1, YB); setL(B.v2, x2, yl, x2, YB);
      B.d.set(x1, x2, yl + 30, null); setFx(B.d.t, ""); setT(B.t1, x1, YB + 62); setT(B.t2, x2, YB + 62);
      setFx(B.t1, `${fr(BAC.N1lu, 1)}`); setFx(B.t2, `${fr(BAC.N2lu, 1)}`); setT(B.th, x2 + 20, yl - 14); setFx(B.th, `*ΔN* = ${fr(BAC.dNlu, 1)} kHz`);
      show(B.g, 1); [B.v1, B.v2, B.t1, B.t2, B.th, B.d.g].forEach((e) => show(e, p.bpd)); show(B.h, p.bp);
      // le second exemple : N₁ donné, puis N₂ et ΔN
      const y2 = Y(BAC.I02 * 1e3 / Math.SQRT2), z1 = X(BAC.b2.N1), z2 = X(BAC.b2.N2);
      setL(this.bB2v1, z1, y2, z1, YB); setT(this.bB2t1, z1, YB + 62); setFx(this.bB2t1, `*N*_{1}`);
      setL(this.bB2v2, z2, y2, z2, YB); setT(this.bB2t2, z2, YB + 62); setFx(this.bB2t2, `*N*_{2}`);
      this.bB2d.set(z1, z2, y2 + 34, "*ΔN*"); show(this.bB2a, p.b2a); show(this.bB2b, p.b2b);
      setC(this.bMk2D, X(BAC.N0), Y(BAC.I02 * 1e3)); setL(this.bMk2L, X(BAC.N0), Y(BAC.I02 * 1e3), X(BAC.N0), YB); setT(this.bMk2T, X(BAC.N0) + 18, Y(BAC.I02 * 1e3) - 14); show(this.bMk2, p.mk2);
      a = p.tit || "Le document"; b = p.sub;
    }
    this.ti.set(a, b);
  },
});
}
