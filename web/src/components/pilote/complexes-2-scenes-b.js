/* eslint-disable */
// @ts-nocheck
/**
 * Scène `plan` de « Nombres complexes, deuxième partie » : le plan complexe orthonormé, avec les gestes de
 * la leçon (tourner et agrandir). Copie adaptée de la scène `plan` de la première partie (complexes-scenes-b.js) :
 * mêmes axes, mêmes gabarits de points, plus des affixes non entières (corps √2, √3, √6), le geste `rot`
 * (rotation de centre, d'angle et de rapport donnés : une spirale), `homo`, `conjdemi`, des arcs d'angle, des
 * triangles, la spirale (1 + i)^k et trois vues. Aucune couleur écrite en dur : les classes de pilote.css seulement ;
 * toutes les positions et toutes les étiquettes sont CALCULÉES par complexes-2-outils.js (listes fermées).
 *
 * L'état est une fonction pure de ses paramètres : aller, retour, pause et saut donnent la même image.
 *   · discrets (clés de listes fermées, ils sautent d'une étape à l'autre) : cadre ('' ou 'bac'), z (le point
 *     principal), rc / rth / rk (le centre, l'angle et le rapport du geste), pts, opts, arcs, tri, et les textes
 *     zl, mlab, t1, t2, rl, sub ;
 *   · numériques : vue (0 : x de −5,5 à 7,5 ; 1 : x de −6 à 18), axeI, lab, zv, pv (groupes de points visibles),
 *     ov, ar (la révélation des arcs de groupe 1 et de toutes leurs étiquettes), trv, eg, eq, seg, lv, proj, rv ;
 *   · animés, UN à la fois dans une étape : u (le geste), spir (−1 : rien ; 0 à 8 : les points (1 + i)^k).
 * Garde (M9) : avant le `reveal` de `ou-va`, ni M′ ni lecture de longueur ; avant celui de `wessel`, seuls l'arc
 * π/4 de 1 + i et les arcs axe → OM et axe → OM′ sans valeur ; `arg-calc` et `vers-alg` ne dessinent leur point
 * qu'à la révélation ; `fois-a` n'a pas az ; `conj-arg` n'a ni z̄ ni −z̄ ; `retour` n'a pas e^{iπ/4}z ; `rotation`
 * n'a pas M′ ; `nature` n'a ni équerre ni marque d'égalité ; `aligne` vide la scène ; au bac 2018, B et C ne
 * paraissent qu'avec leurs étapes ; au bac 2019, H et P seulement à l'`apres` de `bac-2-b`.
 */
import { C, ci, cnum, cmul, cadd, csub, cneg, cconj, S as Ssvg, ZS, CENTRES, ANGS, RAPS, OPTS, ABC, PTS, TRI, ARCS, SPIR, MODS } from "./complexes-2-outils";

export const PLOT = { x0: 70, x1: 930, y0: 104, y1: 648 };
const VUES = [{ x0: -5.5, x1: 7.5, y0: -5, y1: 5.6 }, { x0: -6, x1: 18, y0: -9.5, y1: 3.5 }];
const VUE_BAC = { x0: -3, x1: 2, y0: -2, y1: 2 };
const CADRES = { bac: VUE_BAC, bac21: { x0: -1.4, x1: 3.2, y0: -1.6, y1: 1.6 } };
const NTX = 28, NTY = 16;

