/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le circuit RLC série : oscillations libres », quatrième partie : `couple`, le circuit et les courbes
 * u_C(t) et i(t) montrés ensemble, liés par le même instant t (copie adaptée de `couple` de la leçon sur le dipôle
 * RL : en haut le circuit, dessous deux courbes, un seul instant `t`). Ici le condensateur ajoute ses charges
 * (leur nombre suit |q|, celles de RC) aux lignes de champ de la bobine (leur nombre suit |i|, celles de RL), et
 * des barres d'énergie E_e, E_m, E_t paraissent dans la zone des lectures (le dessin de `barres` de la leçon sur
 * les transformations non totales).
 *
 * Une seule grandeur pilote tout : l'instant `t` (en s). Le circuit (charges, lignes de champ, flèche du sens réel
 * de i), le repère vertical commun aux deux courbes, les deux points, les lectures et les barres en sont des
 * fonctions : rien n'est posé à l'œil. Les valeurs viennent de `rlc-libre-outils.js`.
 *
 * Exactitude physique : u_C est continue, i aussi (la courbe part de 0) ; la flèche de i en pointillé est celle de
 * la convention (vers la droite, i = C du_C/dt) ; la flèche rouge est le SENS RÉEL : elle est opposée tant que
 * i < 0. Les charges sont qualitatives (leur nombre suit |q|, jamais leur valeur).
 *
 * Paramètres :
 *   t      l'instant, en s (0 à XMAX) : le repère vertical, les charges, les lignes de champ, les lectures, les barres
 *   K      0 → 2 : le levier de K (1 charge, 2 décharge) ; le générateur s'estompe quand K passe en (2)
 *   uc     0 → 1 : la courbe de u_C ; l'axe de u_C est toujours là (il porte la graduation en volts)
 *   ic     0 → 1 : tout ce qui dit i (la flèche, la courbe, son axe, le point) ; ig : sa graduation et sa lecture
 *   suit   1 : les courbes ne se tracent que jusqu'au curseur ; 0 : elles se tracent en entier
 *   tg     0 → 1 : l'axe des temps gradué en ms (et la lecture de t) ; à 0, l'axe est nu
 *   umin   la borne basse de l'axe de u_C (0, −6, puis −12) ; la borne haute est max(6, −umin)
 *   gh     0 → 1 : la courbe fantôme, U₀ × 2 ; zr : les repères des passages par zéro de u_C
 *   ch     0 → 1 : les charges des armatures ; lig : les lignes de champ de la bobine
 *   bar    0 → 1 : les barres E_e et E_m ; bt : la barre E_t ; ann : « u_C = 0 », « |i| maximal », « d i/d t = 0 »
 *   leg    0 → 1 : la forme de u_C(t) en légende ; amo : R + r en Ω (0 : le cas idéal)
 *   tit, sub   le titre et le sous-titre de l'étape
 * Couleurs : des classes seulement. Le rouge n'est donné qu'à i (la flèche, la courbe, le point, la lecture).
 */
import { U0, C_F, L_H, T0, IM, ET, XMAX, loi, fr } from "./rlc-libre-outils";

export function scenesD(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab, courbe } = O;

/* ---------- la géométrie : tout est calculé ici ---------- */
const X0 = 150, X1 = 900;
const UT = 360, UB = 510;                                   // le graphique de u_C : le haut et le bas
const IT = 560, IB = 650;                                   // le graphique de i
const XL = 110, XR = 600, TOP = 150, YT = 174, YB = 308;    // la boucle : rails, fil du générateur, fil du haut, fil du bas
const GY = (TOP + YB) / 2, GR = 28;                         // le générateur
const PV = { x: 380, y: YT }, LEV = 86, DY = YT - TOP, DX = Math.sqrt(LEV * LEV - DY * DY), ANG = Math.atan2(DY, DX);
const C1 = { x: PV.x - DX, y: TOP }, C2 = { x: PV.x - DX, y: YT + DY }, X2 = 150;
const CA = 450, CB = 470, CH = 54;                          // le condensateur
const BY0 = 192, BT = 5, BP = 20, BY1 = BY0 + BT * BP;      // la bobine : haut, spires, pas, bas
const NLIG = 4, NCH = 3;                                    // les lignes de champ, les charges par armature, au plus
const XRO = 660;                                            // les lectures
const RY = [150, 186, 222, 258, 294];                       // leurs lignes
const BARY = [262, 294, 326], BX = 740, BW = 140, BMAX = 200e-6;   // les barres : lignes, début, longueur pleine (200 µJ)

