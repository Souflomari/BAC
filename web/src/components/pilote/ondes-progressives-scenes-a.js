/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les ondes mécaniques progressives », première partie : la scène `corde`, d'un type nouveau (décision du
 * 2026-12-10, plan §10 point 1), à cinq jeux. Géométrie et gestes repris de web/src/lib/scene2d/corde.ts (copiés dans
 * `ondes-progressives-outils.js`, jamais importés).
 *
 * Paramètres communs : jeu, tit, sub (le titre et le sous-titre de l'étape). Repère de dessin 1000 × 650.
 *   jeu 'corde'   la corde de 4,0 m, la main S, une règle graduée tous les 0,40 m ; dessous, des photos ou un film
 *        t        l'instant de la corde (la course) ; t0 : l'instant où la main secoue ; geste : bosse, rampe, bosse2
 *        rub      les rubans : [{ x, l, c? }] (c : une cote écrite sous la corde, « 200 cm »)
 *        trace    0 → 1 : la trace verticale de chaque ruban ; perle : 0/1 une perle au bout de la corde
 *        regle    0/1 : la règle (masquée à `tau`) ; photo : les instants figés, en bandes sous la corde
 *        front    0/1 : la cote du front de la corde ; pente : 0 → 1 la montée du geste, en accent
 *        film     l'abscisse du point filmé (0 : aucun) ; ys : 0, 'grand' (le film y_S(t) sous la corde) ou 'coin' ;
 *                 ysp : 0/1 le film y_S se trace avec le temps t (il n'est pas donné d'avance)
 *        ym       0/1 : y_M(t), en accent ; dec : 0 → 1 la double flèche de τ ; chrono : 0/1 l'instant où chaque ruban démarre
 *        fant     0/1 : la bosse de référence en fantôme ; fl : 0/1 les deux flèches de vitesse
 *        dcote    0/1 la cote entre deux fronts ; vlab : 0/1 « v = … » ; sens : 0/1 la flèche de propagation
 *        pt       0/1 le point lu sur le film de M (jeu `sens`) ; lect : le texte de lecture
 *   jeu 'ressort' un ressort (ou, avec air:1, des couches d'air devant un haut-parleur) : pousse 0 → 1 la perturbation
 *        avance ; marq 0/1 la spire peinte ; dir 0/1 les deux directions
 *   jeu 'cloche'  un réveil sous une cloche : air 1 → 0 ; marteau 0 → 1 : le marteau frappe
 *   jeu 'lac'     deux barques : eclair 0 → 1 ; onde 0 → 1 les fronts du son, dans l'eau et dans l'air
 *   jeu 'sonde'   un sondeur : ts 0 → 1 la salve descend et remonte ; aller, retour 0 → 1 les flèches
 * Couleurs : des classes seulement. L'accent est réservé à ce que l'étape cherche.
 */
import {
  fr, V, LONG, EXAG, RALENTI, yCorde, debut, front, ys, ymaxJusque, FILM, V_AIR, V_EAU, H, SENS, T_MONTEE, V_RUBAN,
} from "./ondes-progressives-outils";
const SENS_X0 = SENS.arriere, SENS_X1 = SENS.front, SENS_T = SENS.t;

export const DEF = {
  jeu: "corde", tit: "", sub: "", t: 0, t0: 0, geste: "bosse", rub: [], trace: 0, perle: 0, regle: 1, photo: [], front: 0, pente: 0,
  film: 0, ys: 0, ysp: 0, ym: 0, dec: 0, chrono: 0, fant: 0, ft: 0, rel: 0, fl: 0, dcote: 0, vlab: 0, sens: 0, pt: 0, lect: "",
  ral: 1, pousse: 0, marq: 1, dir: 0, air: 0, marteau: 0, eclair: 0, onde: 0, ts: 0, aller: 0, retour: 0,
};

export function scenesA(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab, line, setL, setT, pathD, dbl } = O;

/* ---------- la géométrie : tout est calculé ici ---------- */
const XS = 110, PXM = 190, YT = 290;                       // la main, pixels par mètre, la corde au repos
const KY = PXM * EXAG;                                     // pixels par mètre d'élongation : l'exagération ×20
const X = (m) => XS + m * PXM;
const YR = YT + 56, YCOTE = YR + 62;                       // la règle, la cote du front
const YP = 540, KP = KY / 2, YPC = 575;                    // la bande d'une photo plus ancienne, sa cote
const XF0 = 120, PXS = 550, YF = 550, KF = 3000;           // le film : t en s, y en m
const TF = (t) => XF0 + t * PXS;
const XC0 = 650, PXC = 410, YCN = 215, KC = 2300;          // le film en coin
const TC = (t) => XC0 + t * PXC;

const mkArrow = (parent, cls = "k-ink", w = 4.5) => {
  const l = line(parent, 0, 0, 0, 0, cls, w, { "marker-end": cls === "k-a" ? "url(#oparwA)" : "url(#oparw)" });
  return l;
};
const bump = (s, W) => (s > 0 && s < W ? Math.sin((Math.PI * s) / W) ** 2 : 0);   // une perturbation lisse

scene("corde", {
  p: { ...DEF },
  build(g) {
    this.ti = titre(g, "", "");

    /* ----- la corde ----- */
    const C = (this.gC = E("g", {}, g));
    this.reg = E("g", {}, C);
    line(this.reg, XS, YR, X(LONG), YR, "k-dim", 2.5);
    for (let m = 0; m <= LONG + 1e-9; m += 0.4) {
      line(this.reg, X(m), YR, X(m), YR + 9, "k-dim", 2.5);
      lab(this.reg, X(m), YR + 34, m === 0 ? "0" : fr(m, 2), "t-sous s-c", "middle", 22);
    }
    lab(this.reg, X(LONG) + 36, YR + 34, "m", "t-sous s-c", "start", 22);
    this.ghost = E("path", { class: "k-dim nofill", "stroke-width": 4, "stroke-dasharray": "10 8", "stroke-linejoin": "round" }, C);
    this.cp = E("path", { class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, C);
    this.pente = E("path", { class: "k-a nofill", "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, C);   // au-dessus de la corde : la montée se voit en accent
    this.main = E("circle", { r: 13, class: "s-ink" }, C);
    this.mainL = lab(C, XS - 30, YT, "S", "op-g s-ink", "end", 30);
    this.perle = E("circle", { r: 14, class: "s-a" }, C);
    this.rub = [0, 1, 2, 3].map(() => {
      const r = E("g", {}, C);
      return {
        g: r, tr: line(r, 0, 0, 0, 0, "k-dim", 4), sq: E("rect", { width: 20, height: 20, class: "s-ink" }, r),
        l: lab(r, 0, 0, "", "op-g s-ink", "middle", 30), ch: lab(r, 0, 0, "", "op-l s-ink", "middle", 26),
        cote: line(r, 0, 0, 0, 0, "k-ink", 3, { "marker-start": "url(#oparw)", "marker-end": "url(#oparw)" }), ct: lab(r, 0, 0, "", "op-l s-ink", "middle", 26),
      };
    });
    /* la cote du front, de la corde en haut */
    this.fc = E("g", {}, C);
    line(this.fc, 0, 0, 0, 0, "k-a", 3.5);
    this.fcL = this.fc.firstChild;
    this.fcT = lab(this.fc, 0, 0, "", "op-l s-a", "start", 26);
    /* une photo plus ancienne, en bande dessous */
    this.ph = E("g", {}, C);
    this.phBase = line(this.ph, XS, YP, X(LONG), YP, "k-dim", 2.5);
    this.phP = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, this.ph);
    this.phC = line(this.ph, 0, YPC, 0, YPC, "k-ink", 3.5);
    this.phT = lab(this.ph, 0, YPC, "", "op-l s-ink", "start", 26);
    this.phL = lab(this.ph, X(LONG) + 36, YP - 10, "", "op-s s-c", "end", 22);
    /* la cote entre deux fronts, et « v = » */
    this.dc = dbl(C, "", "k-a");
    this.vl = lab(C, 540, 458, "", "op-g s-a", "start", 32);
    /* la flèche de propagation */
    this.sa = E("g", {}, C);
    this.saL = mkArrow(this.sa);
    this.saT = lab(this.sa, 0, 0, "sens de propagation", "op-l s-ink", "start", 26);
    /* les deux flèches de vitesse */
    this.fl = E("g", {}, C);
    this.flV = mkArrow(this.fl, "k-a");
    this.flH = mkArrow(this.fl, "k-a");
    this.flVt = lab(this.fl, 0, 0, "", "op-l s-a", "start", 26);
    this.flHt = lab(this.fl, 0, 0, "", "op-l s-a", "start", 26);
    /* la lecture */
    this.lect = lab(C, 900, 150, "", "op-l s-ink", "end", 26);
    this.note = lab(C, 40, 646, "", "op-s s-c", "start", 22);
    this.rel = lab(C, 900, 425, "*y*_{M}(*t*) = *y*_{S}(*t* − *τ*)", "op-g s-a", "end", 30);
    /* le film d'un point, en grand */
    const F = (this.F = E("g", {}, C));
    line(F, XF0, YF, TF(1.4) + 10, YF, "k-dim", 2.5); line(F, XF0, YF, XF0, YF - H * KF - 30, "k-dim", 2.5);
    for (let k = 0; k <= 14; k++) {
      const t = k / 10;
      line(F, TF(t), YF, TF(t), YF + (k % 2 ? 6 : 10), "k-dim", 2.5);
      if (k % 2 === 0) lab(F, TF(t), YF + 34, k === 0 ? "0" : fr(t, 1), "t-sous s-c", "middle", 22);
    }
    lab(F, TF(1.4) + 24, YF + 8, "*t* (s)", "op-l s-c", "start", 26);
    lab(F, XF0 + 12, YF - H * KF - 40, "*y* (cm)", "op-l s-c", "start", 26);
    line(F, XF0 - 8, YF - H * KF, XF0, YF - H * KF, "k-dim", 2.5);
    lab(F, XF0 - 14, YF - H * KF + 8, fr(H * 100, 0), "t-sous s-c", "end", 22);
    this.fYs = E("path", { class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, F);
    this.fYm = E("path", { class: "k-a nofill", "stroke-width": 6, "stroke-linejoin": "round" }, F);
    this.fYsL = lab(F, 0, 0, "*y*_{S}", "op-g s-ink", "middle", 30);
    this.fYmL = lab(F, 0, 0, "*y*_{M}", "op-g s-a", "middle", 30);
    this.dec = E("g", {}, F);
    this.decG1 = line(this.dec, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "8 36 8" });   // 52 de long : un trait court sous l’axe, un blanc sur les nombres (jusqu’à 44), un trait vers la flèche
    this.decG2 = line(this.dec, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "8 36 8" });
    this.decD = dbl(this.dec, "", "k-a", "droite");
    /* le film en coin */
    const K = (this.K = E("g", {}, C));
    line(K, XC0, YCN, TC(0.6) + 6, YCN, "k-dim", 2.5); line(K, XC0, YCN, XC0, YCN - H * KC - 14, "k-dim", 2.5);
    for (let k = 0; k <= 6; k++) {
      const t = k / 10;
      line(K, TC(t), YCN, TC(t), YCN + 7, "k-dim", 2.5);
      if (k % 2 === 0) lab(K, TC(t), YCN + 30, k === 0 ? "0" : fr(t, 1), "t-sous s-c", "middle", 22);
    }
    lab(K, TC(0.6) + 30, YCN + 30, "*t* (s)", "op-s s-c", "start", 22);
    this.kYs = E("path", { class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, K);
    this.kYm = E("path", { class: "k-a nofill", "stroke-width": 5, "stroke-linejoin": "round" }, K);
    this.kPt = E("circle", { r: 9, class: "s-a" }, K);
    this.kPtT = lab(K, 0, 0, "", "op-l s-a", "end", 26);
    this.kPtG = line(K, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" });
    this.kLab = lab(K, XC0 + 4, YCN - H * KC - 30, "*y*_{S}", "op-s s-ink", "start", 22);
    this.kLab2 = lab(K, 0, 0, "*y*_{M}", "op-s s-a", "middle", 22);

    /* ----- le ressort, et l'air devant un haut-parleur ----- */
    const R = (this.gR = E("g", {}, g));
    this.rN = 20; this.rDx = 36; this.rX0 = 150; this.rY = 310;
    this.rAxe = line(R, this.rX0 - 40, this.rY, this.rX0 + this.rN * this.rDx, this.rY, "k-dim", 2.5, { "stroke-dasharray": "3 9" });
    this.rSp = [];
    for (let i = 0; i < this.rN; i++) this.rSp.push(line(R, 0, 0, 0, 0, "k-ink", 4.5));
    this.rPeint = E("g", {}, R);
    this.rPeintL = line(this.rPeint, 0, 0, 0, 0, "k-a", 9);
    E("circle", { r: 9, class: "s-a" }, this.rPeint);
    this.rPist = E("rect", { width: 34, height: 110, class: "s-ink" }, R);
    this.rAir = E("g", {}, R);
    this.rDots = [];
    for (let i = 0; i < this.rN; i++) for (let j = 0; j < 5; j++) this.rDots.push({ i, j, c: E("circle", { r: 6.5, class: "s-ink" }, this.rAir) });
    this.rHP = E("g", {}, R);
    E("rect", { x: 40, y: 262, width: 60, height: 96, class: "s-dim" }, this.rHP);
    E("path", { d: "M100 280 L140 238 L140 382 L100 340 Z", class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, this.rHP);
    this.rMem = line(this.rHP, 140, 238, 140, 382, "k-ink", 9);
    this.rDir = E("g", {}, R);
    this.rDirP = dbl(this.rDir, "direction de la perturbation", "k-a");
    this.rDirQ = mkArrow(this.rDir, "k-a");
    this.rDirQt = lab(this.rDir, 0, 0, "direction de propagation", "op-l s-a", "middle", 26);

    /* ----- le réveil sous la cloche ----- */
    const K2 = (this.gK = E("g", {}, g));
    E("path", { d: "M300 470 V262 Q300 190 500 190 Q700 190 700 262 V470", class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, K2);
    line(K2, 250, 474, 750, 474, "k-ink", 9);
    line(K2, 700, 446, 800, 446, "k-dim", 6);
    E("rect", { x: 800, y: 412, width: 84, height: 62, class: "s-dim" }, K2);
    lab(K2, 842, 506, "pompe", "op-s s-c", "middle", 22);
    this.kDots = [];
    for (let k = 0; k < 40; k++) {
      const a = ((k * 137.5) % 360) * (Math.PI / 180), r = 40 + ((k * 61) % 100);
      const cx = 500 + Math.cos(a) * r * 1.25, cy = 330 + Math.sin(a) * r * 0.62;
      if (cx > 436 && cx < 564 && cy > 306 && cy < 474) continue;   // pas d’air sur le réveil (cadran, cloches, marteau)
      this.kDots.push(E("circle", { cx: cx.toFixed(1), cy: cy.toFixed(1), r: 4.5, class: "s-dim" }, K2));
    }
    E("circle", { cx: 500, cy: 420, r: 46, class: "nofill k-ink", "stroke-width": 5 }, K2);
    line(K2, 500, 420, 500, 392, "k-ink", 4); line(K2, 500, 420, 520, 426, "k-ink", 4);
    this.kB1 = E("circle", { cx: 470, cy: 365, r: 14, class: "s-ink" }, K2); this.kB2 = E("circle", { cx: 530, cy: 365, r: 14, class: "s-ink" }, K2);
    this.kHam = line(K2, 500, 326, 500, 366, "k-ink", 6);
    this.kArcs = [];
    [[-1, 0], [1, 0]].forEach(([s]) => [230, 280, 330].forEach((r) => {
      const a0 = -0.55, a1 = 0.55;
      const pts = []; for (let k = 0; k <= 12; k++) { const a = a0 + ((a1 - a0) * k) / 12; pts.push([500 + s * Math.cos(a) * r, 330 + Math.sin(a) * r]); }
      this.kArcs.push(E("path", { d: pathD(pts), class: "k-a nofill", "stroke-linecap": "round" }, K2));
    }));
    lab(K2, 500, 585, "réveil sous une cloche de verre", "op-s s-c", "middle", 22);

    /* ----- le lac ----- */
    const L = (this.gL = E("g", {}, g));
    this.lX1 = 170; this.lX2 = 830; this.lWY = 380;
    E("rect", { x: 40, y: this.lWY, width: 920, height: 220, class: "f-b" }, L);
    line(L, 40, this.lWY, 960, this.lWY, "k-ink", 4);
    [this.lX1, this.lX2].forEach((x) => E("path", { d: `M${x - 70} ${this.lWY - 10} L${x + 70} ${this.lWY - 10} L${x + 48} ${this.lWY + 16} L${x - 48} ${this.lWY + 16} Z`, class: "s-bg k-ink", "stroke-width": 4 }, L));
    line(L, this.lX1, this.lWY + 16, this.lX1, 480, "k-ink", 3);
    E("path", { d: `M${this.lX1 - 20} 500 L${this.lX1 + 20} 500 L${this.lX1 + 14} 470 L${this.lX1 - 14} 470 Z`, class: "s-ink" }, L);
    lab(L, this.lX1, 592, "cloche sous l’eau", "op-s s-c", "middle", 22);
    E("rect", { x: this.lX1 - 18, y: this.lWY - 38, width: 36, height: 24, class: "s-dim" }, L);
    const star = []; for (let k = 0; k < 16; k++) { const a = (k * Math.PI) / 8, rr = k % 2 ? 16 : 36; star.push([this.lX1 + Math.cos(a) * rr, this.lWY - 100 + Math.sin(a) * rr]); }
    this.lFl = E("path", { d: pathD(star) + "Z", class: "s-a" }, L);
    E("circle", { cx: this.lX2, cy: this.lWY - 54, r: 12, class: "s-ink" }, L); line(L, this.lX2, this.lWY - 42, this.lX2, this.lWY - 12, "k-ink", 5);
    line(L, this.lX2 + 6, this.lWY + 16, this.lX2 + 6, 470, "k-ink", 3);
    E("path", { d: `M${this.lX2 - 14} 500 L${this.lX2 + 26} 500 L${this.lX2 + 14} 470 L${this.lX2 - 2} 470 Z`, class: "s-ink" }, L);
    lab(L, this.lX2, 592, "cornet plongé dans l’eau", "op-s s-c", "middle", 22);
    this.lEau = line(L, 0, 0, 0, 0, "k-a", 6);
    this.lEauT = lab(L, 0, 0, "son dans l’eau", "op-l s-a", "middle", 26);
    this.lAir = line(L, 0, 0, 0, 0, "k-ink", 4, { "stroke-dasharray": "12 9" });
    this.lAirT = lab(L, 0, 0, "son dans l’air (pour comparer)", "op-l s-ink", "start", 26);

    /* ----- le sondeur ----- */
    const Sd = (this.gS = E("g", {}, g));
    this.sY0 = 210; this.sY1 = 500; this.sX = 500;
    E("path", { d: "M160 190 L840 190 L790 232 L210 232 Z", class: "s-bg k-ink", "stroke-width": 4 }, Sd);
    line(Sd, 40, 200, 160, 200, "k-ink", 4); line(Sd, 840, 200, 960, 200, "k-ink", 4);
    E("rect", { x: this.sX - 26, y: 232, width: 52, height: 22, class: "s-ink" }, Sd);
    lab(Sd, this.sX, 222, "sonde", "op-s s-c", "middle", 22);
    line(Sd, 40, 520, 960, 520, "k-ink", 5);
    for (let x = 60; x < 960; x += 40) line(Sd, x, 520, x - 24, 548, "k-dim", 2.5);
    lab(Sd, 130, 590, "fond", "op-s s-c", "middle", 22);
    this.sSal = E("path", { class: "k-a nofill", "stroke-width": 7, "stroke-linecap": "round" }, Sd);
    this.sAller = mkArrow(Sd, "k-ink"); this.sAllerT = lab(Sd, 0, 0, "aller", "op-l s-ink", "end", 26);
    this.sRetour = mkArrow(Sd, "k-ink"); this.sRetourT = lab(Sd, 0, 0, "retour", "op-l s-ink", "start", 26);
  },
  render() {
    const p = this.p, jeu = p.jeu;
    this.ti.set(p.tit, p.sub);
    show(this.gC, jeu === "corde" ? 1 : 0); show(this.gR, jeu === "ressort" ? 1 : 0);
    show(this.gK, jeu === "cloche" ? 1 : 0); show(this.gL, jeu === "lac" ? 1 : 0); show(this.gS, jeu === "sonde" ? 1 : 0);
    if (jeu === "corde") this.renderCorde(p);
    else if (jeu === "ressort") this.renderRessort(p);
    else if (jeu === "cloche") this.renderCloche(p);
    else if (jeu === "lac") this.renderLac(p);
    else if (jeu === "sonde") this.renderSonde(p);
  },

  /* ---------- le jeu `corde` ---------- */
  renderCorde(p) {
    const yAt = (x) => YT - yCorde(x, p.t, p.geste, p.t0) * KY;
    const pts = []; for (let k = 0; k <= 200; k++) { const x = (LONG * k) / 200; pts.push([X(x), yAt(x)]); }
    this.cp.setAttribute("d", pathD(pts));
    const yS = yAt(0);
    this.main.setAttribute("cx", XS); this.main.setAttribute("cy", yS.toFixed(1)); setT(this.mainL, XS - 28, yS + 10);
    show(this.reg, p.regle ? 1 : 0);
    /* le fantôme : la petite bosse de référence */
    if (p.fant) { const q = []; for (let k = 0; k <= 200; k++) { const x = (LONG * k) / 200; q.push([X(x), YT - yCorde(x, p.ft, "bosse", p.t0) * KY]); } this.ghost.setAttribute("d", pathD(q)); }
    show(this.ghost, p.fant ? 1 : 0);
    /* la montée du geste, en accent : de l'arrière de la montée jusqu'au front */
    if (p.pente) {
      const xf = front(p.t, p.t0), x0 = Math.max(0, xf - V * 0.1), q = []; for (let k = 0; k <= 30; k++) { const x = x0 + ((xf - x0) * k) / 30; q.push([X(x), yAt(x)]); }
      this.pente.setAttribute("d", pathD(q));
    }
    show(this.pente, p.pente ? 1 : 0);
    /* la perle au bout de la corde */
    this.perle.setAttribute("cx", X(LONG)); this.perle.setAttribute("cy", (yAt(LONG) - 16).toFixed(1)); show(this.perle, p.perle ? 1 : 0);
    /* les rubans */
    this.rub.forEach((r, i) => {
      const d = p.rub[i];
      show(r.g, d ? 1 : 0);
      if (!d) return;
      const x = X(d.x), y = yAt(d.x), ym = ymaxJusque(d.x, p.t, p.geste, p.t0) * KY;
      r.sq.setAttribute("x", (x - 10).toFixed(1)); r.sq.setAttribute("y", (y - 10).toFixed(1));
      setL(r.tr, x, YT, x, YT - ym); show(r.tr, p.trace ? 1 : 0);
      setT(r.l, x, (p.trace ? Math.min(y, YT - ym) : y) - 24); setFx(r.l, d.l || "");   // avec la trace, l’étiquette reste au-dessus de son sommet : la trace ne la traverse jamais
      const st = p.t >= debut(d.x, p.t0) - 1e-9;
      show(r.ch, p.chrono && st ? 1 : 0); setT(r.ch, x, YT + 32); setFx(r.ch, `${d.l} : ${fr(debut(d.x, p.t0), 2)} s`);
      if (d.c && !p.regle) { setL(r.cote, XS, YT + 40, x, YT + 40); setT(r.ct, (XS + x) / 2, YT + 76); setFx(r.ct, d.c); show(r.cote, 1); show(r.ct, 1); } else { show(r.cote, 0); show(r.ct, 0); }
    });
    /* le front et sa cote */
    const f = Math.min(LONG, front(p.fant ? p.ft : p.t, p.t0));
    if (p.front && f > 0) { setL(this.fcL, XS, YCOTE, X(f), YCOTE); setT(this.fcT, X(f) + 14, YCOTE + 9); setFx(this.fcT, `${fr(f, 2)} m`); }
    /* la cote de la petite bosse de référence (fantôme) : en encre pointillée, comme elle ; sinon, en accent */
    this.fcL.setAttribute("class", p.fant ? "k-ink" : "k-a"); this.fcT.setAttribute("class", "op-l " + (p.fant ? "s-ink" : "s-a"));
    if (p.fant) this.fcL.setAttribute("stroke-dasharray", "10 8"); else this.fcL.removeAttribute("stroke-dasharray");
    show(this.fc, p.front && f > 0 ? 1 : 0);
    /* une photo plus ancienne */
    const t2 = p.photo[0];
    if (t2 != null) {
      const q = []; for (let k = 0; k <= 200; k++) { const x = (LONG * k) / 200; q.push([X(x), YP - yCorde(x, t2, p.geste, p.t0) * KP]); }
      this.phP.setAttribute("d", pathD(q));
      const f2 = Math.min(LONG, front(t2, p.t0));
      setL(this.phC, XS, YPC, X(f2), YPC); setT(this.phT, X(f2) + 14, YPC + 9); setFx(this.phT, `${fr(f2, 2)} m`);
      setFx(this.phL, `*t* = ${fr(t2, 2)} s`);
    }
    show(this.ph, t2 != null ? 1 : 0);
    /* la cote entre les deux fronts */
    if (p.dcote && t2 != null) { const f1 = front(t2, p.t0); this.dc.set(X(f1), X(f), 446, `${fr(f - f1, 2)} m`); }
    show(this.dc.g, p.dcote ? 1 : 0);
    setFx(this.vl, `*v* = ${fr(V, 1)} m·s^{−1}`); show(this.vl, p.vlab ? 1 : 0);
    /* la flèche de propagation */
    setL(this.saL, X(SENS_X0), 410, X(SENS_X1), 410); setT(this.saT, X(SENS_X1) + 14, 419); show(this.sa, p.sens ? 1 : 0);
    /* les deux flèches de vitesse */
    if (p.fl) {
      const d = p.rub[0], x = X(d ? d.x : 1.2), y = yAt(d ? d.x : 1.2);
      setL(this.flV, x, y - 22, x, y - 76); setT(this.flVt, x - 56, y - 50); this.flVt.setAttribute("text-anchor", "end"); setFx(this.flVt, `ruban : ${fr(V_RUBAN, 2)} m·s^{−1}`);
      const xh = X(front(p.t, p.t0)) + 26;
      setL(this.flH, xh, YT - 36, xh + 120, YT - 36); setT(this.flHt, xh, YT - 54); setFx(this.flHt, `bosse : ${fr(V, 1)} m·s^{−1}`);
    }
    show(this.fl, p.fl ? 1 : 0);
    setFx(this.note, `échelle verticale dilatée ${EXAG} fois${p.ral > 0.5 ? ` · temps ralenti ${RALENTI} fois` : ""}`);   // le ralenti n’est annoncé que si le temps passe
    setFx(this.lect, p.lect || ""); show(this.lect, p.lect ? 1 : 0);
    show(this.rel, p.rel > 0.5 ? 1 : 0);
    /* le film en grand, ou en coin */
    const grand = p.ys === "grand", coin = p.ys === "coin";
    show(this.F, grand ? 1 : 0); show(this.K, coin ? 1 : 0);
    const ysf = (t) => ys(p.geste, t - p.t0);
    if (grand) {
      const a = []; for (let k = 0; k <= 280; k++) { const t = k * 0.005; if (p.ysp && t > p.t + 1e-9) break; a.push([TF(t), YF - ysf(t) * KF]); }
      this.fYs.setAttribute("d", a.length > 1 ? pathD(a) : "");
      const top = p.t0 + 0.1; setT(this.fYsL, TF(top) + 46, YF - H * KF + 2);
      show(this.fYsL, p.ysp && p.t < top - 1e-9 ? 0 : 1);   // une étiquette n’apparaît pas avant ce qu’elle nomme
      const xm = p.film || 0;
      if (p.ym && xm) {
        const b = []; for (let k = 0; k <= 280; k++) { const t = k * 0.005; if (t > p.t + 1e-9) break; b.push([TF(t), YF - yCorde(xm, t, p.geste, p.t0) * KF]); }
        this.fYm.setAttribute("d", b.length > 1 ? pathD(b) : "");
        const tm = debut(xm, p.t0) + 0.1; setT(this.fYmL, TF(tm) + 46, YF - H * KF + 2);
        show(this.fYmL, p.t > tm - 1e-9 ? 1 : 0);
      }
      show(this.fYm, p.ym && xm ? 1 : 0);
      if (!(p.ym && xm)) show(this.fYmL, 0);
      /* la double flèche de τ, du début de y_S au début de y_M */
      const a0 = p.t0, a1 = debut(xm || FILM.x, p.t0), yy = YF + 52;
      setL(this.decG1, TF(a0), YF, TF(a0), yy); setL(this.decG2, TF(a1), YF, TF(a1), yy);
      this.decD.set(TF(a0), TF(a1), yy, `*τ* = ${fr(a1 - a0, 2)} s`);
      show(this.dec, p.dec > 0.5 ? 1 : 0);
    }
    if (coin) {
      const a = []; for (let k = 0; k <= 120; k++) { const t = k * 0.005; a.push([TC(t), YCN - ysf(t) * KC]); }
      this.kYs.setAttribute("d", pathD(a));
      const xm = p.film || 0;
      if (p.ym && xm) {
        const b = []; for (let k = 0; k <= 120; k++) { const t = k * 0.005; b.push([TC(t), YCN - yCorde(xm, t, p.geste, p.t0) * KC]); }
        this.kYm.setAttribute("d", pathD(b));
        const tt = SENS_T, yy = yCorde(xm, tt, p.geste, p.t0);
        this.kPt.setAttribute("cx", TC(tt).toFixed(1)); this.kPt.setAttribute("cy", (YCN - yy * KC).toFixed(1));
        this.kPtT.setAttribute("text-anchor", "start"); setT(this.kPtT, TC(0.5) + 16, YCN - yy * KC + 8); setFx(this.kPtT, `${fr(yy * 100, 1)} cm`);
        setL(this.kPtG, TC(tt), YCN - yy * KC, TC(0.5) + 10, YCN - yy * KC);
        const yTop = YCN - H * KC - 12;
        setT(this.kLab, TC(p.t0 + 0.1), yTop); this.kLab.setAttribute("text-anchor", "middle");
        setT(this.kLab2, TC(debut(xm, p.t0) + 0.1), yTop);
      }
      show(this.kYm, p.ym && xm ? 1 : 0); show(this.kPt, p.ym && p.pt && xm ? 1 : 0); show(this.kPtT, p.ym && p.pt && xm ? 1 : 0);
      show(this.kLab, 1); show(this.kLab2, p.ym && xm ? 1 : 0); show(this.kPtG, p.ym && p.pt && xm ? 1 : 0);
      if (!(p.ym && xm)) { setT(this.kLab, XC0 + 4, YCN - H * KC - 30); this.kLab.setAttribute("text-anchor", "start"); }
    }
  },

  /* ---------- le jeu `ressort` ---------- */
  renderRessort(p) {
    const N = this.rN, dx = this.rDx, x0 = this.rX0, cy = this.rY, W = 5, air = !!p.air, Dm = 30;
    const pos = p.pousse * (N + W + 2) - 1;
    const u = (i) => Dm * bump(pos - i, W);
    const xi = (i) => x0 + i * dx + u(i);
    show(this.rAxe, air ? 0 : 1); show(this.rAir, air ? 1 : 0); show(this.rHP, air ? 1 : 0);
    show(this.rPist, air ? 0 : 1);
    this.rSp.forEach((l, i) => { setL(l, xi(i), cy - 44, xi(i), cy + 44); show(l, air ? 0 : 1); });
    this.rDots.forEach((d) => { d.c.setAttribute("cx", (xi(d.i) + 40).toFixed(1));   // les points d’air commencent après la membrane (140 + 9, qui avance de 24 au plus)
      d.c.setAttribute("cy", (cy - 80 + d.j * 40).toFixed(1)); });
    const mem = Dm * bump(pos + 1, W);
    this.rMem.setAttribute("transform", `translate(${(mem * 0.8).toFixed(1)} 0)`);
    this.rPist.setAttribute("x", (x0 - 40 + mem).toFixed(1)); this.rPist.setAttribute("y", cy - 55);
    const ip = 8, xp = xi(ip);
    setL(this.rPeintL, xp, cy - 56, xp, cy + 56); this.rPeint.firstChild.setAttribute("y1", cy - 56);
    this.rPeint.lastChild.setAttribute("cx", xp.toFixed(1)); this.rPeint.lastChild.setAttribute("cy", cy - 66);
    show(this.rPeint, p.marq && !air ? 1 : 0);
    const xq = x0 + ip * dx;
    this.rDirP.set(xq - 46, xq + 46, 190, "direction de la perturbation");
    setL(this.rDirQ, 330, 440, 730, 440); setT(this.rDirQt, 530, 428);
    show(this.rDir, p.dir ? 1 : 0);
  },

  /* ---------- le jeu `cloche` ---------- */
  renderCloche(p) {
    const air = clamp(p.air, 0, 1);
    this.kDots.forEach((d, k) => show(d, k / this.kDots.length < air ? 1 : 0));
    this.kArcs.forEach((a) => { a.setAttribute("stroke-width", (1.5 + 5.5 * air).toFixed(2)); a.style.opacity = air.toFixed(2); });
    const ang = Math.sin(p.marteau * Math.PI * 16) * 0.7, hx = 500 + Math.sin(ang) * 40, hy = 326 + Math.cos(ang) * 40;
    setL(this.kHam, 500, 326, hx, hy);
  },

  /* ---------- le jeu `lac` ---------- */
  renderLac(p) {
    show(this.lFl, p.eclair);
    const d = this.lX2 - this.lX1, xw = this.lX1 + p.onde * d, xa = this.lX1 + p.onde * d * (V_AIR / V_EAU);
    setL(this.lEau, xw, this.lWY + 30, xw, 530); setT(this.lEauT, clamp(xw, 250, 750), 560);   // sous le front, centrée : ni la tige ni la cloche (x 150-190, jusqu’à y 500) ne la croisent
    setL(this.lAir, xa, 200, xa, this.lWY - 14); setT(this.lAirT, xa + 14, 232);
    show(this.lEau, p.onde > 0 ? 1 : 0); show(this.lEauT, p.onde > 0 ? 1 : 0); show(this.lAir, p.onde > 0 ? 1 : 0); show(this.lAirT, p.onde > 0 ? 1 : 0);
  },

  /* ---------- le jeu `sonde` ---------- */
  renderSonde(p) {
    const t = p.ts, y = this.sY0 + 40 + (this.sY1 - this.sY0 - 40) * (t < 0.5 ? 2 * t : 2 - 2 * t);
    const x = this.sX, sg = t < 0.5 ? 1 : -1, q = [];   // à l’aller le front est en ∪ (le milieu en avant), au retour en ∩
    for (let k = 0; k <= 10; k++) { const a = -0.7 + (1.4 * k) / 10; q.push([x + Math.sin(a) * 120, y + sg * (20 - (1 - Math.cos(a)) * 40)]); }
    this.sSal.setAttribute("d", pathD(q)); show(this.sSal, t > 0.01 && t < 0.99 ? 1 : 0);
    setL(this.sAller, 400, this.sY0 + 70, 400, this.sY1 - 10); setT(this.sAllerT, 380, 380);
    setL(this.sRetour, 600, this.sY1 - 10, 600, this.sY0 + 70); setT(this.sRetourT, 620, 380);
    show(this.sAller, p.aller); show(this.sAllerT, p.aller); show(this.sRetour, p.retour); show(this.sRetourT, p.retour);
  },
});
}