export function scenesB(ctx, O) {
const { E, clamp, show, scene, lerp, defs } = ctx;
const { fx, setFx } = O;

E("rect", { x: PLOT.x0, y: PLOT.y0 - 6, width: PLOT.x1 - PLOT.x0, height: PLOT.y1 - PLOT.y0 + 12 }, E("clipPath", { id: "c2-clip-plan" }, defs));
const pasMoins = (s) => String(s).replace("-", "−");

scene("plan", {
  p: { vue: 0, cadre: "", axeI: 1, lab: 1, z: "z0", zv: 0, zl: "", zp: "", geste: "", u: 0, rc: "O", rth: "a0", rk: "1", eq: 0, mlab: "", seg: 0, lv: 0, t1: "", t2: "", sub: "",
       pts: "", pv: 0, opts: "", ov: 0, arcs: "", ar: 0, tri: "", trv: 0, eg: 0, spir: -1, proj: 0, rl: "", rv: 0 },
  repere() {
    const v = CADRES[this.p.cadre] || null, t = clamp(this.p.vue, 0, 1), m = (k) => (v ? v[k] : lerp(VUES[0][k], VUES[1][k], t));
    const x0 = m("x0"), x1 = m("x1"), y0 = m("y0"), y1 = m("y1");
    const U = Math.min((PLOT.x1 - PLOT.x0) / (x1 - x0), (PLOT.y1 - PLOT.y0) / (y1 - y0));
    const ox = PLOT.x0 + ((PLOT.x1 - PLOT.x0) - U * (x1 - x0)) / 2, oy = PLOT.y1 - ((PLOT.y1 - PLOT.y0) - U * (y1 - y0)) / 2;
    return { x0, x1, y0, y1, U, X: (x) => ox + U * (x - x0), Y: (y) => oy - U * (y - y0) };
  },
  build(g) {
    this.h2 = fx(g, 60, 58, "", "t-sous");
    this.l1 = fx(g, 940, 56, "", "t-lab2 s-ink", "end");
    this.l2 = fx(g, 940, 90, "", "t-lab2 s-ink", "end");
    this.axX = E("line", { class: "k-dim", "stroke-width": 1.8 }, g);
    this.axY = E("line", { class: "k-dim", "stroke-width": 1.8 }, g);
    this.txs = Array.from({ length: NTX }, () => ({ l: E("line", { class: "k-dim" }, g), t: fx(g, 0, 0, "", "t-tick s-dim", "middle") }));
    this.tys = Array.from({ length: NTY }, () => ({ l: E("line", { class: "k-dim" }, g), t: fx(g, 0, 0, "", "t-tick s-dim", "end") }));
    this.nomR = fx(g, 0, 0, "axe des réels", "t-lab s-dim");
    this.nomI = fx(g, 0, 0, "axe des imaginaires", "t-lab s-dim", "middle");
    this.oT = fx(g, 0, 0, "O", "t-lab s-ink", "start");
    const cg = E("g", { "clip-path": "url(#c2-clip-plan)" }, g);
    // les projections de r cos θ et r sin θ, le rayon, le trajet du geste, les segments du centre, la droite et le triangle
    this.pjA = E("line", { class: "k-a", "stroke-width": 5, "stroke-linecap": "round" }, g);
    this.pjB = E("line", { class: "k-a", "stroke-width": 5, "stroke-linecap": "round" }, g);
    this.pjV = E("line", { class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 2 }, g);
    this.pjH = E("line", { class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 2 }, g);
    this.pjTa = fx(g, 0, 0, "*r* cos θ", "t-lab s-ink", "middle");
    this.pjTb = fx(g, 0, 0, "*r* sin θ", "t-lab s-ink", "end");
    this.tri = E("path", { class: "k-ink nofill", "stroke-width": 2.6, "stroke-linejoin": "round" }, cg);
    const mkv = E("marker", { id: "c2-arw", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "3.2", markerHeight: "3.2", orient: "auto" }, defs);
    E("path", { d: "M0 0L10 5L0 10z", class: "s-a" }, mkv);
    this.trv = [0, 1].map(() => E("line", { class: "k-a", "stroke-width": 4, "marker-end": "url(#c2-arw)" }, cg));
    this.eqT = [0, 1].map(() => E("line", { class: "k-ink", "stroke-width": 3 }, g));
    this.spL = E("path", { class: "k-dim nofill", "stroke-width": 2.4, "stroke-linejoin": "round" }, cg);
    this.path = E("path", { class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "3 7", "stroke-linecap": "round" }, cg);
    this.rad = [0, 1].map(() => E("line", { class: "k-ink", "stroke-dasharray": "7 6", "stroke-width": 2.2 }, g));
    this.radT = fx(g, 0, 0, "", "t-lab2 s-ink", "middle");
    this.ray = E("line", { class: "k-dim", "stroke-width": 1.6 }, g);          // le fin rayon de O au point d'un arc (le 1 + i de Wessel)
    this.eqr = E("path", { class: "k-ink nofill", "stroke-width": 2.6 }, g);
    this.arcs = [0, 1, 2, 3].map(() => ({ p: E("path", { class: "k-ink nofill", "stroke-width": 3, "stroke-linecap": "round" }, g), t: fx(g, 0, 0, "", "t-lab s-ink", "middle") }));
    const pt = (r, cls) => { const gg = E("g", {}, g); return { g: gg, c: E("circle", { r, class: cls }, gg), t: fx(gg, 0, 0, "", "t-lab2 s-ink", "start") }; };
    this.pz = pt(8, "s-ink");
    this.mp = pt(11, "s-a");
    this.ps = [0, 1, 2, 3, 4].map(() => pt(8, "s-ink"));
    this.sp = SPIR.map(() => pt(6, "s-ink"));
    this.tp = [0, 1, 2].map(() => pt(8, "s-ink"));
    this.cand = [0, 1, 2].map(() => { const gg = E("g", {}, g); return { g: gg, c: E("circle", { r: 12, class: "k-ink nofill", "stroke-dasharray": "4 4", "stroke-width": 2.2 }, gg), t: fx(gg, 0, 0, "", "t-lab2 s-ink", "middle") }; });
  },
  render() {
    const p = this.p, R = this.repere(), { X, Y, U, x0, x1, y0, y1 } = R, fix = (v) => v.toFixed(1);
    const set = (e, o) => { for (const k in o) e.setAttribute(k, typeof o[k] === "number" ? fix(o[k]) : o[k]); };
    const at = (e, x, y) => { e.setAttribute("x", fix(x)); e.setAttribute("y", fix(y)); };
    const line = (l, ax, ay, bx, by) => set(l, { x1: X(ax), y1: Y(ay), x2: X(bx), y2: Y(by) });
    // un point étiqueté : (x, y) dans le repère, un texte, une ancre choisie selon la place
    const axeBoites = [];
    const dot = (o, x, y, txt, op = 1, pos = "") => {
      const px = X(x), py = Y(y);
      set(o.c, { cx: px, cy: py });
      if (txt != null) {
        setFx(o.t, txt);
        let dx = 14, dy = -14, anc = "start";
        if (pos === "g" || px > PLOT.x1 - 190) { dx = -14; anc = "end"; }
        if (pos === "m") { dx = 0; anc = "middle"; dy = -18; }
        if (pos === "b") { dx = 0; anc = "middle"; dy = 38; }
        if (pos === "B") { dx = 0; anc = "middle"; dy = 62; }
        if (pos === "d") dy = 34;
        if (pos === "u") dy = -34;
        if (pos === "a") { anc = "end"; dx = cy0 - 18 - px; dy = 6; }   // à gauche de l'axe des imaginaires, à la hauteur du point
        if (pos !== "b" && y < -0.01 && pos !== "h") dy = 34;
        if (py + dy < PLOT.y0 + 18) { dy = 8; if (pos === "m") dx = 16, anc = "start"; }
        at(o.t, px + dx, py + dy); o.t.setAttribute("text-anchor", anc);
        // une étiquette posée au-dessus de l'axe des réels : sa place, pour que « axe des réels » s'en écarte
        if (txt && op > 0.3 && Math.abs(y) < 0.01 && dy < 0) { const w = String(txt).replace(/[*_]/g, "").length * 15, l = anc === "end" ? px + dx - w : anc === "middle" ? px + dx - w / 2 : px + dx; axeBoites.push([l, l + w]); }
      }
      show(o.g, op);
    };
    const cx0 = Y(0), cy0 = X(0);
    set(this.axX, { x1: X(x0), x2: X(x1), y1: cx0, y2: cx0 });
    set(this.axY, { x1: cy0, x2: cy0, y1: Y(y0), y2: Y(y1) }); show(this.axY, p.axeI);
    const pas = x1 - x0 > 16 ? 2 : 1, lo = Math.ceil(x0 / pas - 1e-9) * pas;
    this.txs.forEach((q, i) => { const v = lo + i * pas, ok = v <= x1 + 1e-9; if (ok) { set(q.l, { x1: X(v), x2: X(v), y1: cx0 - 5, y2: cx0 + 5 }); if (v) { at(q.t, X(v), cx0 + 28); setFx(q.t, pasMoins(v)); } } q.l.style.opacity = ok ? 1 : 0; q.t.style.opacity = ok && v ? 1 : 0; });
    const pasY = y1 - y0 > 9 ? 2 : 1, jlo = Math.ceil(y0 / pasY - 1e-9) * pasY;
    this.tys.forEach((q, i) => { const v = jlo + i * pasY, ok = v <= y1 + 1e-9 && v !== 0; if (ok) { set(q.l, { x1: cy0 - 5, x2: cy0 + 5, y1: Y(v), y2: Y(v) }); at(q.t, cy0 - 12, Y(v) + 6); setFx(q.t, pasMoins(v)); } q.l.style.opacity = ok ? p.axeI : 0; q.t.style.opacity = ok ? p.axeI * p.lab : 0; });
    show(this.nomR, 1 - clamp(p.vue * 2, 0, 1)); this.nomR.setAttribute("text-anchor", p.vue < 0.5 ? "end" : "start"); at(this.nomR, p.vue < 0.5 ? X(x1) - 6 : X(x0) + 6, cx0 - 12);
    // « axe des imaginaires » : au-dessus de l'axe ; à droite de l'axe quand la dernière graduation en occupe la place (cadre du bac)
    const hautY = Math.floor(y1 + 1e-9), vHaut = pasY > 1 ? Math.floor(hautY / pasY) * pasY : hautY, droite = Y(vHaut) < PLOT.y0 + 40;
    this.nomI.setAttribute("text-anchor", droite ? "start" : "middle");
    at(this.nomI, droite ? cy0 + 14 : cy0, PLOT.y0 - 6); show(this.nomI, p.axeI * p.lab);
    at(this.oT, cy0 + 10, cx0 + 26);
    setFx(this.h2, p.sub || ""); setFx(this.l1, p.t1 || ""); setFx(this.l2, p.t2 || "");

    // le point principal et le geste
    const Z = ZS[p.z] || C(0), zq = cnum(Z), g = p.geste, u = clamp(p.u, 0, 1);
    const w = cnum(CENTRES[p.rc] || CENTRES.O);
    let mx = zq.x, my = zq.y, fx_ = zq.x, fy_ = zq.y, trace = "";
    const th = ANGS[p.rth] || 0, kk = RAPS[p.rk] || 1;
    const vx = zq.x - w.x, vy = zq.y - w.y, r0 = Math.hypot(vx, vy), a0 = Math.atan2(vy, vx);
    let pos = () => [zq.x, zq.y];
    if (g === "rot") pos = (t) => { const rr = r0 * Math.pow(Math.abs(kk), t), a = a0 + t * th; return [w.x + rr * Math.cos(a), w.y + rr * Math.sin(a)]; };
    else if (g === "homo") pos = (t) => { const f = 1 + t * (kk - 1); return [w.x + vx * f, w.y + vy * f]; };
    else if (g === "conjdemi") pos = (t) => {
      if (t <= 0.5) { const s = t * 2; return [zq.x, zq.y * (1 - 2 * s)]; }
      const s = (t - 0.5) * 2, a = Math.atan2(-zq.y, zq.x) + Math.PI * s, rr = Math.hypot(zq.x, zq.y); return [rr * Math.cos(a), rr * Math.sin(a)];
    };
    const geste = g === "rot" || g === "homo" || g === "conjdemi";
    if (geste) {
      [mx, my] = pos(u); [fx_, fy_] = pos(1);
      const n = 60; for (let k = 0; k <= n; k++) { const [a, b] = pos((u * k) / n); trace += (k ? "L" : "M") + fix(X(a)) + " " + fix(Y(b)); }
    }
    set(this.path, { d: geste && u > 0.001 ? trace : "" }); show(this.path, geste && u > 0.001 ? 1 : 0);
    const fini = geste ? clamp((u - 0.9) * 10, 0, 1) : 1;
    const zlab = p.zl === "-" ? "" : p.zl || Ssvg(Z);
    dot(this.pz, zq.x, zq.y, zlab, p.zv, p.zp);
    const mlabs = String(p.mlab || "").split("|"), ml = g === "conjdemi" ? (u >= 0.999 ? mlabs[1] : "") : u >= 0.999 ? mlabs[0] : "";
    dot(this.mp, mx, my, ml || "", geste && u > 0.001 ? 1 : 0, mx < -0.01 ? "g" : "");
    // les segments du centre au point et à son image, et l'équerre
    const segOn = geste && g !== "conjdemi" ? p.seg * fini : 0;
    line(this.rad[0], w.x, w.y, zq.x, zq.y); line(this.rad[1], w.x, w.y, fx_, fy_); show(this.rad[0], segOn); show(this.rad[1], segOn);
    const d1 = [vx / (r0 || 1), vy / (r0 || 1)], vv = [fx_ - w.x, fy_ - w.y], r1 = Math.hypot(vv[0], vv[1]) || 1, d2 = [vv[0] / r1, vv[1] / r1];
    const equerre = (ox, oy, a, b) => { const s = 22 / U; set(this.eqr, { d: `M${fix(X(ox + s * a[0]))} ${fix(Y(oy + s * a[1]))}L${fix(X(ox + s * (a[0] + b[0])))} ${fix(Y(oy + s * (a[1] + b[1])))}L${fix(X(ox + s * b[0]))} ${fix(Y(oy + s * b[1]))}` }); };
    let eqOn = 0;
    if (geste && g === "rot" && Math.abs(Math.abs(th) - Math.PI / 2) < 1e-6 && kk === 1) { equerre(w.x, w.y, d1, d2); eqOn = p.eq * fini; }
    // le rayon OM et son étiquette, les projections
    const zO = geste ? 0 : 1;
    line(this.rad[0], w.x, w.y, zq.x, zq.y);
    const ar_ = Math.atan2(zq.y, zq.x), rx = X(zq.x / 2) - Math.sin(ar_) * 22, ry = Y(zq.y / 2) - Math.cos(ar_) * 22;
    if (p.rv > 0 && !geste) { show(this.rad[0], p.rv * p.zv); setFx(this.radT, p.rl || ""); at(this.radT, rx, ry); this.radT.setAttribute("transform", `rotate(${fix(-ar_ * 180 / Math.PI)} ${fix(rx)} ${fix(ry)})`); }
    show(this.radT, p.rv * p.zv * zO);
    set(this.pjV, { x1: X(zq.x), y1: Y(zq.y), x2: X(zq.x), y2: Y(0) }); set(this.pjH, { x1: X(zq.x), y1: Y(zq.y), x2: X(0), y2: Y(zq.y) });
    line(this.pjA, 0, 0, zq.x, 0); line(this.pjB, 0, 0, 0, zq.y);
    const pj = p.proj * p.zv;
    [this.pjA, this.pjB, this.pjV, this.pjH, this.pjTa, this.pjTb].forEach((e) => show(e, pj));
    at(this.pjTa, X(zq.x / 2), cx0 + 62); at(this.pjTb, cy0 - 40, Y(zq.y / 2) + 6);

    // les points supplémentaires
    const L = PTS[p.pts] || [];
    this.ps.forEach((o, k) => { const e = L[k]; if (!e) { show(o.g, 0); return; } const q = cnum(e.z); dot(o, q.x, q.y, e.nom || Ssvg(e.z), clamp(p.pv - (e.g || 1) + 1, 0, 1), e.pos || ""); });
    const RY = L.find((e) => e.ray);
    if (RY) { const q = cnum(RY.z); line(this.ray, 0, 0, q.x, q.y); show(this.ray, clamp(p.pv - (RY.g || 1) + 1, 0, 1)); } else show(this.ray, 0);
    // les trois emplacements candidats, sans affixe
    const OP = OPTS[p.opts] || [];
    this.cand.forEach((o, k) => { const e = OP[k]; if (!e) { show(o.g, 0); return; } const q = cnum(e); set(o.c, { cx: X(q.x), cy: Y(q.y) }); setFx(o.t, ABC[k]);
      // la lettre se pose du même côté de l'axe des imaginaires que son point, vers l'extérieur. L'image finale porte déjà « M′ » au-dessus
      // et le trajet du geste de l'autre côté : sa lettre reste sur la même ligne, côté axe quand il y a la place (à droite de l'axe)
      const coin = geste && Math.hypot(q.x - fx_, q.y - fy_) < 0.02, dr = q.x >= -0.01, vers = coin && dr && q.x * U > 45 ? -1 : dr ? 1 : -1;
      o.t.setAttribute("text-anchor", vers < 0 ? "end" : "start");
      at(o.t, X(q.x) + vers * (coin && dr ? 18 : 20), Y(q.y) + (coin ? 12 : 8)); show(o.g, p.ov); });
    // la spirale (1 + i)^k
    const sp = p.spir;
    this.sp.forEach((o, k) => { const q = cnum(SPIR[k]); dot(o, q.x, q.y, [0, 1, 2, 4, 6, 8].includes(k) ? Ssvg(SPIR[k]) : "", sp >= 0 ? clamp(sp - k + 1, 0, 1) : 0, k === 4 || k === 6 ? "g" : ""); });
    let sd = ""; if (sp >= 0) { const m = Math.min(8, Math.floor(sp)); for (let k = 0; k <= m; k++) { const q = cnum(SPIR[k]); sd += (k ? "L" : "M") + fix(X(q.x)) + " " + fix(Y(q.y)); } if (sp < 8 && sp > m) { const a = cnum(SPIR[m]), b = cnum(SPIR[m + 1]), f = sp - m; sd += "L" + fix(X(a.x + f * (b.x - a.x))) + " " + fix(Y(a.y + f * (b.y - a.y))); } }
    set(this.spL, { d: sd }); show(this.spL, sd ? 1 : 0);

    // le triangle, ses vecteurs, ses marques
    const T = TRI[p.tri], V = {};
    let tOn = 0;
    if (T) {
      const ks = Object.keys(T.P); ks.forEach((k) => { V[k] = cnum(T.P[k]); });
      const cen = ks.reduce((s, k) => [s[0] + V[k].x / ks.length, s[1] + V[k].y / ks.length], [0, 0]);
      set(this.tri, { d: T.ligne ? `M${fix(X(V.A.x))} ${fix(Y(V.A.y))}L${fix(X(V.C.x))} ${fix(Y(V.C.y))}` : "M" + ks.map((k) => `${fix(X(V[k].x))} ${fix(Y(V[k].y))}`).join("L") + "Z" });
      tOn = p.trv;
      this.tp.forEach((o, i) => {
        const k = ks[i]; if (!k) { show(o.g, 0); return; }
        dot(o, V[k].x, V[k].y, k, T.sans ? 0 : tOn);
        const dx = V[k].x - cen[0], dy = V[k].y - cen[1], nn = Math.hypot(dx, dy) || 1, lo = T.lab && T.lab[k], px = X(V[k].x) + (lo ? lo[0] : (dx / nn) * 28), py = Y(V[k].y) + (lo ? lo[1] : -(dy / nn) * 28 + 8);
        at(o.t, px, py); o.t.setAttribute("text-anchor", "middle");
      });
      if (T.vec) { [V.B, V.C].forEach((q, i) => { const dx = q.x - V.A.x, dy = q.y - V.A.y, nn = Math.hypot(dx, dy) || 1, cut = 20 / U; line(this.trv[i], V.A.x, V.A.y, q.x - (dx / nn) * cut, q.y - (dy / nn) * cut); }); }
      (T.egal || []).forEach(([a, b], i) => {
        const mxx = (V[a].x + V[b].x) / 2, myy = (V[a].y + V[b].y) / 2, ex = V[b].x - V[a].x, ey = V[b].y - V[a].y, nn = Math.hypot(ex, ey) || 1, tx = (-ey / nn) * 9 / U, ty = (ex / nn) * 9 / U;
        line(this.eqT[i], mxx - tx, myy - ty, mxx + tx, myy + ty);
      });
      if (T.droit) { const a = V[T.droit], o2 = Object.keys(V).filter((k) => k !== T.droit), u1 = [V[o2[0]].x - a.x, V[o2[0]].y - a.y], u2 = [V[o2[1]].x - a.x, V[o2[1]].y - a.y], n1 = Math.hypot(...u1), n2 = Math.hypot(...u2); equerre(a.x, a.y, [u1[0] / n1, u1[1] / n1], [u2[0] / n2, u2[1] / n2]); eqOn = p.eq; }
    } else { set(this.tri, { d: "" }); this.tp.forEach((o) => show(o.g, 0)); }
    show(this.tri, tOn);
    this.trv.forEach((l) => show(l, T && T.vec ? tOn : 0));
    this.eqT.forEach((l, i) => show(l, T && T.egal && T.egal[i] ? p.eg * tOn : 0));
    show(this.eqr, eqOn);

    // les arcs d'angle (le groupe 1 se trace avec `ar`) et leurs étiquettes
    const AR = ARCS[p.arcs] || [];
    this.arcs.forEach((o, k) => {
      const a = AR[k]; if (!a) { show(o.p, 0); show(o.t, 0); return; }
      const f = a.g ? clamp(p.ar, 0, 1) : 1, c = cnum(a.c), cx = X(c.x), cy = Y(c.y), n = 30;
      let d = ""; for (let i = 0; i <= n; i++) { const t = a.a0 + ((a.a1 - a.a0) * i * f) / n; d += (i ? "L" : "M") + fix(cx + a.r * Math.cos(t)) + " " + fix(cy - a.r * Math.sin(t)); }
      set(o.p, { d }); show(o.p, f > 0 ? 1 : 0);
      const lab = p.ar >= 0.95 ? a.l1 : a.l0, mid = a.a0 + (a.a1 - a.a0) * (a.la == null ? 0.5 : a.la), lr = a.lr || a.r + 24;
      setFx(o.t, lab || ""); at(o.t, cx + lr * Math.cos(mid), cy - lr * Math.sin(mid) + 6); show(o.t, lab ? (a.g && p.ar < 0.95 ? 0 : 1) : 0);
    });
    // le miroir : le point z̄ reste en place, étiqueté, quand le demi-tour emmène le point vers −z̄
    if (g === "conjdemi") dot(this.tp[2], zq.x, -zq.y, mlabs[0], u >= 0.499 ? 1 : 0);
    // les lectures chiffrées (en haut à droite), qui attendent la fin du geste
    show(this.l1, p.lv * fini); show(this.l2, p.lv * fini);
    // « O » : sous l'axe, du côté opposé au rayon quand le point principal est sous l'axe (le rayon traverserait la lettre)
    const oGauche = p.zv > 0.3 && zq.y < -0.01 && zq.x >= 0;
    this.oT.setAttribute("text-anchor", oGauche ? "end" : "start"); at(this.oT, oGauche ? cy0 - 10 : cy0 + 10, oGauche ? cx0 - 12 : cx0 + 26);
    // « axe des réels » (à droite, au-dessus de l'axe) passe sous les graduations quand une étiquette de point y est déjà
    if (p.vue < 0.5) { const l = X(x1) - 6 - 13 * 15; at(this.nomR, X(x1) - 6, axeBoites.some(([a, b]) => b > l - 8) ? cx0 + 62 : cx0 - 12); }
  },
});
}