const line = (parent, x1, y1, x2, y2, cls = "k-ink", w = 3.5, extra = {}) => E("line", { x1, y1, x2, y2, class: cls, "stroke-width": w, "stroke-linecap": "round", ...extra }, parent);
const poly = (parent, pts, cls = "k-ink", w = 3.5) => E("path", { d: pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" "), class: cls + " nofill", "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" }, parent);
function helice(parent, cx, y0, turns, pitch, rx, ry, wf = 4, wb = 2.2) {
  const n = Math.round(turns * 28), pts = [];
  for (let k = 0; k <= n; k++) { const th = Math.PI / 2 + (2 * Math.PI * turns * k) / n; pts.push([cx + rx * Math.cos(th), y0 + pitch * turns * k / n + ry * (Math.sin(th) - 1), Math.sin(th)]); }
  let df = "", db = "";
  for (let k = 1; k <= n; k++) {
    const a = pts[k - 1], b = pts[k], seg = `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
    if (a[2] + b[2] >= 0) df += seg; else db += seg;
  }
  E("path", { d: db, class: "k-dim nofill", "stroke-width": wb, "stroke-linecap": "round" }, parent);
  E("path", { d: df, class: "k-ink nofill", "stroke-width": wf, "stroke-linecap": "round" }, parent);
}
const setL = (l, x1, y1, x2, y2) => { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); };
const setC = (c, x, y) => { c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1)); };
const setY = (t, y) => t.setAttribute("y", y.toFixed(1));
const setX = (t, x) => t.setAttribute("x", x.toFixed(1));
const UTICKS = [-12, -9, -6, -3, 0, 3, 6, 9, 12];

scene("couple", {
  p: { t: 0, K: 2, uc: 1, ic: 0, ig: 0, suit: 1, tg: 0, umin: -6, gh: 0, zr: 0, ch: 1, lig: 0, bar: 0, bv: 1, bt: 0, ann: 0, leg: 0, amo: 0, tit: "", sub: "" },
  build(g) {
    this.ti = titre(g, "", "");

    /* ----- les deux courbes, sur le même axe des temps ----- */
    const Gc = E("g", {}, g);
    line(Gc, X0, IB, X1 + 10, IB, "k-dim", 2);                                // l'axe des temps, toujours là
    this.tkG = E("g", {}, Gc);                                                // ses graduations : seulement quand `tg`
    this.tkL = [];
    for (let s = 0; s <= XMAX * 1e3 + 1e-6; s += 2) {
      const gg = E("g", {}, this.tkG);
      line(gg, X0 + ((X1 - X0) * s * 1e-3) / XMAX, IB, X0 + ((X1 - X0) * s * 1e-3) / XMAX, IB + 7, "k-dim", 2);
      lab(gg, X0 + ((X1 - X0) * s * 1e-3) / XMAX, IB + 30, fr(s, 0), "t-sous s-c", "middle", 22);
    }
    this.tT = lab(Gc, 996, IB + 60, "*t*", "rl-l s-c", "end", 22);
    // le graphique de u_C : l'axe et la graduation sont toujours là, la courbe vient avec `uc`
    this.uG = E("g", {}, Gc);
    line(this.uG, X0, UT - 12, X0, UB, "k-dim", 2);
    this.uZero = line(this.uG, X0, 0, X1, 0, "k-dim", 2, { "stroke-dasharray": "3 8" });
    this.uK = UTICKS.map((v) => ({ v, l: line(this.uG, X0 - 7, 0, X0, 0, "k-dim", 2), t: lab(this.uG, X0 - 12, 0, fr(v, 0), "t-sous s-c", "end", 22) }));
    this.uLab = lab(this.uG, X0 + 14, UT - 30, "*u*_{C} (V)", "rl-l rl-halo s-c", "start", 26);
    this.zrG = E("g", {}, this.uG);
    this.zr = [1, 3, 5, 7].map(() => line(this.zrG, 0, UT - 6, 0, IB, "k-dim", 2, { "stroke-dasharray": "5 7" }));
    this.uGhC = E("g", {}, this.uG);
    this.uGh = E("path", { class: "k-a nofill", "stroke-width": 3.5, "stroke-dasharray": "12 8", "stroke-linejoin": "round" }, this.uGhC);
    this.ghT = lab(this.uGhC, 0, 0, "", "rl-l rl-halo s-ink", "middle", 26);
    this.ghT6 = lab(this.uGhC, 0, 0, "", "rl-l rl-halo s-ink", "middle", 26);
    this.ucG = E("g", {}, this.uG);
    this.uLv = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, this.ucG);
    this.uD = E("circle", { r: 8.5, class: "s-ink" }, this.uG);
    this.legT = lab(this.uG, X1, UT - 12, "", "rl-l rl-halo s-ink", "end", 26);
    // le graphique de i
    this.iG = E("g", {}, Gc);
    line(this.iG, X0, IT - 12, X0, IB, "k-dim", 2);
    this.iZero = line(this.iG, X0, 0, X1 + 10, 0, "k-dim", 2);
    this.iK = [-1, 0, 1].map(() => lab(this.iG, X0 - 12, 0, "", "t-sous s-c", "end", 22));
    this.iLab = lab(this.iG, X0 + 14, IT - 24, "*i*", "rl-l rl-halo s-c", "start", 26);
    this.iLv = E("path", { class: "k-a nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, this.iG);
    this.iD = E("circle", { r: 8.5, class: "s-a" }, this.iG);
    // le repère vertical commun
    this.cr = line(Gc, 0, UT - 6, 0, IB, "k-ink", 2, { "stroke-dasharray": "4 5" });
    // les annotations de `quart`
    this.anG = E("g", {}, g);
    this.an1 = lab(this.anG, 0, 0, "*u*_{C} = 0", "rl-l rl-halo s-ink", "start", 26);
    this.an2 = lab(this.anG, 0, 0, "|*i*| maximal", "rl-l rl-halo s-a", "start", 26);
    this.an3 = lab(this.anG, XRO, RY[3], "*u*_{L} = −*u*_{C} = 0", "rl-l s-ink", "start", 26);
    this.an4 = lab(this.anG, XRO, RY[4], "d*i*/d*t* = 0", "rl-l s-ink", "start", 26);

    /* ----- le circuit ----- */
    const L = E("g", {}, g);
    this.gen = E("g", {}, L);                                                 // le générateur : il s'estompe quand K passe en (2)
    this.wE = poly(this.gen, [[XL, GY - GR], [XL, TOP], [C1.x, TOP]]);
    poly(this.gen, [[XL, GY + GR], [XL, YB]]);
    E("circle", { cx: XL, cy: GY, r: GR, class: "s-bg k-ink", "stroke-width": 3.5 }, this.gen);
    line(this.gen, XL - 52, GY + 29, XL - 52, GY - 27, "k-ink", 4, { "marker-end": "url(#rlarw)" });
    lab(this.gen, XL - 52, GY - 40, "*E*", "rl-g s-ink", "middle", 36);
    poly(L, [[XL, YB], [XR, YB]]);
    this.w2 = E("g", {}, L);                                                  // la borne (2) et son fil, plus nets quand K y est
    poly(this.w2, [[C2.x, C2.y], [X2, C2.y], [X2, YB]]);
    E("circle", { cx: X2, cy: YB, r: 5.5, class: "s-ink" }, this.w2);
    poly(L, [[PV.x, YT], [CA, YT]]);
    E("circle", { cx: C1.x, cy: C1.y, r: 7, class: "s-bg k-ink", "stroke-width": 3 }, L);
    lab(L, C1.x, C1.y - 22, "(1)", "rl-l s-ink", "middle", 26);
    E("circle", { cx: C2.x, cy: C2.y, r: 7, class: "s-bg k-ink", "stroke-width": 3 }, L);
    lab(L, C2.x + 24, C2.y + 38, "(2)", "rl-l s-ink", "middle", 26);
    this.lev = line(L, PV.x, PV.y, C1.x, C1.y, "k-ink", 5);
    E("circle", { cx: PV.x, cy: PV.y, r: 7, class: "s-ink" }, L);
    lab(L, PV.x + 4, PV.y - 30, "K", "rl-l s-ink", "start", 26);
    // le condensateur et ses charges
    line(L, CA, YT - CH / 2, CA, YT + CH / 2, "k-ink", 4.5);
    line(L, CB, YT - CH / 2, CB, YT + CH / 2, "k-ink", 4.5);
    lab(L, (CA + CB) / 2, YT + 66, "*C*", "rl-l s-ink", "middle", 26);
    this.chA = Array.from({ length: NCH }, (_, j) => lab(L, CA - 15, YT + (j - 1) * 17 + 8, "+", "rl-l s-ink", "middle", 24));
    this.chB = Array.from({ length: NCH }, (_, j) => lab(L, CB + 15, YT + (j - 1) * 17 + 8, "−", "rl-l s-ink", "middle", 24));
    poly(L, [[CB, YT], [XR, YT], [XR, BY0]]);
    poly(L, [[XR, BY1], [XR, YB]]);
    // la bobine : les lignes de champ (sous le fil), l'hélice
    this.champ = Array.from({ length: NLIG }, (_, j) => { const x = XR + (j - (NLIG - 1) / 2) * 9; return line(L, x, BY0 + 2, x, BY1 - 5, "k-ink", 2.4); });
    helice(L, XR, BY0, BT, BP, 26, 7);
    lab(L, XR - 40, (BY0 + BY1) / 2 + 9, "(*L*)", "rl-l s-ink", "end", 26);
    // la flèche i : la convention (vers la droite, pointillée) et le sens réel (rouge, trait ∝ |i|)
    this.ai = E("g", {}, L);
    line(this.ai, 505, YT - 24, 570, YT - 24, "k-dim", 3, { "marker-end": "url(#rlarw)" });
    lab(this.ai, 538, YT - 38, "*i*", "rl-l s-ink", "middle", 26);
    this.aiR = line(this.ai, 570, YT + 20, 505, YT + 20, "k-a", 6, { "marker-end": "url(#rlarwA)" });

    /* ----- les lectures et les barres d'énergie ----- */
    this.rt = lab(g, XRO, RY[0], "", "rl-l s-ink", "start", 26);
    this.ru = lab(g, XRO, RY[1], "", "rl-l s-ink", "start", 26);
    this.ri = lab(g, XRO, RY[2], "", "rl-l s-a", "start", 26);
    this.bG = E("g", {}, g);
    const noms = ["*E*_{e}", "*E*_{m}", "*E*_{t}"];
    this.br = BARY.map((y, j) => {
      const gg = E("g", {}, this.bG);
      lab(gg, XRO, y + 8, noms[j], "rl-l s-ink", "start", 26);
      E("rect", { x: BX, y: y - 11, width: BW, height: 22, class: "nofill k-dim", "stroke-width": 2 }, gg);
      const r = E("rect", { x: BX, y: y - 11, height: 22, class: j === 1 ? "s-a" : "s-ink" }, gg);
      const v = lab(gg, 892, y + 8, "", "rl-l s-ink", "start", 26);
      return { g: gg, r, v };
    });
  },

  render() {
    const p = this.p;
    const Rt = p.amo, lw = loi(Rt, L_H, C_F, U0);
    const t = clamp(p.t, 0, XMAX), uc = clamp(p.uc, 0, 1), ic = clamp(p.ic, 0, 1), tg = clamp(p.tg, 0, 1), gh = clamp(p.gh, 0, 1);
    const X = (s) => X0 + ((X1 - X0) * s) / XMAX;
    const umin = Math.min(0, p.umin), umax = Math.max(6, -umin);
    const Yu = (v) => UB - ((UB - UT) * (v - umin)) / (umax - umin);
    const ih = IM * 1e3 * 1.15, Yi = (v) => IB - ((IB - IT) * (v + ih)) / (2 * ih);
    const uF = lw.u, iF = (s) => lw.i(s) * 1e3;
    this.ti.set(p.tit || "Le circuit et les courbes, au même instant", p.sub);

    /* l'axe des temps, l'axe de u_C et sa graduation */
    show(this.tkG, tg); setFx(this.tT, tg > 0.5 ? "*t* (ms)" : "*t*");
    // sans graduation, « t » se pose au bout de l’axe ; avec, « t (ms) » passe sous les nombres, qu’il ne doit pas toucher
    const tard = tg > 0.5; this.tT.setAttribute("text-anchor", tard ? "end" : "start"); setX(this.tT, tard ? 996 : X1 + 24); setY(this.tT, tard ? IB + 60 : IB + 9);
    setL(this.uZero, X0, Yu(0), X1, Yu(0));
    this.uK.forEach((k) => {
      const ok = k.v >= umin - 0.4 && k.v <= umax + 0.4 && (umax <= 6.5 || k.v % 6 === 0) ? 1 : 0;
      setL(k.l, X0 - 7, Yu(k.v), X0, Yu(k.v)); setY(k.t, Yu(k.v) + 7); show(k.l, ok); show(k.t, ok);
    });
    // les passages par zéro (repères communs) : u_C = 0 en T₀/4, 3T₀/4…
    this.zr.forEach((z, j) => { const s = (T0 * (2 * j + 1)) / 4; setL(z, X(s), UT - 6, X(s), IB); });
    show(this.zrG, p.zr);
    // la courbe fantôme U₀ × 2 : on ne l'affiche que si elle tient dans l'axe
    const fg = loi(Rt, L_H, C_F, 2 * U0).u;
    this.uGh.setAttribute("d", courbe(fg, 0, XMAX, X, Yu, 240));
    setX(this.ghT, X(T0)); setY(this.ghT, Yu(2 * U0) - 14); setFx(this.ghT, `${fr(2 * U0, 0)} V`);
    setX(this.ghT6, X(T0)); setY(this.ghT6, Yu(U0) + 32); setFx(this.ghT6, `${fr(U0, 0)} V`);
    show(this.uGhC, gh);
    setFx(this.legT, `*u*_{C}(*t*) = ${fr(U0, 1)} cos(2π*t*/*T*_{0})`); show(this.legT, p.leg);

    /* les courbes : jusqu'au curseur (`suit`), ou en entier */
    const fin = p.suit > 0.5 ? t : XMAX, n = Math.max(2, Math.round((240 * fin) / XMAX));
    this.uLv.setAttribute("d", courbe(uF, 0, fin, X, Yu, n));
    this.iLv.setAttribute("d", courbe(iF, 0, fin, X, Yi, n));
    show(this.ucG, uc); show(this.iG, ic);
    const x = X(t);
    setL(this.cr, x, UT - 6, x, ic > 0.05 ? IB : UB);
    setC(this.uD, x, Yu(uF(t))); setC(this.iD, x, Yi(iF(t)));
    // l'axe de i : sa graduation seulement avec `ig`
    setL(this.iZero, X0, Yi(0), X1 + 10, Yi(0));
    const im = IM * 1e3;
    this.iK.forEach((l, j) => { const v = (j - 1) * im; setFx(l, fr(v, 0)); setY(l, Yi(v) + 7); show(l, clamp(p.ig, 0, 1)); });
    setFx(this.iLab, p.ig > 0.5 ? "*i* (mA)" : "*i*");

    /* le circuit : les charges suivent u_C (donc q), les lignes de champ suivent |i|, la flèche rouge suit i */
    const q = uF(t) / U0, fq = Math.abs(q), fi = Math.abs(iF(t)) / im;
    const lev = clamp(p.K - 1, 0, 1), k = clamp(p.K, 0, 2);
    const a = k <= 1 ? -ANG * k : -ANG + 2 * ANG * (k - 1);
    setL(this.lev, PV.x, PV.y, PV.x - LEV * Math.cos(a), PV.y + LEV * Math.sin(a));
    show(this.gen, 1 - 0.7 * lev); show(this.w2, 0.35 + 0.65 * lev);
    this.chA.forEach((c, j) => { setFx(c, q >= 0 ? "+" : "−"); show(c, clamp(fq * NCH - j, 0, 1) * p.ch); });
    this.chB.forEach((c, j) => { setFx(c, q >= 0 ? "−" : "+"); show(c, clamp(fq * NCH - j, 0, 1) * p.ch); });
    this.champ.forEach((c, j) => show(c, clamp(fi * NLIG - j, 0, 1) * (p.lig > 0 ? 1 : 0)));
    const sens = iF(t) <= 0 ? -1 : 1;
    setL(this.aiR, sens < 0 ? 570 : 505, YT + 20, sens < 0 ? 505 : 570, YT + 20);
    this.aiR.setAttribute("stroke-width", (1.5 + 4.5 * fi).toFixed(2));
    show(this.ai, ic); show(this.aiR, clamp(fi / 0.05, 0, 1));
    // quart : les annotations, au bout du mouvement
    setX(this.an1, x + 18); setY(this.an1, Yu(uF(t)) - 18); setX(this.an2, x + 18); setY(this.an2, Yi(0) - 10);
    show(this.anG, p.ann * ic);

    /* les lectures : t seulement si l'axe est gradué, u_C, et i seulement avec sa graduation */
    setFx(this.rt, `*t* = ${fr(t * 1e3, 1)} ms`); show(this.rt, tg);
    setFx(this.ru, `*u*_{C} = ${fr(uF(t), 1)} V`); show(this.ru, 1);
    setFx(this.ri, `*i* = ${fr(iF(t), 0)} mA`); show(this.ri, clamp(p.ig, 0, 1) * ic);
    /* les barres d'énergie : E_e = ½ C u_C², E_m = ½ L i², E_t = leur somme */
    const ee = 0.5 * C_F * uF(t) ** 2, em = 0.5 * L_H * (iF(t) * 1e-3) ** 2, et = ee + em;
    [ee, em, et].forEach((v, j) => {
      const b = this.br[j];
      b.r.setAttribute("width", (BW * clamp(v / BMAX, 0, 1)).toFixed(1));
      setFx(b.v, `${fr(v * 1e6, 0)} µJ`); show(b.v, p.bv);
      show(b.g, j < 2 ? p.bar : p.bt);
    });
    show(this.bG, 1);
  },
});
}
